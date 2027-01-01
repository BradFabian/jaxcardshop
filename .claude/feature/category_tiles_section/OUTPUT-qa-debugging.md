# QA: Category Tiles

Feature spec: `.claude/feature/category_tiles_section/feature.md`
Implementation plan: `.claude/feature/category_tiles_section/OUTPUT-implementation-plan.md`

## How to Use This File

1. Run through the checklist after implementation — check items that pass, add notes on items that fail
2. Tell AI to read this file — it will fix the issues and reset the checklist for another round
3. Repeat until everything passes
4. Previous rounds are kept as a log below the current round

## Current Round (Round 1)

Status: **Passed** — tested by the owner on the live theme, completed 2027-01-01. Every item passed; no fixes needed, so no Round 2. Live theme JSON re-checked against the repo afterwards: identical (QA setting changes were reverted).

### Core behavior

- [x] Homepage (dev theme) shows the tiles directly below the hero and above Featured Cards
- [x] Four tiles show: Pokémon (collector ball), Rare & Holo (sparkles), Card Bundles (card stack), Under $5 (price tag)
- [x] Clicking the icon, the label and the empty space of each tile all open the correct collection
- [x] Tile with empty label setting shows the collection's title; typing a label override replaces it
- [x] Changing a tile's icon select to each of the 6 icons shows the matching icon
- [x] Uploading a custom icon image replaces the built-in icon; removing it brings the built-in icon back
- [x] Desktop columns setting 3, 4, 5 and 6 each change the number of tiles per row at 1440px
- [x] Tiles match the reference: off-white rounded cards, soft shadow, bold label, → arrow
- [x] Hover a tile: it lifts slightly, shadow deepens, arrow nudges right; resets on mouse leave

### Edge cases

- [x] Tile with no collection picked: hidden on the storefront preview, placeholder shown in the editor
- [x] All tiles without collections: section outputs nothing on the storefront (no empty gap)
- [x] Icon set to "None" and no upload: tile shows label + arrow only, still aligned with the others
- [x] 8 tiles with 4 columns: wraps cleanly into two rows
- [x] Long label (e.g. "Scarlet & Violet Booster Bundles") wraps without cutting off or overflowing
- [x] Tile linking to a collection with no products still renders and opens the empty collection page

### Mobile

- [x] 375px, Grid: 2 × 2 grid, no horizontal page scroll
- [x] 320px, Grid: labels ("Card Bundles") wrap, nothing cut off, tiles still tappable
- [x] 768px: layout looks balanced (no squashed tiles)
- [x] Switch mobile layout to Swipe: tiles in one row, swipe snaps tile by tile, next tile peeks in
- [x] Swipe: no visible scrollbar, shadows not clipped
- [x] Real phone (iOS Safari): tap opens the collection; swipe feels natural
- [x] Decide: is the 2 × 2 grid too tall on the phone? (if yes → switch homepage to Swipe)
  **Result:** No — homepage stays on Grid.

### Accessibility

- [x] Tab moves through tiles one at a time in order; yellow focus ring clearly visible
- [x] Enter on a focused tile opens its collection
- [x] VoiceOver reads each tile as a link with its label (e.g. "Rare & Holo, link"), icons not announced
- [x] With no heading set, VoiceOver headings rotor lists "Shop by category"
- [x] With a heading set, it is visible and read once (no duplicate hidden heading)
- [x] Reduced motion on (macOS Accessibility → Display → Reduce motion): no lift, nudge or transitions
- [x] Label text contrast passes on the off-white tile (charcoal on off-white)

### Theme editor

- [x] Section can be added from "Add section" on the homepage
- [x] Section can be added on another template (e.g. a page or collection template)
- [x] Adding, removing and reordering tiles updates the preview immediately
- [x] Clicking a tile in the preview selects its block in the sidebar
- [x] Color scheme and padding settings change the section as expected
- [x] Live theme is unchanged (tiles only on "Jax – Category Tiles Dev")

### Quality checks

- [x] `shopify theme check`: 0 errors (baseline 5 stock warnings)
- [x] No layout shift when the homepage loads (tiles don't jump)
- [x] Collector ball icon reviewed and clearly not a Poké Ball

## Previous Rounds

[Empty on first generation. After each QA round, AI moves the completed round here with results preserved.]
