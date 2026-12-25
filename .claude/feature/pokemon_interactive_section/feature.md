# Pokemon Interactive Section

## Brief

Our Client wants to have a hero section that shows three stylized pokemon cards for which they can update each for any new cards that were recently uploaded onto the site.

The hero will look very similar to the one from the design featured in folder references file savor-homepage.png however the cards will be stylized to reflect movment on by mouse on desktop and tough on mobile with commons and holos having an option to reflect which sheen to show on the cards. This github has the code reference we sjould use. We do not need to ability to click and show the card closer or flip but make the card shine and move gracifully and luxiously with interaction. Clicking the indivdiual cards should go to the corrensponding product page.
http://github.com/simeydotme/pokemon-cards-css

---

## Scoping Questions

Generated: 2026-12-24
Chosen approach: A, our own custom hero section built from scratch. It will be a new `jax-hero` section with three card blocks, written in CSS and plain JavaScript. We will study how the reference effect looks, but we won't copy any of its GPL-3.0 code or textures.

### Q1: How should the cards behave on phones and tablets?

**This is where your brief and CLAUDE.md disagree.** CLAUDE.md asks for "a static version for touch, no device motion permission." Your brief asks for movement on touch. Whatever you choose, visitors who have reduced motion turned on always get still cards, and we never ask for motion-sensor permission.

Touch tilting is risky for two reasons:

- Dragging on a card fights with scrolling the page.
- Tapping has to open the product.

My recommendation is **c**. It gives mobile visitors some sparkle without either problem. If you pick b or c, I'll update CLAUDE.md to match.

- [ ] a) Still cards on touch devices, as CLAUDE.md says.
- [ ] b) Touch-drag tilt. Dragging sideways on a card tilts it and moves the sheen, vertical scrolling still works, and a quick tap opens the product.
- [x] c) A one-time shine sweep across each card when the hero scrolls into view, with no touch interaction. A tap opens the product. (Recommended)

**Notes:**

### Q2: Where does each card's image come from?

The effect only looks right on a **cleanly cropped image of the card front**: card-shaped (63:88), with the background removed or transparent and rounded corners. Your product photos are 4:5 shots on a backdrop, so the sheen would cover the backdrop too. CLAUDE.md also requires real card images, not invented ones.

- [ ] a) Product picker only, using each product's main photo.
- [x] b) Product picker plus a separate "card image" upload for the clean scan. If no card image is uploaded, the product photo is used instead. (Recommended)
- [ ] c) Card image upload plus a manually entered link, with no product picker.

Do you have clean front scans of the three cards to start with?

- [x] Yes, I'll add them to `reference/`.
- [ ] Not yet. I'll scan or photograph them before launch.

**Notes:**

### Q3: Which sheen options should a card have?

Each card in the theme editor gets a "finish" setting. Here's what each finish looks like:

- **Common:** a soft gloss glare that follows the pointer, with no rainbow.
- **Holo:** a rainbow foil shimmer across the card, plus glare.
- **Reverse holo:** foil over everything _except_ the artwork box. This needs a mask shaped to the card layout, which varies by card type.
- **Full art or sparkle:** a fine glitter texture plus rainbow foil.

My recommendation is a and b for the first version. Reverse holo and full art could come in a later round.

- [x] a) Common
- [x] b) Holo
- [ ] c) Reverse holo
- [ ] d) Full art or sparkle

Should a card's finish be filled in automatically from the product's `custom.finish` metafield?

- [ ] Set it manually for each card in the hero settings. (Recommended for now: the metafield definitions haven't been confirmed yet, per CLAUDE.md.)
- [x] Fill it in from the metafield, with a manual override in the hero settings.

**Notes:**
we have an custom.finish metafield on products that have the options if normal holo reverse holo, rainbow foil, textured foil and other. Fot this purpose lets just do anything other than normal gets the holo sheen.

### Q4: On desktop, how should the cards react to the mouse?

Recommendation: **a**. It's the clearest, and it's easy on performance.

- [x] a) Only the card under the pointer reacts. It tilts toward the pointer, lifts slightly, comes to the front and shines. When the mouse leaves, it eases back smoothly. (Recommended)
- [ ] b) All three cards gently follow the mouse anywhere over the hero, and the card under the pointer gets the full effect.

How should the movement feel?

- [x] Smooth and springy. The card follows the pointer with a slight, weighted delay, then settles gently, which gives the "luxurious" feel. (Recommended)
- [ ] Direct. The card tracks the pointer exactly.

**Notes:**

### Q5: What happens when a featured card sells out?

Most cards are quantity one, so this will happen often.

- [ ] a) Keep showing it as normal. The link opens the sold-out product page.
- [x] b) Keep showing it with a small "Sold" badge, and the link still works. (Recommended)
- [ ] c) Hide it automatically. The hero then shows only two cards, so the layout has to cope with that.

**Notes:**

### Q6: What text goes in the hero?

This follows `savor-homepage.png`. The text is real, editable text, not part of the image.

- **Headline:** "Small Shop. Big Collection." in Bangers.
- **Tagline:** "From my collection to yours."
- **Button:** "Shop Pokémon Cards."

Should the card names and prices show under the cards?

- [x] a) No visible labels, as in the mockup. Screen readers still announce each card's name and price, for example "Charizard ex, $39.99." (Recommended)
- [ ] b) Show a small name and price under each card.

Is the headline, tagline and button text above right?

- [x] Yes
- [ ] Changes (add them in the notes)

**Notes:**

---

### Recommendations

- **License:** the reference repo is GPL-3.0 and includes texture images (`galaxy.jpg`, `cosmos-*.png`, `glitter.png` and others). We use it only to see the look we're after, never as code to copy. Our foil comes from CSS gradients and blend modes, plus at most one small original noise texture that we make ourselves.
- **Performance:**
  - The center card (Pikachu) is probably the page's main image, so it loads first and right away; the side cards load normally.
  - The JavaScript only runs while the pointer is moving or the card is settling back. Nothing animates when the page is idle.
  - Card images come from Shopify's CDN in fitted sizes. No outside scripts, and no heavy textures.
- **Accessibility:**
  - Each card is a real link with a clear name.
  - Keyboard focus shows a visible outline and a still sheen.
  - The button never sits under a card, and overlapping cards can't steal each other's clicks.
  - Nothing works by hover only.
- **Theme editor:** each hero cleans up its listeners when it's reloaded, edited or removed in the editor, and more than one hero on a page don't interfere with each other.
- **Customizer settings** (from CLAUDE.md):
  - Per card: product, card image, finish, angle (defaults −15°, 0°, +15°).
  - For the section: effect strength, card spacing, height, color scheme (default royal blue), headline, tagline, button.
- **Brand mockups:** the cards in `savor-homepage.png` and on the brand board are made up. They show the layout only and can't be used as artwork.
- **Not included in this feature:** card flip, zoom or close-up view (as your brief says), motion-sensor tilt, and auto-filling "newest cards." Those could come later.

## Extended Brief

Generated: 2026-12-24

### Chosen Approach

A new `jax-hero` section built from scratch with our own CSS and plain JavaScript. The reference repo (`simeydotme/pokemon-cards-css`, GPL-3.0) is only a visual guide. None of its code or textures are copied, because of the license and CLAUDE.md.

### Requirements

- **Layout** (as in `.claude/references/savor-homepage.png`):
  - Left: the headline, tagline and button, as real text (never part of an image).
  - Right: three overlapping card blocks.
- **Starting lineup:**
  - Left: Cubone, 37/68, at −15°.
  - Center: **Gengar, 050/088 (holo)**, at 0°, in front and largest.
  - Right: Pikachu, 049/195, at +15°.
  - The cards and angles can be changed in the theme editor.
- **Links:** each card links to its product page.
- **Card image:** the uploaded clean card-front image (63:88) if there is one, otherwise the product's main photo. The image is cropped to the card shape with rounded corners.
- **Finish** (decides the sheen):
  - **Auto (default):** reads the product's `custom.finish` metafield. "Normal", blank, missing or no product gives **Common**. Any other value (Holo, Reverse Holo, Rainbow Foil, Textured Foil, Other) gives **Holo**. Values are matched regardless of capital letters.
  - **Common** or **Holo:** chosen by hand per card, overriding the metafield.
- **The two sheens:**
  - **Common:** a soft gloss glare that follows the pointer.
  - **Holo:** a rainbow foil shimmer plus glare, made with CSS gradients and blend modes. At most one small noise texture, which we make ourselves.
- **Desktop (mouse):**
  - Only the card under the pointer reacts. It tilts toward the pointer, lifts slightly, comes to the front and shines.
  - The movement is smooth and springy, with a slight weighted delay.
  - When the pointer leaves, the card eases back to its resting angle and position.
- **Touch devices:** a one-time shine sweep across each card when the hero first scrolls into view. There's no touch tilting, and a tap opens the product.
- **Reduced motion:** cards stay completely still. No tilt, no sweep and no transitions.
- **Sold-out products:** the card stays, shows a small "Sold" badge, and still links to the product.
- **No visible card labels.** Screen readers hear the card name and price, for example "Gengar, $X.XX", plus "sold out" when it applies.

### Where It Lives

- **Homepage:** replaces Dawn's default `image-banner` at the top of `templates/index.json`.
- **New files:**
  - `sections/jax-hero.liquid`
  - `snippets/jax-holo-card.liquid`
  - `assets/jax-hero.css`
  - `assets/jax-hero.js`
- **Existing brand layer it builds on** (`assets/jax-brand.css`):
  - Color schemes: royal-blue scheme-3 by default; the button uses the scheme's yellow button colors.
  - Bangers for the headline, through `--font-display-family`.

### Data Sources

- **The product picker on each card gives:**
  - The title and price, for the accessible link name.
  - The product link.
  - Whether it's in stock, for the Sold badge.
  - The main photo, used if no card image is uploaded.
  - The `custom.finish` metafield.
- **Uploaded card image:** a block setting.
- **Text, angles, spacing, strength, height and color scheme:** section and block settings.

### User Interaction

- **Desktop with a mouse:**
  - Pointer moves over a card: the card tilts toward the pointer, the glare follows it, and the holo shimmer shifts with the angle. The card lifts slightly and comes to the front.
  - Pointer leaves: the card springs back gently.
  - Click: opens the product.
- **Touch:**
  - Scrolling the hero into view for the first time: each card gets one staggered shine sweep.
  - Tap: opens the product.
- **Keyboard:**
  - Tab moves to each card link and to the button.
  - A focused card shows a visible focus outline and a still sheen, with no tilt.
  - Enter opens the card's product.
- **Reduced motion:** a still version for every input type.

### Customizer Settings

- **Section:**
  - Headline (inline rich text)
  - Tagline
  - Button label and link
  - Color scheme
  - Effect strength (subtle, medium or strong)
  - Card spacing (how much the cards overlap)
  - Section height (small, medium or large)
- **Card block** (up to three):
  - Product (product picker)
  - Card image (image picker)
  - Finish (Auto, Common or Holo)
  - Angle (−30° to +30°, in 1° steps)
- **Not configurable:** the spring physics, the sheen colors and gradients, and the shine sweep timing. These are tuned in code so the feel stays polished and consistent.

### Decisions Made

- **Built from scratch, not copied from the GPL repo,** to avoid license conflicts with Dawn's license and CLAUDE.md.
- **Shine sweep on touch instead of touch-drag tilt,** so scrolling and tapping keep working. CLAUDE.md is updated to allow it (the old wording said "static fallback for touch").
- **Product picker plus a card image upload, falling back to the product photo,** because store photos are 4:5 on a backdrop and the sheen needs a card-shaped image.
- **Common and Holo only for the first version.** Every non-Normal `custom.finish` value maps to Holo, per the client's note.
- **Finish comes from the metafield with a manual override.** We don't force a Holo sheen onto a non-holo card as the default, because it could suggest the wrong finish to buyers.
- **Only the card under the pointer reacts,** and the movement is smooth and springy.
- **Sold-out cards stay, with a badge.**
- **No visible card labels,** but complete names for screen readers.
- **Gengar holo goes in the center** to show off the foil effect.
- **The headline, tagline and button follow the mockup:** "Small Shop. Big Collection.", "From my collection to yours.", "Shop Pokémon Cards".

### Edge Cases to Handle

- **Card with no product:**
  - With an image: show it, not linked.
  - Without an image either: show an empty card outline in the theme editor only, and nothing on the live site.
- **Product deleted, or `custom.finish` blank:** fall back to Common.
- **Fewer than three cards:** center whatever cards are set and keep the overlap looking balanced.
- **Card image not card-shaped:** crop it to 63:88 so it doesn't stretch.
- **Overlapping cards:** each card is only clickable on its own visible area, the hovered card comes to the front, and no card covers the button or text.
- **Keyboard and focus:** visible focus outlines, a logical Tab order, and nothing that works by hover only.
- **Theme editor:**
  - Each hero sets itself up and cleans up again when the section is loaded, reloaded or removed, and when a block is selected.
  - More than one hero on a page works without interference.
  - No leftover listeners or animation loops.
- **Performance:**
  - The center card image is the page's main image, so it loads first with high priority; the side cards load lazily.
  - Sizes are set from Shopify's CDN, and image dimensions are reserved so nothing jumps while loading.
  - No animation runs while the hero is idle. No outside scripts and no large textures.
- **Responsive:**
  - Desktop: text on the left, cards on the right.
  - Mobile: text first, cards below, smaller and still overlapping.
  - Checked at 320, 375, 768, 1024 and 1440 px.
- **Reduced motion:** every effect is turned off and the cards keep their resting angles.

### Out of Scope

- Card flip, zoom or close-up view.
- Tilting with the device's motion sensors, and touch-drag tilt.
- Reverse holo, rainbow, textured or full-art sparkle sheens. These could come in a later round, possibly mapped from `custom.finish`.
- Automatically showing the newest cards.
- Any code or texture from the reference repo.
- Foil effects anywhere outside this hero. In particular, never on product photos that show a card's condition (CLAUDE.md).

### Dependencies

- **Card images** in `reference/`: `cubone.jpg` (734×1024), `gengar-holo.jpg` (666×928) and `pikcachu.jpg` (736×1024). They'll be uploaded to Shopify Files with names following CLAUDE.md, for example `pikachu-silver-tempest-049-195-front.jpg`.
- **Products** for Cubone, Gengar and Pikachu must exist in Shopify.
- **Gengar's `custom.finish`** must be set to a non-Normal value, or Gengar won't show the Holo sheen on Auto.
- **The `custom.finish` product metafield** already exists. Its options are Normal, Holo, Reverse Holo, Rainbow Foil, Textured Foil and Other.
- **The brand layer** from the initial-design work: merged in PR #2.

### Notes

- The hero's card images are display images, not evidence of condition. Product pages keep showing the real front and back photos and flaws.
- Every published change to the live theme needs approval. "Jax – Initial Design" (#170207772889) is currently the live theme, so the build should be tested on an unpublished copy of the theme first.

### Needs Client Clarification

- **Image source and approval:** the three scans look like official digital card images rather than the shop's own scans. Please confirm they're approved for use in the hero, as CLAUDE.md requires approved card images.
- **Exact `custom.finish` values:** check how the values are actually stored, including their capitalization, on a real product during the build.
