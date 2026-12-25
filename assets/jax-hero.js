/*
 * Jax Card Shop — interactive holo card hero (sections/jax-hero.liquid).
 * Original implementation, vanilla JS, no dependencies.
 *
 * - Fine pointer (mouse/pen): the card under the pointer tilts toward it, lifts,
 *   comes to the front and its glare/foil follow, driven by a spring. The
 *   animation loop only runs while something is moving and stops once settled.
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
    }

    /* ---------- Fine pointer ---------- */

    setupPointer() {
      const { signal } = this.abortController;
      const strength = parseFloat(getComputedStyle(this).getPropertyValue('--jax-strength')) || 1;
      this.maxTilt = MAX_TILT_DEG * strength;

      this.querySelectorAll('.jax-card:not(.jax-card--placeholder)').forEach((el) => {
        const cardStyle = getComputedStyle(el);
        const restAngle = parseFloat(cardStyle.getPropertyValue('--jax-rest-rotate')) || 0;
        const depth = parseFloat(cardStyle.getPropertyValue('--jax-depth')) || 0;
        const card = {
          el,
          // Resting transform (mirrors jax-hero.css) so the pointer can be mapped into card space.
          angle: (-restAngle * Math.PI) / 180,
          scale: 1 - depth * 0.08,
          active: false,
          current: { ...REST },
          velocity: { px: 0, py: 0, tx: 0, ty: 0, a: 0 },
          target: { ...REST },
        };
        this.cards.push(card);
        el.addEventListener('pointerenter', (event) => this.onEnter(card, event), { signal });
        el.addEventListener('pointermove', (event) => this.onMove(card, event), { signal });
        el.addEventListener('pointerleave', (event) => this.onLeave(card, event), { signal });
      });

      // Theme editor: selecting a card block shows it at rest.
      document.addEventListener(
        'shopify:block:select',
        (event) => {
          const card = this.cards.find((c) => c.el === event.target);
          if (card) this.onLeave(card);
        },
        { signal }
      );
    }

    onEnter(card, event) {
      if (event.pointerType === 'touch') return;
      card.active = true;
      this.cards.forEach((other) => {
        if (other !== card && other.el.style.zIndex) other.el.style.zIndex = Z_SETTLING;
      });
      card.el.style.zIndex = Z_ACTIVE;
      card.el.classList.add('is-active');
      this.onMove(card, event);
    }

    onMove(card, event) {
      if (event.pointerType === 'touch' || !card.active) return;
      // Map the pointer into the card's own (un-rotated, un-scaled) space. The bounding
      // box center is the card's center regardless of rotation; this is consistent across
      // browsers, unlike offsetX/Y on transformed elements.
      const rect = card.el.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      const cos = Math.cos(card.angle);
      const sin = Math.sin(card.angle);
      const localX = (dx * cos - dy * sin) / card.scale;
      const localY = (dx * sin + dy * cos) / card.scale;
      const width = card.el.offsetWidth || 1;
      const height = card.el.offsetHeight || 1;
      const px = clamp((localX / width + 0.5) * 100, 0, 100);
      const py = clamp((localY / height + 0.5) * 100, 0, 100);
      card.target = {
        px,
        py,
        ty: ((px - 50) / 50) * this.maxTilt,
        tx: (-(py - 50) / 50) * this.maxTilt,
        a: 1,
      };
      this.start();
    }

    onLeave(card) {
      card.active = false;
      card.target = { ...REST };
      if (card.el.style.zIndex) card.el.style.zIndex = Z_SETTLING;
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
