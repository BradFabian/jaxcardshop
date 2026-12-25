/*
 * Jax Card Shop — interactive holo card hero (sections/jax-hero.liquid).
 * Original implementation, vanilla JS, no dependencies.
 *
 * - Fine pointer (mouse/pen): the card under the pointer tilts toward it, lifts,
 *   comes to the front and its glare/foil follow, driven by a spring. The
 *   animation loop only runs while something is moving and stops once settled.
 *   The card under the pointer is chosen from the resting stack (one stage-level
 *   listener), so raising a card never steals hover from its neighbours.
 * - Touch (hover: none): one-time staggered shine sweep (CSS) when the hero
 *   first scrolls into view.
 * - Reduced motion: nothing is set up; cards stay at rest.
 * - Theme editor: setup/cleanup via connected/disconnectedCallback, so section
 *   reloads never leave duplicate listeners or loops.
 */
(() => {
  if (customElements.get('jax-hero')) return;

  const KEYS = ['px', 'py', 'tx', 'ty', 'a'];
  const REST = { px: 50, py: 50, tx: 0, ty: 0, a: 0 };
  // Tuned for a weighted, "luxurious" feel (simulated at 60 Hz):
  // tilt ~0.5 s with ~5% overshoot; glare ~0.35 s; lift ~0.45 s with ~3% overshoot.
  const SPRINGS = {
    px: { stiffness: 0.12, damping: 0.34 },
    py: { stiffness: 0.12, damping: 0.34 },
    tx: { stiffness: 0.06, damping: 0.27 },
    ty: { stiffness: 0.06, damping: 0.27 },
    a: { stiffness: 0.07, damping: 0.3 },
  };
  const MAX_TILT_DEG = 14; // at "medium" strength
  const SETTLE = 0.01;
  const FRAME_MS = 1000 / 60;
  const Z_ACTIVE = '30';
  const Z_SETTLING = '20';

  class JaxHero extends HTMLElement {
    connectedCallback() {
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
      this.onPreferenceChange = () => {
        this.teardown();
        this.setup();
      };
      this.reducedMotion.addEventListener('change', this.onPreferenceChange);
      this.finePointer.addEventListener('change', this.onPreferenceChange);
      this.setup();
    }

    disconnectedCallback() {
      this.reducedMotion.removeEventListener('change', this.onPreferenceChange);
      this.finePointer.removeEventListener('change', this.onPreferenceChange);
      this.teardown();
    }

    setup() {
      this.abortController = new AbortController();
      this.cards = [];
      this.frame = null;
      this.observer = null;
      this.classList.remove('is-revealed');

      if (this.reducedMotion.matches) return;

      if (this.finePointer.matches) {
        this.setupPointer();
      } else {
        this.setupReveal();
      }
    }

    teardown() {
      if (this.abortController) this.abortController.abort();
      if (this.frame) cancelAnimationFrame(this.frame);
      this.frame = null;
      if (this.observer) this.observer.disconnect();
      this.observer = null;
      (this.cards || []).forEach((card) => this.clearCard(card));
      this.cards = [];
      this.activeCard = null;
    }

    /* ---------- Fine pointer ---------- */

    setupPointer() {
      const { signal } = this.abortController;
      const strength = parseFloat(getComputedStyle(this).getPropertyValue('--jax-strength')) || 1;
      this.maxTilt = MAX_TILT_DEG * strength;
      this.activeCard = null;
      this.stage = this.querySelector('.jax-hero__stage');
      if (!this.stage) return;

      this.querySelectorAll('.jax-card:not(.jax-card--placeholder)').forEach((el, index) => {
        const cardStyle = getComputedStyle(el);
        const restAngle = parseFloat(cardStyle.getPropertyValue('--jax-rest-rotate')) || 0;
        const depth = parseFloat(cardStyle.getPropertyValue('--jax-depth')) || 0;
        this.cards.push({
          el,
          index,
          restZ: parseFloat(cardStyle.getPropertyValue('--jax-z')) || 0,
          // Resting transform (mirrors jax-hero.css) so the pointer can be mapped into card space.
          angle: (-restAngle * Math.PI) / 180,
          scale: 1 - depth * 0.08,
          active: false,
          current: { ...REST },
          velocity: { px: 0, py: 0, tx: 0, ty: 0, a: 0 },
          target: { ...REST },
        });
      });

      // Which card is "under" the pointer is decided from the RESTING stack (higher resting
      // z first, then later in the DOM), never from the live z-index. Raising the active card
      // for the effect therefore can't steal hover from its neighbours, and a card that is
      // still settling can't block the next one. The active card is always raised, so a
      // click still lands on the card the visitor sees.
      this.hitOrder = [...this.cards].sort((a, b) => b.restZ - a.restZ || b.index - a.index);

      // One listener for the whole stage: any movement activates the right card, even if
      // the pointer was already over it (page load, scroll, theme editor reload).
      this.stage.addEventListener('pointermove', (event) => this.onPointerMove(event), { signal });
      this.stage.addEventListener('pointerleave', () => this.setActive(null), { signal });

      // Back/forward cache: the pointer may have left while we were away; start from rest.
      window.addEventListener(
        'pageshow',
        (event) => {
          if (event.persisted) this.setActive(null);
        },
        { signal }
      );

      // Theme editor: selecting a card block shows it at rest.
      document.addEventListener(
        'shopify:block:select',
        (event) => {
          if (this.activeCard && this.activeCard.el === event.target) this.setActive(null);
        },
        { signal }
      );
    }

    onPointerMove(event) {
      if (event.pointerType === 'touch') return;

      let hit = null;
      let point = null;
      for (const card of this.hitOrder) {
        const candidate = this.toCardSpace(card, event);
        if (Math.abs(candidate.x) <= 0.5 && Math.abs(candidate.y) <= 0.5) {
          hit = card;
          point = candidate;
          break;
        }
      }

      this.setActive(hit);
      if (!hit) return;

      const px = clamp((point.x + 0.5) * 100, 0, 100);
      const py = clamp((point.y + 0.5) * 100, 0, 100);
      hit.target = {
        px,
        py,
        ty: ((px - 50) / 50) * this.maxTilt,
        tx: (-(py - 50) / 50) * this.maxTilt,
        a: 1,
      };
      this.start();
    }

    // Pointer position in the card's own (un-rotated, un-scaled) space, as fractions of its
    // size from the center: -0.5..0.5 means inside. The card element itself never moves on
    // hover (only its inner rotator does), so its box is a stable hit area. The bounding
    // box center is the card's center regardless of rotation, which is consistent across
    // browsers, unlike offsetX/Y on transformed elements.
    toCardSpace(card, event) {
      const rect = card.el.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const cos = Math.cos(card.angle);
      const sin = Math.sin(card.angle);
      return {
        x: (dx * cos - dy * sin) / card.scale / (card.el.offsetWidth || 1),
        y: (dx * sin + dy * cos) / card.scale / (card.el.offsetHeight || 1),
      };
    }

    setActive(card) {
      if (card === this.activeCard) return;

      const previous = this.activeCard;
      if (previous) {
        previous.active = false;
        previous.target = { ...REST };
        previous.el.style.zIndex = Z_SETTLING;
      }

      this.activeCard = card;
      if (card) {
        card.active = true;
        card.el.style.zIndex = Z_ACTIVE;
        card.el.classList.add('is-active');
      }
      this.start();
    }

    start() {
      if (this.frame) return;
      this.lastTime = performance.now();
      this.frame = requestAnimationFrame((time) => this.tick(time));
    }

    tick(time) {
      // Scale steps by elapsed frames so the feel is the same at 60 Hz and 120 Hz.
      const steps = Math.min((time - this.lastTime) / FRAME_MS, 3) || 1;
      this.lastTime = time;
      let moving = false;

      this.cards.forEach((card) => {
        let settled = true;
        KEYS.forEach((key) => {
          const { stiffness, damping } = SPRINGS[key];
          const delta = card.target[key] - card.current[key];
          card.velocity[key] = (card.velocity[key] + delta * stiffness * steps) * Math.pow(1 - damping, steps);
          card.current[key] += card.velocity[key] * steps;
          if (Math.abs(delta) > SETTLE || Math.abs(card.velocity[key]) > SETTLE) {
            settled = false;
          } else {
            card.current[key] = card.target[key];
            card.velocity[key] = 0;
          }
        });

        if (settled && !card.active && card.target.a === 0) {
          this.clearCard(card);
        } else {
          this.paint(card);
          if (!settled) moving = true;
        }
      });

      this.frame = moving ? requestAnimationFrame((t) => this.tick(t)) : null;
    }

    paint(card) {
      const { style } = card.el;
      const { px, py, tx, ty, a } = card.current;
      style.setProperty('--jax-px', px.toFixed(2));
      style.setProperty('--jax-py', py.toFixed(2));
      style.setProperty('--jax-tilt-x', `${tx.toFixed(2)}deg`);
      style.setProperty('--jax-tilt-y', `${ty.toFixed(2)}deg`);
      style.setProperty('--jax-active', a.toFixed(3));
    }

    clearCard(card) {
      const { style } = card.el;
      ['--jax-px', '--jax-py', '--jax-tilt-x', '--jax-tilt-y', '--jax-active'].forEach((prop) =>
        style.removeProperty(prop)
      );
      style.zIndex = '';
      card.el.classList.remove('is-active');
      card.current = { ...REST };
      card.velocity = { px: 0, py: 0, tx: 0, ty: 0, a: 0 };
    }

    /* ---------- Touch: one-time sweep ---------- */

    setupReveal() {
      if (!('IntersectionObserver' in window)) return;
      const stage = this.querySelector('.jax-hero__stage') || this;
      this.observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          this.classList.add('is-revealed');
          this.observer.disconnect();
          this.observer = null;
        },
        { threshold: 0.4 }
      );
      this.observer.observe(stage);
    }
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  customElements.define('jax-hero', JaxHero);
})();
