# QA: Promo Banner

Feature spec: `.claude/feature/marketing_banner_section/feature.md`
Implementation plan: `.claude/feature/marketing_banner_section/OUTPUT-implementation-plan.md`

## How to Use This File

1. Run through the checklist after implementation — check items that pass, add notes on items that fail
2. Tell AI to read this file — it will fix the issues and reset the checklist for another round
3. Repeat until everything passes
4. Previous rounds are kept as a log below the current round

## Current Round (Round 1)

Status: Not started (waiting for implementation)

### Core behavior
- [ ] Dev homepage shows the banner directly after Featured Products
- [ ] Desktop: mascot | divider | heading + subtext | button on the right, vertically centred
- [ ] Heading reads "Collect • Trade • Grow" in outlined Bangers with yellow dots
- [ ] Subtext shows in white Montserrat
- [ ] With no image picked, the raven mascot shows; picking an image replaces it; removing it brings the mascot back
- [ ] Setting a button link shows the yellow pill button with arrow; clicking it opens the link
- [ ] Divider setting off hides the divider
- [ ] Stripes setting toggles the diagonal stripes
- [ ] Background image shows behind the content; overlay slider darkens it (0% → 90%)
- [ ] Color scheme setting changes background and text colours
- [ ] Banner matches the reference screenshot (rounded, contained to page width)

### Edge cases
- [ ] Heading, subtext and button label all empty → no banner and no empty gap on the storefront
- [ ] Button label set but link empty (current homepage state) → no button, banner still looks balanced
- [ ] Link set but label empty → no button
- [ ] Very long heading and subtext wrap without overflowing or squashing the button
- [ ] Image alt text setting filled → announced by VoiceOver; empty → image skipped

### Mobile
- [ ] 375px: stacked and centred — image, heading, subtext, full-width button
- [ ] 320px: nothing cut off, button label fits or wraps cleanly
- [ ] 768px: layout still looks balanced
- [ ] "Whole banner clickable" on: tapping the text or image opens the button's link
- [ ] "Whole banner clickable" off: only the button is tappable
- [ ] "Show image on mobile" off: image and divider hidden; text + button only
- [ ] Real phone (iOS Safari): layout and tap behave as above
- [ ] Decide: homepage shows the image on mobile? (yes / no)

### Accessibility
- [ ] Tab lands only on the button (once), with a clearly visible yellow focus ring
- [ ] Enter on the focused button opens the link
- [ ] VoiceOver reads the heading as "Collect Trade Grow" (dots not announced) and one "Trade With Us, link"
- [ ] Mobile overlay link is not announced separately by VoiceOver
- [ ] White text on royal blue is readable; text stays readable with a background image + overlay
- [ ] Reduced motion on: no button transition

### Theme editor
- [ ] Section can be added from "Add section" on the homepage and on another template (collection or page)
- [ ] Two banners with different content can sit on the same page
- [ ] Changing each setting updates the preview immediately
- [ ] Live theme unchanged (banner only on "Jax – Promo Banner Dev")

### Quality checks
- [ ] `shopify theme check`: 0 errors (baseline 5 stock warnings)
- [ ] No layout shift when the banner loads
- [ ] Before merge: homepage banner set to disabled if the Trade With Us page doesn't exist yet

## Previous Rounds

[Empty on first generation. After each QA round, AI moves the completed round here with results preserved.]
