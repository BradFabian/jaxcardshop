# QA: Promo Banner

Feature spec: `.claude/feature/marketing_banner_section/feature.md`
Implementation plan: `.claude/feature/marketing_banner_section/OUTPUT-implementation-plan.md`

## How to Use This File

1. Run through the checklist after implementation — check items that pass, add notes on items that fail
2. Tell AI to read this file — it will fix the issues and reset the checklist for another round
3. Repeat until everything passes
4. Previous rounds are kept as a log below the current round

## Current Round (Round 1)

Status: **Passed** — tested by the owner on the live theme ("Jax – Promo Banner Dev" was published for QA), completed 2027-01-01. Every item passed; no fixes needed, so no Round 2. Homepage keeps the image on mobile. Live theme JSON re-checked against the repo afterwards: identical (QA setting changes were reverted). Note: "Live theme unchanged" and "disabled before merge" no longer applied — the theme was published for QA and the Trade With Us page existed before merge.

### Core behavior

- [x] Dev homepage shows the banner directly after Featured Products
- [x] Desktop: mascot | divider | heading + subtext | button on the right, vertically centred
- [x] Heading reads "Collect • Trade • Grow" in outlined Bangers with yellow dots
- [x] Subtext shows in white Montserrat
- [x] With no image picked, the raven mascot shows; picking an image replaces it; removing it brings the mascot back
- [x] Setting a button link shows the yellow pill button with arrow; clicking it opens the link
- [x] Divider setting off hides the divider
- [x] Stripes setting toggles the diagonal stripes
- [x] Background image shows behind the content; overlay slider darkens it (0% → 90%)
- [x] Color scheme setting changes background and text colours
- [x] Banner matches the reference screenshot (rounded, contained to page width)

### Edge cases

- [x] Heading, subtext and button label all empty → no banner and no empty gap on the storefront
- [x] Button label set but link empty (current homepage state) → no button, banner still looks balanced
- [x] Link set but label empty → no button
- [x] Very long heading and subtext wrap without overflowing or squashing the button
- [x] Image alt text setting filled → announced by VoiceOver; empty → image skipped

### Mobile

- [x] 375px: stacked and centred — image, heading, subtext, full-width button
- [x] 320px: nothing cut off, button label fits or wraps cleanly
- [x] 768px: layout still looks balanced
- [x] "Whole banner clickable" on: tapping the text or image opens the button's link
- [x] "Whole banner clickable" off: only the button is tappable
- [x] "Show image on mobile" off: image and divider hidden; text + button only
- [x] Real phone (iOS Safari): layout and tap behave as above
- [x] Decide: homepage shows the image on mobile? (yes / no) yeah its fine

### Accessibility

- [x] Tab lands only on the button (once), with a clearly visible yellow focus ring
- [x] Enter on the focused button opens the link
- [x] VoiceOver reads the heading as "Collect Trade Grow" (dots not announced) and one "Trade With Us, link"
- [x] Mobile overlay link is not announced separately by VoiceOver
- [x] White text on royal blue is readable; text stays readable with a background image + overlay
- [x] Reduced motion on: no button transition

### Theme editor

- [x] Section can be added from "Add section" on the homepage and on another template (collection or page)
- [x] Two banners with different content can sit on the same page
- [x] Changing each setting updates the preview immediately
- [x] Live theme unchanged (banner only on "Jax – Promo Banner Dev")

### Quality checks

- [x] `shopify theme check`: 0 errors (baseline 5 stock warnings)
- [x] No layout shift when the banner loads
- [x] Before merge: homepage banner set to disabled if the Trade With Us page doesn't exist yet

## Previous Rounds

[Empty on first generation. After each QA round, AI moves the completed round here with results preserved.]
