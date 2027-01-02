# QA: Meet Jax

Feature spec: `.claude/feature/meet_jax_section/feature.md`
Implementation plan: `.claude/feature/meet_jax_section/OUTPUT-implementation-plan.md`

## How to Use This File

1. Run through the checklist after implementation — check items that pass, add notes on items that fail
2. Tell AI to read this file — it will fix the issues and reset the checklist for another round
3. Repeat until everything passes
4. Previous rounds are kept as a log below the current round

## Current Round (Round 1)

Status: **Passed** — tested by the owner, completed 2027-01-01. Every item passed; no fixes needed, so no Round 2. Meet Jax settings on the dev theme re-checked against the repo afterwards: identical. The dev theme does have four Featured products setting changes that are not in the repo (products shown 4, view all off, ratings on, mobile swipe on).

Checked by Claude before handoff, in a local render with the theme CSS, stand-in colours for the photo and a fallback body font (not the real storefront): no horizontal overflow at 320, 375, 768, 1024 and 1440px; accent bar stays on the first line of a wrapped heading; focus ring visible; theme check 0 errors / 5 stock warnings.

### Core behavior

- [x] Dev homepage shows Meet Jax directly after the promo banner
- [x] Desktop (1440 and 1024px): photo left, text right, roughly equal columns
- [x] Photo has rounded corners; product images elsewhere are still square
- [x] "Meet Jax" shows in Bangers with the yellow accent bar before it
- [x] Both story paragraphs show as written
- [x] "Our Story →" is a yellow pill button and opens the About / Our Story page
- [x] Overall look is close enough to the Meet Jax area of savor-homepage.png (if not → consider the custom-section fallback)

### Edge cases

- [x] No portrait picked: Dawn placeholder shows (dev only)
- [x] Change the heading to two lines of text: accent bar still sits neatly beside the first line
- [x] Clear the button link: button shows as disabled — confirms the link must be set before release
- [x] Long text: wraps cleanly, button stays a comfortable size

### Mobile

- [x] 375px: photo first, then heading, text and button
- [x] 320px: nothing cut off; button label fits
- [x] 768px: layout looks balanced
- [x] Real phone (iOS Safari): layout and button tap work

### Accessibility

- [x] Tab reaches the button once, with a clearly visible focus ring; Enter opens the page
- [x] VoiceOver: "Meet Jax" announced as a heading (level 2); portrait alt text read (once set); one "Our Story, link"
- [x] Text contrast on off-white is comfortable to read
- [x] Page still has only one h1 (the hero heading)

### Site-wide check

- [x] Add an Image with text section on another page/template: same accent bar, pill button, rounded image
- [x] Other sections (hero, tiles, banner, featured products, footer) look unchanged

### Theme editor

- [x] Changing image, text, alignment and color scheme settings updates the preview
- [x] Live theme unchanged (Meet Jax only on "Jax – Meet Jax Dev")

### Quality checks

- [x] `shopify theme check`: 0 errors (baseline 5 stock warnings)
- [x] No layout shift when the section loads
- [x] Before merge: homepage Meet Jax disabled if the approved portrait isn't set

## Previous Rounds

[Empty on first generation. After each QA round, AI moves the completed round here with results preserved.]
