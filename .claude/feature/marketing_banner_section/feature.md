# Marketing Banner Section

## Brief

Our Client wants a section on the homepage or collection page to add a marketing banner that can promote sales, sections on site or various experiences. The banner should be horizontal, ability to ahve a color or custom background, have three columens, a logo or image in left a main text and subtext in middle and a buy button on right.

Reference photo in reference folder and a reference to homepage design is a file called savor-homepage.png in repo.

---

## Scoping Questions

Generated: 2027-01-01
Chosen approach: Custom section `jax-promo-banner` (Liquid + CSS, no JS) — horizontal three-column banner: image left, heading + subtext middle, button right.

### Q1: Which background options should the banner have?

Recommendation: b) — covers the mockup (blue + stripes) and photo-style promos.

- [ ] a) Color scheme only
- [x] b) Color scheme + optional subtle diagonal stripe pattern + optional background image (with an overlay slider so text stays readable)
- [ ] c) Free color picker + optional background image

**Notes:**

### Q2: What happens when no left image is picked?

- [x] a) Show the raven mascot (`assets/raven-mascot.png`) by default — recommended, matches the mockup out of the box
- [] b) Show nothing; text column takes the space
- [ ] c) Require an image (placeholder shown in the editor)

**Notes:**

### Q3: The thin vertical divider between the image and the text?

- [ ] a) Always shown
- [x] b) On/off setting, on by default — recommended
- [ ] c) Never

**Notes:**

### Q4: How should the heading be styled?

The mockup uses outlined Bangers (like the hero) with yellow dots between the words.

- [x] a) Outlined Bangers like the hero; any "•" typed in the heading is automatically shown in yellow — recommended
- [ ] b) Outlined Bangers, plain text (no automatic dot colouring)
- [ ] c) Plain Bangers without the outline

**Notes:**

### Q5: Button(s)?

I'm assuming a link button (collection, product, page or URL), not add-to-cart.

- [x] a) One button: label + link, yellow pill with arrow — recommended
- [ ] b) Up to two buttons (primary yellow + secondary outline)
- [ ] c) Add-to-cart for a chosen product (needs JS, larger scope)

**Notes:**

### Q6: Should the whole banner be clickable?

- [x] a) No — only the button is a link (clearer for screen readers) — recommended
- [ ] b) Yes — the whole banner links to the button's URL

**Notes:**  
Maybe on mobile have the whole banner clickable.

### Q7: Banner width?

- [x] a) Contained to page width with rounded corners (mockup) — recommended
- [ ] b) Full-bleed, edge to edge
- [ ] c) Setting to choose between contained and full width

**Notes:**

### Q8: Mobile layout (≤749px)?

- [x] a) Stacked and centred: image on top, heading + subtext, full-width button — recommended
- [ ] b) Image left + text right, button full width below
- [ ] c) Hide the image on mobile; text + button stacked

**Notes:**  
Can see A workign well but want room to try C aswell.

### Q9: Where can the section be added?

- [x] a) Any page template (homepage, collection, product, page) — recommended
- [ ] b) Homepage and collection pages only

**Notes:**

### Q10: Where should "Trade With Us" link for the homepage banner?

The footer has a "footer-trade" menu but no trade page link yet, and the trade request form isn't built (CLAUDE.md requires policy/storage decisions first).

- [ ] a) An existing Trade page — put its URL in notes
- [x] b) Create a simple "Trade With Us" page in admin (how trading works, no form yet) and link to it
- [ ] c) Link to the Contact page for now

**Notes:**  
We dont have a trade with us page made yet. This would be our next project.

### Q11: Is the mockup copy approved?

Mockup: heading "Collect • Trade • Grow", subtext "Buy, sell and trade cards with a fellow collector." — "sell" implies the shop buys cards from customers. CLAUDE.md asks for no unapproved claims.

- [x] a) Use the mockup copy as-is
- [ ] b) Adjust the subtext (write the approved text in notes), e.g. "Shop and trade cards with a fellow collector."

**Notes:**

---

### Recommendations

- **Reuse the hero heading style:** same outlined Bangers treatment as `.jax-hero__heading` (charcoal text-shadow outline), sized for a banner; move the shared outline into `assets/jax-brand.css` only if it stays simple, otherwise duplicate the few lines in the banner CSS.
- **Button:** reuse Dawn's `button` class with the brand yellow styling already used by the hero CTA ("Shop Pokémon Cards →"), plus Dawn's `icon-arrow.svg`.
- **Readable text on images:** when a background image is set, always apply the overlay and keep white text; check contrast of white on royal blue (passes AA) and on any image with the overlay.
- **Images:** left image via `image_url` + `image_tag` with fixed width/height (no layout shift), lazy-loaded (banner is below the fold); background image responsive `srcset`, lazy-loaded.
- **Stripes:** pure CSS `repeating-linear-gradient` at low opacity — no image files.
- **Accessibility:** heading as `h2` (section heading), decorative mascot with empty alt unless the image carries meaning (alt text setting provided), visible yellow focus ring on the button.
- **Empty states:** if heading, subtext and button are all empty, show nothing on the storefront; button hidden if label or link is missing.
- **Placement:** homepage between Featured Products and the future Meet Jax section.
- **Dev theme:** build on a fresh unpublished duplicate of the live theme, never directly on live.

## Extended Brief

Generated: 2027-01-01

### Chosen Approach

Custom section `jax-promo-banner` (Liquid + CSS, no JavaScript) — chosen over restyling Dawn's Image banner / Image with text because neither has a true three-column layout (image | text | button) and both would need fragile overrides of Dawn markup.

### Requirements

- Horizontal banner with three columns: image (left) | heading + subtext (middle) | button (right).
- Left image: image picker; when empty, show the raven mascot (`assets/raven-mascot.png`) by default.
- Optional thin white vertical divider between image and text (on by default).
- Heading: outlined Bangers (same treatment as `.jax-hero__heading`); every "•" typed in the heading is automatically wrapped and shown in brand yellow.
- Subtext: white Montserrat.
- One button: label + link (collection, product, page or URL), yellow pill with arrow. No add-to-cart.
- Background: color scheme (default royal blue, scheme-3) + optional subtle diagonal stripe pattern (CSS `repeating-linear-gradient`, no image files) + optional background image with an overlay opacity slider.
- Contained to page width with rounded corners.
- Desktop: only the button is a link.
- Mobile (≤749px): stacked and centred — image on top, heading + subtext, full-width button.
  - "Make whole banner clickable on mobile" setting (default on): the button's link is stretched over the banner via a CSS pseudo-element; still one link with the button label as its name.
  - "Show image on mobile" setting (default on); off = text + button only.
- Fully responsive at 320, 375, 768, 1024 and 1440px.

### Where It Lives

- Section available on all page templates (preset, no template restriction); can be added multiple times with different content.
- Homepage: between `featured_collection` and the future Meet Jax section — **on the dev theme only** until the Trade With Us page exists.

### Data Sources

- Section settings only (images, text, link, toggles). No metafields.
- Default image from theme asset `raven-mascot.png`.

### User Interaction

- Desktop: hover/focus on the button (brand hover, yellow focus ring); clicking the button opens its link.
- Mobile (clickable setting on): tapping anywhere on the banner opens the button's link.
- No animation; nothing to disable for reduced motion beyond the button's existing hover transition.

### Customizer Settings

**Section:** color scheme; stripes on/off; background image; overlay opacity (0–90%, used only with a background image); image (picker) + image alt text; divider on/off; heading; subtext; button label; button link; whole banner clickable on mobile (on); show image on mobile (on); padding top/bottom.

**Not configurable (brand-fixed):** corner radius, fonts, heading outline, yellow dot colour, button style, stripe angle/intensity.

### Decisions Made

- Q1: color scheme + optional stripes + optional background image with overlay.
- Q2: raven mascot shown when no image is picked.
- Q3: divider is an on/off setting, on by default.
- Q4: outlined Bangers heading; "•" automatically yellow.
- Q5: one link button (yellow pill + arrow).
- Q6: only the button is clickable on desktop; client note "maybe on mobile have the whole banner clickable" → added a mobile whole-banner-clickable setting, default on.
- Q7: contained width, rounded corners.
- Q8: stacked and centred on mobile; client wants room to try "hide image on mobile" → added a "Show image on mobile" setting.
- Q9: available on any page template.
- Q10: Trade With Us page doesn't exist yet (next project) → banner is built and placed on the dev theme with the button link empty; it goes live together with the Trade page, so the live site never links to a missing page.
- Q11: mockup copy used as-is — heading "Collect • Trade • Grow", subtext "Buy, sell and trade cards with a fellow collector.", button "Trade With Us".

### Edge Cases to Handle

- Heading, subtext and button all empty → nothing rendered on the storefront.
- Button label or link missing → button hidden, and the mobile whole-banner link is disabled (no empty links).
- No image and mascot default → mascot shown; divider hidden when no image column is shown (e.g. mobile with image hidden).
- Images: fixed width/height attributes (no layout shift), `loading="lazy"` (below the fold), responsive `srcset` for the background image.
- Image alt: empty by default (decorative); uses the alt text setting when filled.
- Contrast: white text on royal blue passes AA; background image always gets the overlay.
- Long headings/subtext wrap; the button never shrinks below its label; tap target ≥ 44px.
- Stretched mobile link must not cover other interactive content (the banner has none besides the button).

### Out of Scope

- The Trade With Us page (next project) and the trade request form.
- Add-to-cart, second button, countdown timers, animation or sliders.
- Changing Dawn's Image banner / Image with text sections.

### Dependencies

- `assets/raven-mascot.png` (existing brand asset).
- `assets/jax-brand.css` tokens (`--jax-yellow`, colour schemes), hero heading outline style from `assets/jax-hero.css`.
- Dawn `button` styles and `icon-arrow.svg`; `page-width`, section padding pattern, `color-{{ scheme }}` classes.
- Release depends on the Trade With Us page project.
- Build on a fresh unpublished duplicate of the live theme; no live push without approval.

### Notes

- Suggested files: `sections/jax-promo-banner.liquid`, `assets/jax-promo-banner.css`.
- Reference: `reference/Screenshot 2027-01-01 at 12.57.41 PM.png`, `.claude/references/savor-homepage.png`.
- After phone review, decide whether the homepage instance shows the image on mobile.
- The mockup copy "Buy, sell and trade" should be re-checked when the Trade page defines what the shop actually offers.
