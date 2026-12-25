# Implementation Plan: Pokémon Interactive Hero

Generated: 2026-12-24
Feature spec: `.claude/feature/pokemon_interactive_section/feature.md`
Branch: `feature/pokemon-interactive-hero`

## Summary

A custom homepage hero section (`jax-hero`). The headline, tagline and button sit next to three overlapping, linked trading cards. Each card is a product with an optional clean card scan, and shows a Common gloss or Holo foil sheen; Auto mode picks the sheen from the product's `custom.finish` metafield. On desktop, cards tilt and shine with springy movement as the mouse moves over them. Touch devices get a one-time shine sweep, and reduced motion gets still cards. It's our own CSS and plain JavaScript, with no outside code; the GPL reference repo is not used as code.

## Human-First Breakdown

### Admin Setup (human tasks in Shopify admin)

#### 1. Upload the card images

The hero needs clean card-front images, and section settings can only pick images from Shopify Files. The files are in `.claude/feature/pokemon_interactive_section/reference/`.

- [ ] Go to **Content → Files** and upload the three images, renamed to the CLAUDE.md filename pattern:
  - `cubone-hidden-fates-37-68-front.jpg` (from `cubone.jpg`)
  - `gengar-[set]-050-088-front.jpg` (from `gengar-holo.jpg`; fill in the set name)
  - `pikachu-silver-tempest-049-195-front.jpg` (from `pikcachu.jpg`)

#### 2. Make sure the three products exist and are sellable

Each card links to a product and reads its title, price and stock status from it.

- [ ] Products exist for Cubone 37/68, Gengar 050/088 and Pikachu 049/195.
- [ ] Each one is **Active** and available on the **Online Store** sales channel.
- [ ] Inventory is tracked, so the Sold badge works.

#### 3. Set and check the finish metafield

Auto mode reads `custom.finish`. The code also needs to know exactly how its values are stored.

- [ ] Go to **Settings → Custom data → Products → finish**. Note the field type (single choice or list) and the exact spelling of each choice, and send a screenshot or the list.
- [ ] **Gengar:** set `custom.finish` to **Holo**, or its actual holo type.
- [ ] **Cubone and Pikachu:** set `custom.finish` to **Normal**.

#### 4. Confirm the images are approved

CLAUDE.md requires approved card images. The scans look like official digital card images rather than the shop's own scans.

- [ ] Confirm the three scans are approved for use in the hero.

#### 5. Later: approve going live

- [ ] Once QA on the development theme passes, approve the push to the live theme.

### Code Preparation (before any visitor touches the page)

1. I'd create an unpublished development theme, "Jax – Hero Dev," by copying the live theme, so all work happens off the live site.
2. I'd add a new hero section with two columns: text on the left, cards on the right.
3. The text column would hold a headline in Bangers, the tagline, and a yellow button.
4. The headline would be a level-2 heading styled very large, because Dawn already uses the shop name as the homepage's main heading (`h1`).
5. The card area would hold up to three cards, each turned to its resting angle.
6. Each card would show the uploaded scan, or the product photo if no scan is uploaded, cropped to card shape with rounded corners.
7. Each card would be a link to its product, with hidden text for screen readers giving the name, the price and "sold out" if it applies.
8. On top of each card image, I'd add a glare layer, plus a foil layer on Holo cards.
9. I'd work out each card's finish from its setting. Auto reads `custom.finish`: Normal or blank gives Common, anything else gives Holo.
10. A sold-out product would get a small "Sold" badge on its card.
11. The center card would load first with high priority, and every card would reserve its space so nothing jumps.
12. If a card has no product and no image, it would show an outline in the theme editor only.

### Live Behavior (when a user interacts)

1. The page loads, and the cards appear still at their resting angles.
2. On a desktop, the visitor moves the mouse onto the Gengar card.
3. Gengar comes to the front and lifts slightly.
4. Gengar tilts toward the mouse, a little behind it, like a weighted card.
5. The glare follows the mouse, and the rainbow foil shifts with the angle.
6. The visitor moves the mouse to the Pikachu card.
7. Gengar springs back gently to rest, while Pikachu comes forward and reacts.
8. The mouse leaves the cards, and every card settles back. Once they're still, all animation stops.
9. The visitor clicks a card, and its product page opens.
10. On a phone, the visitor scrolls the hero into view.
11. Each card gets one staggered shine sweep, and then nothing more happens.
12. The visitor taps a card, and its product page opens.
13. A keyboard user presses Tab: each card gets a visible outline and a still sheen, then the button.
14. A visitor with reduced motion turned on sees still cards with no tilt and no sweep.
15. A store owner edits the section in the theme editor; the hero reloads cleanly, with no duplicate effects.

## Files

### New Files

- `sections/jax-hero.liquid`: markup, settings (schema) and asset loading.
- `snippets/jax-holo-card.liquid`: one card, covering the image fallback, the finish logic, the screen-reader label, the Sold badge and the effect layers.
- `assets/jax-hero.css`: layout, resting angles, the glare and foil layers, the touch sweep animation and reduced motion.
- `assets/jax-hero.js`: the `<jax-hero>` custom element that handles mouse tracking, spring movement, bringing a card to the front, the scroll trigger for the touch sweep, and cleanup.

The file names follow CLAUDE.md (`jax-hero`) rather than the generic `section-[name]` pattern.

### Modified Files

- `templates/index.json`: the hero replaces `image_banner` at the top of the homepage. This is done on the development theme first, then merged with live editor changes before going live.
- `CLAUDE.md`: already updated during scoping (lineup, finish setting, touch behavior).

### Theme Components Reused

- `page-width`: the content width wrapper.
- `color-{{ section.settings.color_scheme }} gradient`: the section color scheme, defaulting to royal-blue `scheme-3`.
- `button button--primary`: the yellow button with a charcoal label.
- `inline-richtext h0`: the headline. Bangers comes through `assets/jax-brand.css`.
- `badge` with `color-{{ settings.sold_out_badge_color_scheme }}`: the Sold badge, as in `snippets/card-product.liquid`.
- `visually-hidden`: the screen-reader labels.
- Dawn's per-section padding pattern: a `section-{{ section.id }}-padding` style block with `padding_top` and `padding_bottom` settings.
- Dawn's high-priority loading for the first section's image (`section.index == 1` gives `fetchpriority: 'high'`, as in `sections/image-banner.liquid`), and its responsive image output (`image_url | image_tag` with `widths` and `sizes`).
- The Bangers `@font-face` and its preload, already set up in `layout/theme.liquid`.
- Dawn's `--duration-short` and related timing variables.

## Build Steps

### Step 1: Development theme and section skeleton

**Do:** Create the unpublished development theme, then add the section file with its settings, card block and preset.
**Files:** `sections/jax-hero.liquid`, `assets/jax-hero.css`, `assets/jax-hero.js` (empty stubs).
**Details:**

- Create the "Jax – Hero Dev" theme as an unpublished copy of the live theme. Use `shopify theme duplicate` if CLI 3.87 supports it; otherwise you duplicate it in the admin under Online Store → Themes. Always run `shopify theme list` before pushing.
- **Section settings:**
  - `heading` (inline_richtext, default "Small Shop. Big Collection.")
  - `subheading` (text, default "From my collection to yours.")
  - `button_label` (default "Shop Pokémon Cards")
  - `button_link` (url)
  - `color_scheme` (default `scheme-3`)
  - `effect_strength` (select: subtle, medium or strong, default medium)
  - `card_spacing` (range)
  - `height` (select: small, medium or large)
  - `padding_top` and `padding_bottom`
- **Card block** (type `card`, at most 3):
  - `product` (product)
  - `card_image` (image_picker)
  - `finish` (select: auto, common or holo, default auto)
  - `rotation` (range from −30 to 30, step 1)
- **Preset:** "Jax hero" with three cards at −15°, 0° and +15°.
- **Assets:** load `jax-hero.css` with `stylesheet_tag`, and `jax-hero.js` with `defer="defer"`.

**Verify:** "Jax hero" appears under Add section in the development theme's editor, and Theme Check shows 0 errors.

### Step 2: Static layout

**Do:** Build the text column and the card stack, with resting angles from the settings.
**Files:** `sections/jax-hero.liquid`, `assets/jax-hero.css`.
**Details:**

- **Wrappers:** `<jax-hero class="jax-hero color-… gradient section-…-padding">` with a `page-width` grid inside.
- **Columns:** two columns at 990 px and up (text about 45%, cards about 55%). Below that, stacked: text first, then cards.
- **Cards:**
  - Absolutely positioned inside a fixed-ratio stage.
  - Their resting angle comes from a CSS variable (`--rest-rotate: {{ block.settings.rotation }}deg`).
  - The center card sits in front, and spacing sets how much they overlap.
- **Section:** height comes from the height setting, and anything spilling past the edge is clipped so the page never scrolls sideways.

**Verify:** At 320, 375, 768, 1024 and 1440 px the proportions match `savor-homepage.png`, cards never cover the text or button, and there's no sideways scrolling.

### Step 3: Card data

**Do:** Render each card from its block data.
**Files:** `snippets/jax-holo-card.liquid`, `sections/jax-hero.liquid`.
**Details:**

- **Image:**
  - Use `block.settings.card_image`, falling back to `product.featured_media`.
  - Output with `image_url: width: 900 | image_tag` using widths `300, 450, 600, 750, 900` and fitting `sizes`.
  - Crop to `aspect-ratio: 63 / 88` with `object-fit: cover`.
- **Loading:** the center card (the second block) gets `fetchpriority: 'high'` when `section.index == 1`. Every card loads normally, never lazily, because they're all at the top of the page. Explicit width and height reserve the space.
- **Link:** `<a href="{{ product.url }}">` with a `visually-hidden` label: the title, `product.price | money`, and the sold-out text from the `products.product.sold_out` translation when `product.available == false`.
- **Sold badge:** `badge` with `color-{{ settings.sold_out_badge_color_scheme }}`.
- **Finish:**
  - Auto reads `product.metafields.custom.finish.value`. If it's a list, take its first entry; then `downcase` and `strip`.
  - "normal" or blank gives `common`; anything else gives `holo`.
  - A manual setting overrides it.
  - The result goes on the card as `data-finish`.
- **Empty cards:**
  - No product but an image: show the image, not linked.
  - Neither: show an outline when `request.design_mode` is true, and nothing on the live site.
- **Fewer than three cards:** a modifier class centers the stack.

**Verify:**

- Gengar shows `data-finish="holo"` and the others `common`.
- Removing a card image falls back to the product photo.
- A sold-out product shows the badge.
- The link names read correctly with VoiceOver.

### Step 4: Sheen layers, still

**Do:** Add the glare and foil layers, controlled by CSS variables with sensible defaults.
**Files:** `assets/jax-hero.css`, `snippets/jax-holo-card.liquid`.
**Details:**

- **Layers inside each card:** the image, then `.jax-card__foil` (Holo only), then `.jax-card__glare`.
- **Variables:** `--pointer-x`, `--pointer-y`, `--tilt-x`, `--tilt-y`, `--hover` (0 to 1), and `--strength`, which the effect strength setting scales.
- **Glare:** a radial gradient centered on the pointer, blended softly over the art.
- **Foil:** repeating rainbow gradients shifted by pointer and tilt, blended over the art. A fine grain comes from an inline SVG noise filter generated in code, so there are no texture files. All original, with nothing from the reference repo.
- **Keyboard focus:** a visible outline, plus a still sheen at a fixed position.

**Verify:** Changing the variables by hand in DevTools moves the glare and foil believably, Common cards show only glare, and the focus state looks right.

### Step 5: Desktop interaction

**Do:** Write the `<jax-hero>` custom element.
**Files:** `assets/jax-hero.js`.
**Details:**

- Run only when `matchMedia('(hover: hover) and (pointer: fine)')` matches and reduced motion is off. Respond to mouse and pen only, using `pointerType`.
- Track `pointerenter`, `pointermove` and `pointerleave` on each card. Turn the pointer position into a target tilt and glare position.
- Each card follows its target through its own spring simulation, inside a `requestAnimationFrame` loop that runs only while some card hasn't settled. The loop stops once the remaining movement and speed are tiny, so there's no work when idle.
- The hovered card gets a raised `z-index` and a slight lift and scale. On leave, its target resets to rest and it springs back.
- Write all values as CSS variables on the card. Don't re-render anything.
- Register all listeners with an `AbortController`.

**Verify:**

- The movement feels smooth and weighted.
- The DevTools Performance panel shows no animation frames after the cards settle.
- Moving across overlapping cards hands over cleanly.
- A click always opens the product of the card under the pointer.

### Step 6: Touch shine sweep

**Do:** Play a one-time staggered sweep on touch devices.
**Files:** `assets/jax-hero.js`, `assets/jax-hero.css`.
**Details:**

- When `(hover: none)` matches and reduced motion is off, an `IntersectionObserver` adds `is-revealed` the first time the hero is about 40% visible, then disconnects.
- A CSS keyframe moves the glare and foil once across each card, with `animation-delay` staggered per card.

**Verify:** On a real phone the sweep plays once when the hero is scrolled into view and doesn't repeat. Taps open products.

### Step 7: Reduced motion

**Do:** Turn off every effect for reduced motion.
**Files:** `assets/jax-hero.css`, `assets/jax-hero.js`.
**Details:**

- CSS: `@media (prefers-reduced-motion: reduce)` removes transitions and animations and keeps the resting angles.
- JS: bail out before any setup.

**Verify:** With the macOS or iOS Reduce Motion setting on, the cards are still and the links work.

### Step 8: Theme editor

**Do:** Make setup and cleanup reliable in the editor.
**Files:** `assets/jax-hero.js`.
**Details:**

- Set up in `connectedCallback`.
- Clean up in `disconnectedCallback`: abort the listeners, cancel the animation frame, disconnect the scroll observer. Dawn replaces the section's markup on `shopify:section:load`, so the element's own setup and cleanup cover it.
- On `shopify:block:select`, reset that card to its rest pose.

**Verify:** After ten edits or reloads in the editor, there's no doubled effect, no console errors and no leftover listeners. Two heroes on one page work independently.

### Step 9: Homepage placement

**Do:** Put the hero on the development theme's homepage.
**Files:** `templates/index.json` (on the development theme).
**Details:**

- The hero goes first in `order`, and `image_banner` is removed.
- Cards in order: Cubone (−15°), Gengar (0°, center), Pikachu (+15°), each with its product and uploaded image.
- Text from the mockup.
- `featured_collection` stays second.

**Verify:** The development theme's homepage matches the mockup's layout.

### Step 10: Performance and accessibility check

**Do:** Measure and check.
**Files:** none, unless fixes are needed.
**Details:**

- **Lighthouse** on the development theme's preview, recorded as lab numbers: LCP, CLS and Total Blocking Time. Lab tests can't measure INP, so Total Blocking Time is reported as the nearest stand-in. Lab numbers are not field data.
- **Main image:** confirm the LCP element is the center card image and that it loads with high priority.
- **Keyboard:** the Tab order is cards then button, or the reverse following reading order, and focus is always visible.
- **Screen readers:** VoiceOver reads the card names.
- **Contrast:** white on royal blue is 6.4:1.
- **Theme Check:** 0 errors.

**Verify:** LCP is 2.5 s or less and CLS is 0.1 or less (lab), Theme Check shows 0 errors, and there are no accessibility blockers.

### Step 11: Hand over for QA, then go live

**Do:** Run the QA rounds, then the approved live release.
**Files:** the four new files and `templates/index.json`.
**Details:**

- You test with `OUTPUT-qa-debugging.md` and I fix any problems.
- After your explicit approval:
  1. Run `shopify theme list` to confirm the live theme.
  2. Download the live JSON files and merge the hero into the live `index.json`.
  3. Push with `--only` for the five files.
  4. Download the files back to verify.
- Push the branch and open the PR.

**Verify:** The live files match the local copies, and you confirm visually.

## Risks & Considerations

- **I can't see the storefront** while it's password-protected, so visual quality and the "luxurious" feel depend on your review. Plan on at least one tuning round.
- **`custom.finish` type isn't confirmed.** A single choice and a list are read differently; the code handles both, but I'll check against the admin (setup step 3).
- **Side-card loading.** The brief said "lazy," but loading cards lazily at the top of the page slows the page down. All three load normally, and only the center card gets high priority.
- **Blend modes.** Safari renders blend effects slightly differently, so I'll test it specifically. Heavier effects only switch on while a card is hovered.
- **The live homepage will be replaced.** The final push replaces the live `index.json`, so I'll download and merge live editor changes immediately before pushing.
- **Headline level.** The headline is an `h2` styled as `.h0` to avoid two main headings (`h1`) on the homepage.
- **Without JavaScript,** the cards show still at their resting angles and the links still work.
- **Image approval is still pending**, and it's needed before going live.
- **Overlapping cards and clicks.** A rotated card is only clickable where it's actually visible, because the browser follows its turned shape. The raised `z-index` on hover makes sure the card you see is the one you click.

## Open Questions

None. Resolved on 2026-12-24:

- Image approval: confirmed (setup step 4).
- `custom.finish` is a single value; Auto handles it without code changes (setup step 3).
