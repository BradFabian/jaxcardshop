# Meet Jax Section

## Brief

My client wants a section to introudce himself to people who visit our site. On the left we will have a picture of him and on the right a quick quote that leads to the about us (or story page).

Want this to be 100% mobile responsive and ada compliant.This will be used mainly on homepage but want it to be easy for a client to repurpose for other things on any page.

---

## Scoping Questions

Generated: 2027-01-01
Chosen approach: A — Dawn's native "Image with text" section + a brand CSS layer (fallback: custom section if it can't get close enough).
Design reference: Meet Jax area of `.claude/references/savor-homepage.png` (reference folder is empty).

### Q1: Which font should the "Meet Jax" heading use?

The mockup shows a heavy italic sans-serif in dark navy, not Bangers. Matching it means loading one extra Montserrat style (800 italic) from Shopify's font library.

- [ ] a) Bold italic Montserrat in navy — only for "Image with text" headings
- [ ] b) Bold italic Montserrat in navy — for all big section headings (h2) site-wide, e.g. also "Featured products" — recommended if you want the mockup look everywhere; the hero heading stays Bangers
- [x] c) Keep Bangers (current brand rule), no extra font

**Notes:**

### Q2: The faint yellow swoosh in the bottom-right corner?

With a native section it can't be switched per section: it would show on every "Image with text" section.

- [ ] a) Add it to every "Image with text" section
- [x] b) Leave it out — recommended for a first try (can be added later)

**Notes:**

### Q3: The → arrow on the button?

- [x] a) Type it into the button label ("Our Story →") — recommended, no code
- [ ] b) Add it with CSS to every "Image with text" button

**Notes:**

### Q4: The yellow accent bar before the heading?

- [x] a) On every "Image with text" heading — recommended (consistent brand touch)
- [ ] b) No accent bar

**Notes:**

### Q5: Where is the approved portrait?

CLAUDE.md: approved portrait only, natural proportions, balanced headroom, neutral background.

- [ ] a) Already in Shopify Files — write the file name in notes
- [ ] b) I'll add it to this feature's `reference/` folder (then upload to Files)
- [x] c) Not ready yet — build with a placeholder on the dev theme

**Notes:**

### Q6: Which story text?

Mockup: "Hi, I'm Jax! I've always loved collecting trading cards, and now I'm excited to share part of my collection with other fans." / "Jax Card Shop is my first business — helping collectors like you find great cards, rare pulls and new favorites." (first name only — fits CLAUDE.md).

- [x] a) Use the mockup text as-is
- [ ] b) Use different text — write it in notes

**Notes:**

### Q7: Where should "Our Story" link?

There's no About page yet. Dawn shows an empty-link button as a disabled button, so it shouldn't go live without a link.

- [x] a) Create a simple About/Our Story page in admin now and link to it
- [ ] b) Leave the button out until the About page exists
- [ ] c) Link somewhere temporary (write where in notes)

**Notes:**

### Q8: Rounded photo corners — how?

Dawn's global "media corner radius" setting would round every image on the site (product photos too).

- [x] a) Round only "Image with text" images via brand CSS — recommended
- [ ] b) Use Dawn's global media corner radius setting

**Notes:**

### Q9: Mobile order?

- [x] a) Photo first, then text — recommended
- [ ] b) Text first, then photo

**Notes:**

---

### Recommendations

- **Native settings for the homepage instance:** image first, desktop image width "medium" (50/50), content position top, alignment left, content layout "no overlap", color scheme 1 (off-white) for section and content so it looks flat like the mockup, heading size h2 (the hero keeps the page's only h1).
- **Brand CSS layer** goes into `assets/jax-brand.css` (already loaded everywhere), scoped to `.image-with-text` selectors so no other section changes: heading font/colour, accent bar, image radius, pill button (same yellow pill as the hero/banner).
- **Accessibility:** set the portrait's alt text in Shopify Files (e.g. "Jax smiling in front of a shelf of trading cards"); navy on off-white passes AA; button keeps a visible focus ring; font sizes in rem.
- **Button without a link:** Dawn outputs a disabled-looking button when the link is empty — keep the button block out (or linked) before anything goes live.
- **Placement:** homepage after the promo banner (before the footer), matching the mockup.
- **Fallback:** if the native section can't get close enough during QA, switch to a custom section (approach B) — the copy and image settings carry over.
- **Dev theme:** build on a fresh unpublished duplicate of the live theme.

## Extended Brief

Generated: 2027-01-01

### Chosen Approach

Dawn's native "Image with text" section + a small brand CSS layer in `assets/jax-brand.css` — native fits CLAUDE.md's "prefer native sections" and already covers the 50/50 layout, mobile stacking and accessible markup. Fallback: a custom section if QA shows it can't get close enough to the mockup.

### Requirements

- Photo left, text right, equal columns on desktop (desktop image width "medium"); photo stacks above text on mobile.
- Heading "Meet Jax" in Bangers (current brand rule; no extra font).
- Yellow accent bar before every "Image with text" heading.
- Text: the mockup's two paragraphs as-is.
- Yellow pill button labelled "Our Story →" (arrow typed into the label) linking to a new About / Our Story page.
- Rounded photo corners only in "Image with text" sections (not Dawn's global media radius).
- No swoosh decoration for now.
- Accessibility: heading is an `h2` (hero keeps the page's only `h1`); portrait alt text set in Shopify Files; text contrast AA on off-white; visible focus ring on the button; font sizes in rem.
- Fully responsive at 320, 375, 768, 1024 and 1440px.

### Where It Lives

- Homepage: new `image_with_text` section after `jax_promo_banner`, before the footer.
- Reusable on any page via Dawn's "Image with text" (brand styling applies to every instance).

### Data Sources

- Section + block settings (image, heading, text, button label/link).
- Portrait image from Shopify Files (placeholder until the approved portrait is ready).
- About / Our Story page created in admin.

### User Interaction

- Visitor reads the intro; clicks/taps "Our Story →" to open the About / Our Story page.
- Keyboard: Tab reaches the button with a visible focus ring; Enter opens the page.
- No animation (Dawn's image behavior set to "none").

### Customizer Settings

Dawn's existing settings, homepage values:
- Image: approved portrait (placeholder for now); height "adapt"; desktop image width "medium"; layout "image first"; image behavior "none".
- Content: layout "no overlap"; desktop position "top"; desktop alignment "left"; mobile alignment "left".
- Colours: section and content color scheme "scheme-1" (off-white) so it looks flat like the mockup.
- Blocks: heading "Meet Jax" (size h2), text (two paragraphs), button "Our Story →" → About page.
- Padding top/bottom tuned to match the banner spacing.

Brand-fixed via CSS (not settings): accent bar, image radius, pill button shape.

### Decisions Made

- Approach A (native + brand CSS), custom as fallback.
- Q1: keep Bangers for the heading — no extra font.
- Q2: no swoosh for the first version.
- Q3: arrow typed into the button label.
- Q4: accent bar on every "Image with text" heading.
- Q5: portrait not ready — build with Dawn's placeholder on the dev theme.
- Q6: mockup text as-is.
- Q7: create a simple About / Our Story page in admin now and link to it.
- Q8: round only "Image with text" images via brand CSS.
- Q9: photo first on mobile.

### Edge Cases to Handle

- **No portrait yet:** Dawn shows a placeholder illustration — the homepage section must not go live until the approved portrait is set (keep it disabled in `templates/index.json` for any release before then).
- Button link empty → Dawn renders a disabled-looking button; the About page link must be set before release.
- Long text wraps; the button stays a comfortable tap size (≥ 44px).
- Accent bar must not break when the heading wraps onto two lines.
- Brand CSS only targets `.image-with-text` selectors — no other section changes.
- Portrait crop: "adapt" keeps natural proportions (CLAUDE.md: natural proportions, balanced headroom).

### Out of Scope

- The full About page design (separate feature).
- Swoosh decoration, heading font change.
- Custom section (only if QA fails).

### Dependencies

- Dawn `sections/image-with-text.liquid` and `assets/component-image-with-text.css` (unchanged).
- `assets/jax-brand.css` (brand layer), `--jax-yellow`.
- Admin: About / Our Story page; approved portrait in Shopify Files.
- Build on a fresh unpublished duplicate of the live theme.

### Notes

- Reference: Meet Jax area of `.claude/references/savor-homepage.png`.
- Privacy: first name and approved story only; all contact adult-managed.

### Needs Client Clarification

- Approved portrait (pending).
- URL/handle of the About / Our Story page once created.
