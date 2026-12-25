# QA: Pokémon Interactive Hero

Feature spec: `.claude/feature/pokemon_interactive_section/feature.md`
Implementation plan: `.claude/feature/pokemon_interactive_section/OUTPUT-implementation-plan.md`

## How to Use This File

1. Run through the checklist after implementation. Check the items that pass, and add notes under the items that fail.
2. Tell AI to read this file. It will fix the issues and reset the checklist for another round.
3. Repeat until everything passes.
4. Previous rounds are kept as a log below the current round.

Test on the **"Jax – Hero Dev"** preview while logged in to the admin. The storefront is password-protected.

## Current Round (Round 1)

Status: Waiting for the build

### Core behavior

- [ ] The homepage starts with the hero: text on the left, three cards on the right, on a royal-blue background.
- [ ] The headline reads "Small Shop. Big Collection." in Bangers, the tagline reads "From my collection to yours.", and the button reads "Shop Pokémon Cards".
- [ ] The headline and tagline are real text: you can select them with the mouse.
- [ ] The cards are Cubone on the left (tilted left), Gengar in the center and in front, and Pikachu on the right (tilted right).
- [ ] Moving the mouse onto Gengar: it comes to the front, lifts slightly and tilts toward the pointer.
- [ ] The tilt follows the mouse smoothly, a little behind it (weighted, not jerky).
- [ ] Gengar shows the rainbow foil shimmer plus a glare spot that follows the mouse.
- [ ] Cubone and Pikachu show only a soft glare, with no rainbow.
- [ ] Moving the mouse off a card: it springs back gently to its resting angle.
- [ ] Moving quickly from one card to the next: the first eases back while the next reacts, with no flicker.
- [ ] Clicking each card opens the right product page.
- [ ] Clicking the button opens the collection it links to.
- [ ] Once the mouse has left and the cards have settled, nothing keeps moving.

### Settings and data

- [ ] In the theme editor, changing a card's **Finish** to Holo or Common changes the sheen immediately.
- [ ] With Finish set to **Auto**, Gengar is Holo (its `custom.finish` is non-Normal) and Cubone and Pikachu are Common.
- [ ] Changing a card's **Angle** setting changes its resting tilt.
- [ ] **Effect strength** (subtle, medium, strong) visibly changes how strong the sheen and tilt are.
- [ ] **Card spacing** changes how much the cards overlap.
- [ ] **Section height** (small, medium, large) changes the hero's height.
- [ ] Changing the **color scheme** changes the background and text colors.
- [ ] Editing the headline, tagline, button label and link all update correctly.

### Edge cases

- [ ] Removing a card's **Card image**: it falls back to the product's main photo, cropped to card shape and not stretched.
- [ ] A card with an image but **no product**: the image shows and isn't clickable.
- [ ] A card with **no product and no image**: an outline shows in the editor, and nothing shows on the preview outside the editor.
- [ ] Deleting one card block (two left): the remaining cards are centered and look balanced.
- [ ] A card whose product is **sold out** (set its inventory to 0 on a test copy, not a real listing): a small "Sold" badge shows and the card still links to the product.
- [ ] A product with a **blank** `custom.finish` on Auto: shows Common.

### Mobile and touch

- [ ] **On a real phone:** the text sits above the cards, the cards are smaller but still overlap, and the page doesn't scroll sideways.
- [ ] Scrolling the hero into view **the first time**: each card gets one shine sweep, staggered.
- [ ] Scrolling away and back: the sweep **doesn't** play again.
- [ ] Dragging on a card doesn't tilt it, and the page scrolls normally.
- [ ] A single tap on a card opens its product.
- [ ] Layout checked at 320, 375, 768, 1024 and 1440 px wide, with no overlap of the text or button and no clipped headline.

### Accessibility

- [ ] Pressing Tab from the top of the page reaches each card and the button in a logical order.
- [ ] Every focused card and the button show a clearly visible focus outline.
- [ ] A focused card shows a still sheen and doesn't tilt.
- [ ] Enter on a focused card opens its product.
- [ ] VoiceOver (⌘F5 on a Mac) reads each card as its name and price, for example "Gengar, $X.XX, link", plus "Sold out" when it applies.
- [ ] With **Reduce Motion** on (macOS: System Settings → Accessibility → Display; iPhone: Accessibility → Motion), there's no tilt, no sweep and no transitions, and the links work.
- [ ] Nothing important depends on hovering.

### Performance

- [ ] The page doesn't jump while the card images load (no layout shift).
- [ ] The Gengar image appears quickly, as the first image on the page.
- [ ] Lighthouse lab results recorded below: LCP ≤ 2.5 s, CLS ≤ 0.1, Total Blocking Time noted.

**Lighthouse results:**

### Shopify theme editor

- [ ] "Jax hero" can be added from **Add section** and comes with three cards.
- [ ] Editing settings repeatedly (ten or more changes) never leaves doubled effects or a broken hero.
- [ ] Clicking a card block in the sidebar shows that card in its rest pose.
- [ ] Removing and re-adding the section works.
- [ ] Theme Check shows 0 errors.

### Browsers

- [ ] Chrome (desktop): the sheen and tilt look right.
- [ ] Safari (desktop): the blend effects look right (Safari renders them differently).
- [ ] Firefox (desktop): the sheen and tilt work.
- [ ] Safari on iPhone: the sweep plays and taps work.

## Previous Rounds

[Empty on first generation. After each QA round, AI moves the completed round here with results preserved.]
