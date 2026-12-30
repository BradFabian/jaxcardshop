# Implementation Plan: Category Tiles

Generated: 2026-12-30
Feature spec: `.claude/feature/category_tiles_section/feature.md`

## Summary

Custom Liquid + CSS section `jax-category-tiles` (no JavaScript) showing up to 8 linked category tiles — each with a built-in original SVG icon (or uploaded image), a bold Montserrat label and an arrow — on raised off-white cards. Desktop columns 3–6; mobile layout Grid (2 × 2) or Swipe (CSS scroll-snap). Available on any page template; on the homepage it sits between `jax_hero` and `featured_collection`.

## Human-First Breakdown

### Admin Setup (human tasks in Shopify admin)

No Shopify admin setup required — the four collections (Pokémon, Rare & Holo, Card Bundles, Under $5) already exist. One theme-editor task:

#### Pick the collection for each tile
Collection handles aren't visible from the repo, so the preset tiles ship without collections. Choosing them in the editor stores the correct handles, which we then sync back into git.

- [ ] Open the unpublished "Jax – Category Tiles Dev" theme in the customizer
- [ ] Home page → Category tiles → select each tile and pick its collection (Pokémon, Rare & Holo, Card Bundles, Under $5)
- [ ] Save, then tell Claude "saved" so the settings can be pulled into `templates/index.json`

### Code Preparation (before any visitor touches the page)

1. Draw six original inline SVG icons: collector ball, sparkles, card stack, price tag, lightning bolt, star.
2. Create the section with settings: heading, desktop columns, mobile layout, color scheme, padding.
3. Give each tile block: collection, label override, icon choice, custom icon upload.
4. Skip any tile without a collection on the storefront; show a placeholder tile in the theme editor.
5. Render each remaining tile as one link containing icon, label and arrow.
6. If the heading is empty, output a visually hidden "Shop by category" heading.
7. If no tiles are valid, output nothing on the storefront.
8. Load the section CSS only when the section is present.
9. Add the section to the homepage after the hero with four preset tiles and icons.

### Live Behavior (when a user interacts)

1. Page loads; tiles render with no layout shift (inline SVGs / fixed-size uploads).
2. Desktop: tiles sit in a row (default 4 columns).
3. Pointer hovers a tile — it lifts slightly, the shadow deepens and the arrow nudges right.
4. Pointer leaves — the tile settles back.
5. Visitor clicks anywhere on the tile — the collection page opens.
6. Keyboard user presses Tab — focus moves tile to tile with a yellow focus ring.
7. Keyboard user presses Enter — the focused collection opens.
8. Mobile with Grid — tiles show in a 2 × 2 grid.
9. Mobile with Swipe — tiles sit in one row; the visitor swipes and tiles snap into place, with the next tile peeking in.
10. Reduced motion enabled — no lift, nudge or transitions.

## Files

### New Files
- `sections/jax-category-tiles.liquid` — markup, schema, per-section padding styles, CSS loading
- `assets/jax-category-tiles.css` — tile, grid, hover/focus, mobile grid/swipe styles
- `snippets/jax-category-icon.liquid` — original inline SVG icon set, rendered by name

### Modified Files
- `templates/index.json` — insert the section after `jax_hero` (before `featured_collection`) with four preset tiles; later synced with the collections picked in the editor

### Theme Components Reused
- Per-section padding `{%- style -%}` block (`.section-{{ section.id }}-padding`, 0.75× on mobile) — same pattern as `sections/jax-hero.liquid`
- `page-width` wrapper, `color-{{ section.settings.color_scheme }} gradient` classes
- `visually-hidden` utility for the fallback heading
- `"disabled_on": { "groups": ["header", "footer"] }` like `jax-hero`
- `t:sections.all.padding.*` locale keys for padding labels
- Brand tokens from `assets/jax-brand.css` (`--jax-yellow`); `--font-body-family` (Montserrat) and `rgb(var(--color-foreground))` from Dawn

## Build Steps

### Step 1: Create the unpublished dev theme

**Do:** Push this branch as a new unpublished theme after confirming the repo matches live.
**Files:** none changed
**Details:**
- `shopify theme list` (CLI via nvm prefix); confirm live is "Jax – v1.0.0" #170583818457.
- Pull live `config/settings_data.json` and `templates/*.json` to the scratchpad; compare semantically (strip comment header) with the repo. Sync any editor drift into the repo first (separate commit).
- `shopify theme push --unpublished --theme "Jax – Category Tiles Dev"` from the branch.

**Verify:** theme list shows the new theme unpublished; live theme untouched.

### Step 2: Icon snippet

**Do:** Create `snippets/jax-category-icon.liquid` with a `case icon` switch.
**Files:** `snippets/jax-category-icon.liquid`
**Details:**
- Names: `collector-ball`, `sparkles`, `card-stack`, `price-tag`, `lightning-bolt`, `star`; anything else outputs nothing.
- `viewBox="0 0 64 64"`, `class="jax-tile__icon-svg"`, `aria-hidden="true"`, `focusable="false"`; thick charcoal strokes (`#333`, round joins) with fills: red/white ball, yellow tag and bolt, white cards.
- Collector ball: deliberately distinct from the Poké Ball — split band treatment with a small star centre, no button ring.
- All drawn from scratch; no third-party icon paths.

**Verify:** Theme Check passes; snippet renders each icon in a test render.

### Step 3: Section skeleton and schema

**Do:** Create the section with schema, padding style block and CSS loading.
**Files:** `sections/jax-category-tiles.liquid`, `assets/jax-category-tiles.css` (empty stub)
**Details:**
- `{{ 'jax-category-tiles.css' | asset_url | stylesheet_tag }}`
- Section settings: `heading` (text), `heading_size` none — use `h2` class `h2`; `columns_desktop` (range 3–6, default 4); `mobile_layout` (select grid/swipe, default grid); `color_scheme` (default scheme-1); `padding_top`/`padding_bottom` (range 0–100, step 4, default 24/36).
- Block `tile` (limit via `max_blocks: 8`): `collection` (collection), `label` (text), `icon` (select: collector-ball, sparkles, card-stack, price-tag, lightning-bolt, star, none; default sparkles), `custom_icon` (image_picker, info: "Overrides the icon above").
- Preset "Category tiles" with 4 tile blocks: collector-ball, sparkles, card-stack, price-tag.
- `"tag": "section"`, `"class": "section"`, `disabled_on` header/footer groups.

**Verify:** section appears in "Add section" in the customizer on homepage and another template.

### Step 4: Markup

**Do:** Output heading and the tile list.
**Files:** `sections/jax-category-tiles.liquid`
**Details:**
- Wrapper: `<div class="color-{{ scheme }} gradient"><div class="jax-tiles page-width section-{{ section.id }}-padding jax-tiles--mobile-{{ mobile_layout }}" style="--jax-tiles-columns: {{ columns_desktop }};">`.
- Heading: if set `<h2 class="jax-tiles__heading h2">`, else `<h2 class="visually-hidden">Shop by category</h2>`.
- `<ul class="jax-tiles__list" role="list">`; per valid block `<li class="jax-tiles__item" {{ block.shopify_attributes }}>` → `<a class="jax-tile" href="{{ collection.url }}">` containing icon wrapper, `<span class="jax-tile__label">`, and arrow `<span class="jax-tile__arrow" aria-hidden="true">` (Dawn `icon-arrow.svg` via `inline_asset_content` or inline SVG).
- Label: `block.settings.label | default: collection.title | escape`.
- Custom icon: `image_url: width: 160 | image_tag: width: 80, height: 80, loading: 'lazy', alt: '', class: 'jax-tile__icon-img'`; else `render 'jax-category-icon', icon: block.settings.icon`.

**Verify:** rendered HTML has one link per tile with correct href and accessible name = label.

### Step 5: Desktop CSS

**Do:** Style tiles to match the reference.
**Files:** `assets/jax-category-tiles.css`
**Details:**
- `.jax-tiles__list`: grid, `grid-template-columns: repeat(var(--jax-tiles-columns), minmax(0, 1fr))`, gap ~1.6rem; reset list styles.
- `.jax-tile`: flex column, centred, padding ~2rem 1.6rem, background `#faf7ef` (slightly lighter than scheme bg via `rgba(255,255,255,.6)` over off-white), radius 1.2rem, `box-shadow: 0 2px 8px rgba(51,51,51,.08)`, charcoal text, no underline, min-height ≥ 44px.
- Icon box 56–64px square; label row = label + arrow, Montserrat 700 ~1.8rem desktop.
- Hover (`@media (hover: hover)`): `translateY(-3px)`, deeper shadow, arrow `translateX(4px)`; transitions ~180ms.
- `:focus-visible`: `outline: 3px solid var(--jax-yellow); outline-offset: 3px`.
- `@media (prefers-reduced-motion: reduce)`: no transforms or transitions.

**Verify:** matches the screenshot at 1440 and 1024px; hover/focus visible.

### Step 6: Mobile layouts

**Do:** Add Grid and Swipe mobile modes.
**Files:** `assets/jax-category-tiles.css`
**Details:**
- `@media (max-width: 749px)`: `.jax-tiles--mobile-grid .jax-tiles__list { grid-template-columns: repeat(2, minmax(0,1fr)); gap: 1rem; }`; smaller icon (~44px) and label (~1.5rem).
- `.jax-tiles--mobile-swipe .jax-tiles__list`: `display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-inline: 1.5rem; scrollbar-width: none`; items `flex: 0 0 42%; scroll-snap-align: start`; `::-webkit-scrollbar { display: none }`; keep shadow visible with vertical padding on the list.
- Tablet (750–989px): cap columns at 3 or keep the setting if it fits — use `min(var(--jax-tiles-columns), 3)`-equivalent via a media query.
- Labels wrap (`overflow-wrap: anywhere` not needed; normal wrap) — no truncation.

**Verify:** 320, 375, 768px in both modes; no horizontal page scroll in Grid mode.

### Step 7: Edge cases

**Do:** Handle missing data.
**Files:** `sections/jax-category-tiles.liquid`
**Details:**
- Count valid tiles first (`block.settings.collection != blank`); if zero and not `request.design_mode`, render nothing.
- In `request.design_mode`, tiles without a collection render a non-link placeholder (`<div class="jax-tile jax-tile--placeholder">`, dashed border, label "Choose a collection").
- `icon == 'none'` and no upload → no icon wrapper output.

**Verify:** storefront hides empty tiles; editor shows placeholders; empty section outputs nothing.

### Step 8: Homepage placement

**Do:** Add the section to the homepage template.
**Files:** `templates/index.json`
**Details:**
- New section key `jax_category_tiles`, inserted in `order` after `jax_hero`, before `featured_collection`; four tile blocks with icons, collections empty.
- Push only the changed/new files to the dev theme with `--only` and `--nodelete`; never `--allow-live`.
- After the user picks collections and saves, pull `templates/index.json` from the dev theme and commit the sync.

**Verify:** dev theme homepage shows tiles between hero and Featured Cards; live unchanged.

### Step 9: Verification

**Do:** Run checks and record results.
**Details:**
- `shopify theme check` — baseline 0 errors / 5 stock warnings.
- Pull back pushed files from the dev theme and `cmp` against the repo.
- Responsive review at 320/375/768/1024/1440 (user, via preview — storefront is password-protected), keyboard, reduced motion.
- Generate/refresh `OUTPUT-qa-debugging.md` results; report files, decisions, tests, risks.

**Verify:** QA Round 1 ready for the user.

## Risks & Considerations

- **Collection handles unknown** — tiles stay empty until picked in the editor; live is unaffected until release.
- **Collector ball icon** — must read as clearly different from the trademarked Poké Ball; review it before release.
- **Swipe on iOS Safari** — scroll-snap peek and scrollbar hiding need real-device testing.
- **Password-protected storefront** — Claude can't visually inspect; visual checks rely on the user/editor preview.
- **Mobile height** — the 2 × 2 grid adds ~300px on mobile; deciding factor for Grid vs Swipe.
- **Editor drift** — always pull and compare live/dev JSON before any push so customizer changes aren't overwritten.

## Open Questions

- None.
