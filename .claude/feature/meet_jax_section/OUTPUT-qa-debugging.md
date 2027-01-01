# QA: Meet Jax

Feature spec: `.claude/feature/meet_jax_section/feature.md`
Implementation plan: `.claude/feature/meet_jax_section/OUTPUT-implementation-plan.md`

## How to Use This File

1. Run through the checklist after implementation — check items that pass, add notes on items that fail
2. Tell AI to read this file — it will fix the issues and reset the checklist for another round
3. Repeat until everything passes
4. Previous rounds are kept as a log below the current round

## Current Round (Round 1)

Status: Built, ready for testing (still needed: About page content)

Checked by Claude before handoff, in a local render with the theme CSS, stand-in colours for the photo and a fallback body font (not the real storefront): no horizontal overflow at 320, 375, 768, 1024 and 1440px; accent bar stays on the first line of a wrapped heading; focus ring visible; theme check 0 errors / 5 stock warnings. Everything below still needs checking on the dev theme.

### Core behavior
- [ ] Dev homepage shows Meet Jax directly after the promo banner
- [ ] Desktop (1440 and 1024px): photo left, text right, roughly equal columns
- [ ] Photo has rounded corners; product images elsewhere are still square
- [ ] "Meet Jax" shows in Bangers with the yellow accent bar before it
- [ ] Both story paragraphs show as written
- [ ] "Our Story →" is a yellow pill button and opens the About / Our Story page
- [ ] Overall look is close enough to the Meet Jax area of savor-homepage.png (if not → consider the custom-section fallback)

### Edge cases
- [ ] No portrait picked: Dawn placeholder shows (dev only)
- [ ] Change the heading to two lines of text: accent bar still sits neatly beside the first line
- [ ] Clear the button link: button shows as disabled — confirms the link must be set before release
- [ ] Long text: wraps cleanly, button stays a comfortable size

### Mobile
- [ ] 375px: photo first, then heading, text and button
- [ ] 320px: nothing cut off; button label fits
- [ ] 768px: layout looks balanced
- [ ] Real phone (iOS Safari): layout and button tap work

### Accessibility
- [ ] Tab reaches the button once, with a clearly visible focus ring; Enter opens the page
- [ ] VoiceOver: "Meet Jax" announced as a heading (level 2); portrait alt text read (once set); one "Our Story, link"
- [ ] Text contrast on off-white is comfortable to read
- [ ] Page still has only one h1 (the hero heading)

### Site-wide check
- [ ] Add an Image with text section on another page/template: same accent bar, pill button, rounded image
- [ ] Other sections (hero, tiles, banner, featured products, footer) look unchanged

### Theme editor
- [ ] Changing image, text, alignment and color scheme settings updates the preview
- [ ] Live theme unchanged (Meet Jax only on "Jax – Meet Jax Dev")

### Quality checks
- [ ] `shopify theme check`: 0 errors (baseline 5 stock warnings)
- [ ] No layout shift when the section loads
- [ ] Before merge: homepage Meet Jax disabled if the approved portrait isn't set

## Previous Rounds

[Empty on first generation. After each QA round, AI moves the completed round here with results preserved.]
