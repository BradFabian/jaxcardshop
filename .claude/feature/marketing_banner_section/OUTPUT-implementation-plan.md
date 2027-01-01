# Implementation Plan: Promo Banner

Generated: 2027-01-01
Feature spec: `.claude/feature/marketing_banner_section/feature.md`

## Summary

Custom Liquid + CSS section `jax-promo-banner` (no JavaScript): a contained, rounded horizontal banner with three columns — image (raven mascot by default) | outlined Bangers heading with auto-yellow "•" dots + subtext | one yellow pill button. Background = color scheme + optional CSS stripes + optional background image with overlay; stacks on mobile with "whole banner clickable" and "show image" settings. Available on any template; on the homepage it sits after Featured Products and stays disabled on live until the Trade With Us page exists.

## Human-First Breakdown

### Admin Setup (human tasks in Shopify admin)

No admin setup required — content comes from the section preset (mockup copy). When the Trade With Us page exists (separate feature), pick it as the button link and enable the homepage banner.

### Code Preparation (before any visitor touches the page)

1. Create the section with settings: image + alt text, divider, heading, subtext, button label + link, color scheme, stripes, background image + overlay, whole-banner-clickable on mobile, show image on mobile, padding.
2. Fall back to the raven mascot when no image is picked.
3. Wrap every "•" in the heading in a yellow, screen-reader-hidden span.
4. Render the button only when both label and link are set.
5. Render nothing when heading, subtext and button are all empty.
6. Output the stripe layer and background image layer only when enabled/set.
7. Add the homepage banner after Featured Products with the mockup copy and an empty link.

### Live Behavior (when a user interacts)

1. Page loads; banner renders without layout shift; images lazy-load (below the fold).
2. Desktop: mascot | divider | heading + subtext | button on the right.
3. Pointer hovers the button — brand hover state.
4. Keyboard user tabs — only the button receives focus, with a yellow focus ring.
5. Visitor clicks the button — its link opens.
6. Mobile: everything stacks and centres; the button is full width.
7. Mobile with "whole banner clickable" on — tapping anywhere on the banner opens the link.
8. Mobile with "show image" off — only text and button show; the divider is hidden.

## Files

### New Files
- `sections/jax-promo-banner.liquid` — markup, schema, preset, per-section padding, CSS loading
- `assets/jax-promo-banner.css` — layout, heading outline, dots, divider, button, stripes, background image/overlay, mobile

### Modified Files
- `templates/index.json` — add `jax_promo_banner` after `featured_collection` (set `"disabled": true` before merge if the Trade page doesn't exist yet)

### Theme Components Reused
- Dawn `button button--primary` + `icon-arrow.svg` via `inline_asset_content` (same as `jax-hero` CTA)
- `page-width`, `color-{{ section.settings.color_scheme }} gradient`, per-section padding `{%- style -%}` block (0.75× on mobile)
- `"disabled_on": { "groups": ["header", "footer"] }`, `t:sections.all.padding.*` / `t:sections.all.colors.label` locale keys
- Hero outline text-shadow (`.jax-hero__heading`) and pill button sizing (`.jax-hero__button`) — copied into the banner CSS, hero untouched
- `--jax-yellow` from `assets/jax-brand.css`; `'raven-mascot.png' | asset_url`

## Build Steps

### Step 1: Create the unpublished dev theme

**Do:** Confirm repo matches live, then push this branch as a new unpublished theme.
**Files:** none
**Details:**
- `shopify theme list`; live is "Jax – Category Tiles Dev" #170819125465.
- Pull live `config`, `templates`, `sections` JSON; semantic compare with the repo (sync drift first if any).
- `shopify theme push --unpublished --theme "Jax – Promo Banner Dev"`.

**Verify:** new theme listed as unpublished; live unchanged.

### Step 2: Section skeleton and schema

**Do:** Create the section file with schema and preset; empty CSS stub.
**Files:** `sections/jax-promo-banner.liquid`, `assets/jax-promo-banner.css`
**Details:**
- Settings: `image` (image_picker, info: defaults to raven mascot), `image_alt` (text), `show_divider` (checkbox, true), `heading` (text, default "Collect • Trade • Grow"), `subtext` (text, default "Buy, sell and trade cards with a fellow collector."), `button_label` (text, default "Trade With Us"), `button_link` (url), `color_scheme` (default scheme-3), `show_stripes` (checkbox, true), `background_image` (image_picker), `overlay_opacity` (range 0–90, step 5, default 40, %), `mobile_full_link` (checkbox, true), `mobile_show_image` (checkbox, true), `padding_top` / `padding_bottom` (0–100, step 4, default 24/24).
- `"tag": "section"`, `"class": "section"`, `disabled_on` header/footer, preset "Promo banner".

**Verify:** section appears in "Add section" on homepage and another template; Theme Check clean.

### Step 3: Markup

**Do:** Build the banner structure.
**Files:** `sections/jax-promo-banner.liquid`
**Details:**
- Outer `page-width section-{{ section.id }}-padding`; inner `<div class="jax-banner color-{{ scheme }} gradient{% if mobile_show_image == false %} jax-banner--hide-image-mobile{% endif %}">` (position relative, rounded).
- Layers: `.jax-banner__bg` image (`image_url: width: 1500` + `image_tag` with `widths: '750, 1100, 1500, 2000'`, `sizes`, `loading: 'lazy'`, `alt: ''`) + `.jax-banner__overlay` (`opacity` from setting), only when `background_image` set; `.jax-banner__stripes` when `show_stripes`.
- Content row `.jax-banner__content`: `.jax-banner__media` (picked image via `image_url: width: 300 | image_tag: width: 150, height: …, loading: 'lazy', alt: image_alt`, else `<img src="{{ 'raven-mascot.png' | asset_url }}" width="259" height="183" loading="lazy" alt="{{ image_alt | escape }}">`), `.jax-banner__divider` (`aria-hidden`) when `show_divider`, `.jax-banner__text` with `<h2 class="jax-banner__heading h1">` and `<p class="jax-banner__subtext">`, `.jax-banner__action` with the button.
- Dots: `heading | escape | replace: '•', '<span class="jax-banner__dot" aria-hidden="true">•</span>'`.
- Button: `<a class="button button--primary jax-banner__button" href="{{ button_link }}">` label + arrow, only when label and link are set.
- Mobile overlay link: `<a class="jax-banner__overlay-link" href="…" tabindex="-1" aria-hidden="true"></a>` only when `mobile_full_link` and the button renders.
- Whole section skipped when heading, subtext and button are all blank.

**Verify:** rendered HTML has one focusable link; dots wrapped; mascot shown by default.

### Step 4: Desktop CSS

**Do:** Match the reference screenshot.
**Files:** `assets/jax-promo-banner.css`
**Details:**
- `.jax-banner`: `position: relative; overflow: hidden; border-radius: 1.6rem;` padding ~2.8rem 4rem.
- `.jax-banner__content`: `position: relative; z-index: 2; display: flex; align-items: center; gap: 3.2rem`.
- Media ~12rem wide, `flex-shrink: 0`, `height: auto`.
- Divider: `width: 0.2rem; align-self: stretch; background: currentColor; opacity: 0.8`.
- Heading: Bangers (`.h1` display class), `font-size` ~4.4rem, `text-shadow` outline copied from `.jax-hero__heading` with `--jax-ink: #141828`, margin 0; `.jax-banner__dot { color: var(--jax-yellow); margin-inline: 0.15em; }`.
- Subtext: Montserrat 600, 1.7rem, margin 0.4rem 0 0.
- Action: `margin-left: auto; flex-shrink: 0`; button `--buttons-radius: 4rem`, `min-height: 5.2rem`, padding 0 3.2rem, 1.7rem bold, gap 1rem; arrow 1.6rem.
- Stripes: `repeating-linear-gradient(-45deg, rgba(255,255,255,.06) 0 1.6rem, transparent 1.6rem 3.2rem)` absolutely positioned, z-index 0, `pointer-events: none`.
- Background image layer `object-fit: cover; inset: 0; z-index: 0`; overlay `background: #000` z-index 1.
- All font sizes in rem (62.5% root).

**Verify:** matches the screenshot at 1440 and 1024px.

### Step 5: Mobile CSS

**Do:** Stacked layout + mobile settings.
**Files:** `assets/jax-promo-banner.css`
**Details:**
- `@media (max-width: 749px)`: content `flex-direction: column; text-align: center; gap: 1.6rem`; padding ~2.4rem 2rem; heading ~3.2rem; media ~9rem; divider becomes horizontal short line (or hidden — hide for simplicity) ; action `margin: 0; width: 100%`, button `width: 100%`.
- `.jax-banner--hide-image-mobile .jax-banner__media, .jax-banner--hide-image-mobile .jax-banner__divider { display: none; }` on mobile.
- `.jax-banner__overlay-link { display: none; }` desktop; mobile `display: block; position: absolute; inset: 0; z-index: 3;` — button stays above (`z-index: 4`) so the button itself is still the visible target.
- Tablet 750–989px: reduce gaps/heading so the row still fits; allow text to wrap.

**Verify:** 320, 375, 768px; tap anywhere opens link (when enabled).

### Step 6: Edge cases and accessibility

**Do:** Handle empty/missing data and motion.
**Files:** section + CSS
**Details:**
- Empty section → no output; missing link or label → no button and no overlay link.
- Long heading/subtext wrap; button `white-space: nowrap` with text wrap fallback at 320px.
- Button focus: rely on Dawn focus-visible + yellow outline `outline: 0.3rem solid var(--jax-yellow); outline-offset: 0.3rem`.
- `prefers-reduced-motion`: no button transition.

**Verify:** empty/missing cases in the editor; keyboard focus only lands on the button.

### Step 7: Homepage placement

**Do:** Add the banner to the homepage template on the dev theme.
**Files:** `templates/index.json`
**Details:**
- Key `jax_promo_banner`, type `jax-promo-banner`, after `featured_collection` in `order`; mockup copy; `button_link` empty (button hidden until the Trade page exists).
- Push with `--only` + `--nodelete` to the dev theme only; never `--allow-live`.

**Verify:** dev homepage shows the banner after Featured Products; live unchanged.

### Step 8: Verification

**Do:** Checks and QA handoff.
**Details:** `shopify theme check` (baseline 0 errors / 5 stock warnings); pull back pushed files and `cmp`; user reviews in editor and on phone; QA Round 1.

### Step 9: Before merge

**Do:** Protect live.
**Details:** if the Trade With Us page doesn't exist at merge time, set `"disabled": true` on `jax_promo_banner` in `templates/index.json` (and sync that to the dev theme). Enabling it + choosing the link becomes part of the Trade With Us feature.

## Risks & Considerations

- **Mascot resolution** — `raven-mascot.png` is 259 × 183; fine at ~12rem, slightly soft on retina. A larger export from brand files would be sharper.
- **Background images** — busy photos can hurt contrast even with the overlay; review whenever one is set.
- **Release timing** — without the `disabled` step, live would show a banner with no button.
- **Dawn button pseudo-elements** — the mobile full-banner link is a separate overlay element to avoid clashing with Dawn's `.button::after`.
- **Live theme** — live is "Jax – Category Tiles Dev"; a fresh unpublished dev theme is used, no live pushes without approval.

## Open Questions

- None.
