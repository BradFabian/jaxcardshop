# Implementation Plan: Meet Jax

Generated: 2027-01-01
Feature spec: `.claude/feature/meet_jax_section/feature.md`

## Summary

Meet Jax uses Dawn's native "Image with text" section (no new section file) plus a small brand layer in `assets/jax-brand.css` that restyles every Image with text section: yellow accent bar before the heading, rounded image corners, yellow pill button. On the homepage it sits after the promo banner — portrait left, "Meet Jax" (Bangers), two story paragraphs, "Our Story →" to a new About / Our Story page — and stays disabled on live until the approved portrait is set.

## Human-First Breakdown

### Admin Setup (human tasks in Shopify admin)

#### Create the About / Our Story page
The "Our Story" button needs a destination; Dawn renders an unlinked button as disabled. A simple placeholder page is enough — the full About page is a later feature.

- [ ] Online Store → Pages → Add page; title "Our Story" (or "About Jax"); short placeholder text; Save
- [ ] Send Claude the page URL ending (e.g. `/pages/our-story`)

#### Add the approved portrait (when ready)
The section needs the approved portrait (CLAUDE.md: natural proportions, balanced headroom, neutral background). Until then the dev theme shows Dawn's placeholder.

- [ ] Content → Files → upload the approved portrait
- [ ] Set its alt text, e.g. "Jax smiling in front of a shelf of trading cards"
- [ ] Choose it in the Meet Jax section (or send Claude the file name)

### Code Preparation (before any visitor touches the page)

1. Round the image corners in Image with text sections only.
2. Add a yellow accent bar before every Image with text heading.
3. Give Image with text buttons the hero/banner pill shape.
4. Add the homepage Meet Jax section after the banner with heading, two paragraphs and the button linked to the new page.
5. Show Dawn's placeholder image on the dev theme until the portrait exists.

### Live Behavior (when a user interacts)

1. Visitor scrolls past the banner — photo left, "Meet Jax" + story + button right.
2. On mobile the photo comes first, then the text and button.
3. Keyboard user tabs — focus reaches the button with a visible ring.
4. Visitor clicks/taps "Our Story →" — the About / Our Story page opens.

## Files

### New Files
- None.

### Modified Files
- `assets/jax-brand.css` — three small rule blocks scoped to `.image-with-text` (radius, accent bar, pill button)
- `templates/index.json` — homepage `image_with_text` section after `jax_promo_banner` (set `"disabled": true` before merge if the portrait isn't set)

### Theme Components Reused
- Dawn `sections/image-with-text.liquid` (unchanged): heading / text / button blocks, `desktop_image_width: medium` for 50/50, mobile stacking, `aria-disabled` handling
- `--media-radius` variable (overridden only inside `.image-with-text`, so product media stay square)
- Color scheme 1 (off-white bg, charcoal text, yellow button `#ffcf33` with charcoal label)
- Brand heading rule in `jax-brand.css` (`.h1`/`.h2` → Bangers)

## Build Steps

### Step 1: Create the unpublished dev theme

**Do:** Confirm repo matches live, push the branch as a new unpublished theme.
**Files:** none
**Details:**
- `shopify theme list`; live is "Jax – Promo Banner Dev" #170904813785.
- Pull live `config`, `templates`, `sections` JSON; semantic compare with the repo.
- `shopify theme push --unpublished --theme "Jax – Meet Jax Dev"`.

**Verify:** new theme unpublished; live unchanged.

### Step 2: Brand CSS for Image with text

**Do:** Add scoped rules to the brand layer.
**Files:** `assets/jax-brand.css`
**Details:**
- `.image-with-text { --media-radius: 1.6rem; }` (Dawn applies it to `.image-with-text__media`).
- Accent bar: `.image-with-text__heading { position: relative; padding-left: 0.6em; }` + `::before` (absolute, left 0, top ~0.12em, width ~0.18em, height ~0.8em, `background: var(--jax-yellow)`, radius) — sits on the first line, so wrapping headings look right.
- Pill button: `.image-with-text .button { --buttons-radius: 4rem; --buttons-radius-outset: 4rem; min-height: 5.2rem; padding: 0 3.2rem; font-size: 1.7rem; font-weight: var(--font-body-weight-bold); letter-spacing: 0; }` + `:focus-visible` yellow outline.
- All sizes in rem (62.5% root).

**Verify:** Theme Check clean; no other section affected (selectors all start with `.image-with-text`).

### Step 3: Homepage section

**Do:** Add Meet Jax to the homepage template.
**Files:** `templates/index.json`
**Details:**
- Key `image_with_text`, type `image-with-text`, appended after `jax_promo_banner` in `order`.
- Settings: `image` empty (placeholder) until the portrait exists; `height: adapt`; `desktop_image_width: medium`; `layout: image_first`; `image_behavior: none`; `content_layout: no-overlap`; `desktop_content_position: top`; `desktop_content_alignment: left`; `mobile_content_alignment: left`; `section_color_scheme` and `color_scheme: scheme-1`; padding tuned (e.g. 36 / 52).
- Blocks: `heading` ("Meet Jax", `heading_size: h1` — renders as `<h2>` with large display size), `text` (`<p>Hi, I'm Jax! I've always loved collecting trading cards, and now I'm excited to share part of my collection with other fans.</p><p>Jax Card Shop is my first business — helping collectors like you find great cards, rare pulls and new favorites.</p>`, `text_style: body`), `button` ("Our Story →", link = About page URL, primary).
- Push with `--only` + `--nodelete` to the dev theme only.

**Verify:** dev homepage shows Meet Jax after the banner.

### Step 4: Verification

**Do:** Checks and handoff.
**Details:** `shopify theme check` (baseline 0 errors / 5 stock warnings); pull back pushed files and compare; user reviews at 320/375/768/1024/1440, editor and phone; QA Round 1.

### Step 5: Before merge

**Do:** Keep the placeholder off live.
**Details:** if the approved portrait isn't set at merge time, set `"disabled": true` on `image_with_text` in `templates/index.json` and sync to the dev theme. Enabling it is a one-line change once the portrait is chosen.

## Build Notes (2027-01-01)

Changes from the plan:
- **Focus ring is charcoal, not yellow** — yellow is too faint on off-white to meet WCAG contrast.
- **Tighter text padding in the flat layout** (`.background-transparent`) — Dawn's default padding made the text column tall, which stretched and cropped the photo at 768–1024px and indented text on mobile.
- **Multirow sections also get this styling** — Dawn's Multirow reuses the `.image-with-text` classes. No template uses Multirow today.
- **Button links to the existing About page** (`/pages/about`). Its content is still empty.

## Risks & Considerations

- **Site-wide styling:** every future Image with text section gets the accent bar, pill button and rounded corners — intentional.
- **Dawn updates** could rename `.image-with-text__heading`; the rules are small and easy to re-check.
- **Placeholder on live:** guarded by Step 5.
- **Heading style:** charcoal Bangers instead of the mockup's navy italic sans (client choice); fallback is a custom section if it isn't close enough.

## Open Questions

- About page content (page exists but is empty).
- None for the portrait: chosen and set from Shopify Files (kept out of git because the repo is public).
