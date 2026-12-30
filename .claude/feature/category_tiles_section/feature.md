# Category Tiles Section

## Brief

Our client wnats a section on the homepage that will allow to display any catgeory or collection and add an link to collection and an icon to represent the collection. This has to be fully repsonsive and mobile friednly.
Section block can be used anywhere on the homepage. An reference for style can be found on the screenshot in the folder references aswell as the image savor-homepage.png in the pokemon_interactive_section -> reference folder.

---

## Scoping Questions

Generated: 2026-12-30
Chosen approach: A — Custom section `jax-category-tiles` (Liquid + CSS, no JS), one block per tile.

### Q1: Where do the tile icons come from?

Recommendation: a) — ship a small built-in set of original, bold-outline SVG icons that match the mockup, with an optional image upload per tile for future categories (e.g. a non-Pokémon game).

- [x] a) Built-in original SVG icon set + optional upload override per tile
- [ ] b) Upload only — client provides an icon image (PNG/SVG) for every tile
- [ ] c) Built-in set only — no uploads

**Notes:**

### Q2: What icon should the Pokémon tile use?

The red/white Poké Ball design is a Nintendo / The Pokémon Company trademark, and CLAUDE.md asks for original icons. Recommendation: b) or c).

- [x] a) Original "collector ball" — our own red/white ball design, clearly different from the Poké Ball (different band, no centre button styling)
- [ ] b) Raven mascot head (brand icon, ties tiles to the brand)
- [ ] c) Single card / lightning-bolt icon in royal blue
- [ ] d) Use a Poké Ball anyway (not recommended — trademark risk)

**Notes:**

### Q3: Which tile style?

The screenshot shows raised off-white cards with a soft shadow; the brand board shows a flat row with thin dividers.

- [x] a) Raised cards with shadow (screenshot / savor-homepage) — recommended
- [ ] b) Flat row with dividers (brand board)
- [ ] c) Both, switchable with a section setting

**Notes:**

### Q4: How should tiles lay out on mobile (≤749px)?

Recommendation: a) — all four visible without scrolling, big tap targets.

- [x] a) 2 × 2 grid
- [ ] b) Horizontal swipe row (Dawn slider)
- [ ] c) Single column, stacked (icon left, label + arrow right)

**Notes:**  
Try the 2 X 2 grid but if it taks up too much real estate we can use the horizontal slider

### Q5: How many tiles and columns?

- [] a) Fixed at 4 tiles, 4 columns desktop
- [x] b) Up to 8 tiles, with a "columns on desktop" setting (3–6) — recommended, covers future categories
- [ ] c) Up to 6 tiles, columns auto-fit

**Notes:**

### Q6: Should the section have an optional heading above the tiles?

The mockup has no heading (tiles sit directly under the hero). A heading helps SEO/screen readers when the section is used elsewhere.

- [x] a) Optional heading setting, empty by default; when empty a visually hidden heading ("Shop by category") is still output for accessibility — recommended
- [ ] b) No heading at all
- [ ] c) Always show a visible heading

**Notes:**

### Q7: What text appears on each tile?

- [x] a) Label + arrow only (label defaults to the collection title, can be overridden) — recommended, matches mockup
- [ ] b) Label + arrow + small subtext line (e.g. "Holo, reverse & full-art")
- [ ] c) Label + arrow + product count from the collection

**Notes:**

### Q8: Hover / focus effect?

Recommendation: a) — subtle, no motion when reduced-motion is on.

- [x] a) Tile lifts slightly + shadow deepens + arrow nudges right; yellow focus ring on keyboard focus
- [ ] b) Border turns yellow only, no movement
- [ ] c) No hover effect

**Notes:**

### Q9: Where can the section be added?

The brief says "anywhere on the homepage".

- [ ] a) Homepage only
- [x] b) Any page template (homepage, collection, page, product) — recommended, no extra cost
- [ ] c) Homepage + regular pages only

**Notes:**

### Q10: Do the four collections exist in Shopify admin yet?

The header menu already links to Pokémon, Rare & Holo, Card Bundles and Under $5 — I need to know whether those are real collections (and whether Under $5 / Rare & Holo are smart collections with rules).

- [x] a) Yes, all four exist
- [ ] b) Some exist — list which in notes
- [ ] c) None yet — add them to the admin setup tasks

**Notes:**

---

### Recommendations

- **Whole tile = one link.** Single `<a>` per tile wrapping icon + label + arrow; icon is decorative (`aria-hidden`), the label is the accessible name. No nested links, keyboard focus ring in yellow per brand.
- **Empty / missing data:** a tile with no collection picked is hidden on the storefront but shows a placeholder in the theme editor; a tile linking to an empty collection still renders (the collection page has Dawn's empty state).
- **Reuse theme conventions:** Dawn `page-width`, `section-{{ section.id }}-padding` with padding settings, `color_scheme` setting (default scheme-1 off-white), Montserrat bold labels (not Bangers — matches the mockup and keeps labels readable), `--jax-yellow` / brand tokens from `assets/jax-brand.css`.
- **Performance:** inline SVG icons (no image requests, no layout shift), CSS loaded only when the section is used, no JavaScript.
- **Tap targets:** minimum 44 × 44px; on 320px screens the 2 × 2 grid labels must wrap rather than truncate ("Card Bundles").
- **Placement:** add it to `templates/index.json` directly after `jax_hero`, before `featured_collection`, matching savor-homepage.
- **Dev theme:** build and preview on a fresh unpublished duplicate of the live "Jax – v1.0.0" theme, never on live.
- **Icon licensing:** all built-in icons drawn from scratch for this project (simple geometric strokes), no third-party icon packs without license review.

## Extended Brief

Generated: 2026-12-30

### Chosen Approach

Custom section `jax-category-tiles` (Liquid + CSS, no JavaScript), one block per tile — chosen over restyling Dawn's Multicolumn/Collection list because it gives whole-tile links, a collection picker, built-in original icons and scoped styling without fighting Dawn's markup.

### Requirements

- Section renders a row of category tiles; each tile links to one collection.
- Each tile = one `<a>` wrapping icon + label + → arrow (whole tile clickable, no nested links).
- Label defaults to the collection title; optional per-tile label override.
- Icons: built-in set of **original** inline SVG icons drawn for this project — collector ball (own red/white design, clearly distinct from the Poké Ball), sparkles, card stack, price tag, lightning bolt, star — plus "none". Optional per-tile image upload overrides the built-in icon.
- Style: raised off-white cards, rounded corners, soft shadow (per reference screenshot / savor-homepage.png); bold Montserrat labels (not Bangers); charcoal text; → arrow after the label.
- Up to 8 tiles; desktop columns configurable 3–6 (default 4).
- Mobile (≤749px): layout setting **Grid** (2 × 2, default) or **Swipe** (horizontal CSS scroll-snap row, no JS, next tile partially visible as a scroll hint).
- Optional heading, empty by default; when empty a visually hidden "Shop by category" heading is output for screen readers.
- Hover: tile lifts slightly, shadow deepens, arrow nudges right. Keyboard focus: visible yellow focus ring. `prefers-reduced-motion`: no movement/transitions.
- Fully responsive at 320, 375, 768, 1024 and 1440px.

### Where It Lives

- New section available on all page templates (`presets` with no template restriction).
- Homepage: added to `templates/index.json` directly after `jax_hero`, before `featured_collection` (matches savor-homepage.png).
- Initial tiles: Pokémon (collector ball), Rare & Holo (sparkles), Card Bundles (card stack), Under $5 (price tag).

### Data Sources

- Collections chosen via `collection` block setting (all four launch collections already exist in admin).
- Section/block settings for heading, layout, icons, labels.
- No metafields or metaobjects.

### User Interaction

- Visitor clicks/taps any part of a tile → goes to the collection page.
- Hover (pointer devices): lift + shadow + arrow nudge. Keyboard: Tab moves tile to tile, focus ring visible, Enter opens collection.
- Swipe layout on mobile: native horizontal scroll with snap; no autoplay, no arrows/dots.

### Customizer Settings

**Section:** heading (text, optional), desktop columns (range 3–6, default 4), mobile layout (select: Grid / Swipe, default Grid), color scheme (default scheme-1 off-white), padding top/bottom.

**Block "Tile":** collection (collection picker), label override (text), icon (select: collector ball / sparkles / card stack / price tag / lightning bolt / star / none), custom icon (image picker, overrides the select).

**Not configurable (brand-fixed):** card shape, radius, shadow, fonts, arrow, hover effect.

### Decisions Made

- Q1: built-in original SVG set + optional upload override.
- Q2: Pokémon tile uses an original "collector ball" — own design, not the trademarked Poké Ball (different band/centre treatment).
- Q3: raised cards with shadow (not the flat brand-board row).
- Q4: 2 × 2 grid on mobile; added a Grid/Swipe setting so the client can switch to a horizontal swipe row without code if the grid takes too much space.
- Q5: up to 8 tiles, desktop columns 3–6.
- Q6: optional heading, visually hidden fallback heading.
- Q7: label + arrow only.
- Q8: lift + shadow + arrow nudge, yellow focus ring, reduced-motion safe.
- Q9: section available on any page template.
- Q10: all four collections exist — no admin collection setup needed.
- Inline SVG chosen for built-in icons: no extra requests, no layout shift, colours controlled by CSS.

### Edge Cases to Handle

- Tile with no collection: hidden on storefront; placeholder tile shown in the theme editor (`request.design_mode`).
- Section with no valid tiles: renders nothing on the storefront.
- Collection with no products: tile still renders (Dawn's collection empty state handles it).
- No icon (none + no upload): label + arrow only, layout stays aligned.
- Uploaded icon: fixed display size with width/height attributes, `image_url` responsive, lazy-loaded, empty alt (decorative).
- Long labels: wrap (no truncation) at 320px; tap targets ≥ 44 × 44px.
- Swipe layout: tiles keep a minimum width; focus scrolls the focused tile into view; works without JS.
- Fewer tiles than columns: tiles stay left-aligned/centred without stretching oddly.
- Theme editor: block reorder/add/remove reflects immediately (pure Liquid, no JS cleanup needed).

### Out of Scope

- Product counts, subtext or descriptions on tiles.
- Flat "brand board" tile style.
- JavaScript carousel, autoplay, arrows or dots.
- Creating or changing collections, collection images or navigation menus.
- Raven mascot as a tile icon.

### Dependencies

- `assets/jax-brand.css` brand tokens (`--jax-yellow`, colour schemes 1–5, Montserrat).
- Dawn conventions: `page-width`, section padding pattern, `color-{{ section.settings.color_scheme }}`, `visually-hidden`.
- Development on a fresh unpublished duplicate of live "Jax – v1.0.0" (#170583818457); no live push without approval.

### Notes

- Suggested files: `sections/jax-category-tiles.liquid`, `assets/jax-category-tiles.css`, `snippets/jax-category-icon.liquid` (inline SVGs).
- Reference: `reference/Screenshot 2026-12-30 at 10.14.24 AM.png` and `.claude/references/savor-homepage.png` (the brief's path to savor-homepage.png is outdated).
- After real-phone review, decide whether the homepage instance stays on Grid or switches to Swipe.
- 2026-12-30 editor review: client prefers the built version over the mockup — keep Dawn's thin arrow, current tile height and label weight. First tile links to "Shop All Pokemon" (no separate Pokémon collection) and keeps the collection title as its label.

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# feature.md — v1.0

# AI Shopify Developer Bootcamp

# by Coding with Jan

# https://codingwithjan.com

# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
