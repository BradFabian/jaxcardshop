# Jax Card Shop — Project Instructions

## Mission
Build and maintain jaxcardshop.com, an independent trading-card shop founded by a young collector with his father's supervision. Sell authentic cards, initially Pokémon, and enable parent-managed trade offers. Keep operating costs low and make the business a practical learning experience. Shopify is the commerce system of record; eBay is an additional sales channel.

## Working rules
- Inspect the existing repository, theme version, templates, assets, metafield definitions and git status before changing anything. Do not assume a clean repository.
- The latest known theme decision is Dawn (after experimenting with Savor and Ride). Verify the installed theme before implementation; preserve existing work and never switch themes without approval.
- Prefer native Shopify sections, blocks, Liquid, CSS and vanilla JavaScript. No new paid apps, frameworks or dependencies without approval.
- Work in small, reversible changes. Never publish a theme, change live inventory, payments, prices, shipping policies or marketplace listings without explicit approval.
- Never commit credentials, customer data or private family information. Use an unpublished development theme and Shopify CLI where available.
- Treat existing approved brand assets as canonical. Inspect them before creating replacements. Report missing assets rather than inventing them.

## Brand identity
- Name: Jax Card Shop; domain: https://jaxcardshop.com (verify canonical host).
- Tagline: From My Collection to Yours.
- Hero headline: Small Shop. Big Collection.
- Royal blue #2454D3; golden yellow #FFCF33; off-white #FAF7EF; charcoal #333333.
- Bangers for expressive display headings; Montserrat for body, navigation and UI. Verify font availability and licensing; use suitable fallbacks.
- Original circular raven badge, horizontal wordmark, standalone mascot and favicon. Preserve Jax's original drawing as part of the brand story.
- Modern specialty retailer with restrained comic-book accents, consistent spacing, generous whitespace and product-first photography. Yellow primary buttons with charcoal text. Avoid excessive decorative graphics.
- Use Jax's approved portrait with natural proportions, balanced headroom and a neutral background. Do not publish identifying details beyond approved first name and story; all communications are adult-managed.

## Storefront requirements
### Homepage
1. Announcement bar (no unapproved shipping promises).
2. Header: horizontal logo, Shop All, Pokémon, Rare & Holo, Card Bundles, Under $5, Trade With Us, About; native search and cart.
3. Hero: accessible HTML headline, tagline and primary Shop Cards CTA; three interactive cards on royal-blue background.
4. Collection list: Pokémon, Rare & Holo, Card Bundles, Under $5; use original icons.
5. Featured collection: four columns desktop, two mobile; consistent product imagery and native quick add where appropriate.
6. Trade promotion: Collect. Trade. Grow. Link to trade information.
7. Meet Jax: balanced image-with-text, approximately equal columns on desktop, stacked on mobile; approved portrait and founder story.
8. Newsletter and charcoal footer with shop, trade, about and policy links.

### Interactive hero
Reference: https://github.com/simeydotme/pokemon-cards-css . Recreate the visual effect independently using standard CSS and vanilla JS; do not copy GPL code or third-party textures without reviewing licenses and obtaining approval. Use actual approved card images, not fabricated inventory images.
- Three cards: left (-15 degrees), center foreground, right (+15 degrees); launch lineup Cubone left, Gengar holo center, Pikachu right (see .claude/feature/pokemon_interactive_section/feature.md). Configurable products, images, finish (Auto from custom.finish / Common / Holo), rotations, spacing, effect intensity, height and color scheme.
- Suggested files: sections/jax-hero.liquid, assets/jax-hero.css, assets/jax-hero.js, snippets/jax-holo-card.liquid. Adapt to existing conventions.
- Pointer-driven tilt and foil gradients, scoped per section instance; reset on pointer leave. No continuous animation loop when idle. Handle theme editor section reloads and cleanup.
- Touch: no tilt; a one-time shine sweep when the hero enters the viewport, tap opens the product. Reduced motion: fully static (no tilt, sweep or transitions). No device motion permission. Keep CTA accessible and ensure overlapping cards do not obstruct links.
- Reserve image dimensions, use Shopify CDN responsive images, prioritize actual LCP asset, avoid loading large textures or external JS. Never bake heading or CTA into artwork.

### Product detail page
Native gallery with actual front/back photos and detail images of flaws; title, card number, price, condition, stock, quantity, buy buttons, card specifications, condition guide and related cards. Show Make a Trade Offer below buy buttons only for eligible products. Never apply foil effects to condition evidence. No fake scarcity, ratings or claims.

### Collection and search
Native collection grid, sorting, pagination and Search & Discovery filters. Consistent portrait images, clear price and condition, accessible quick add. Avoid custom wishlist or grid/list features unless approved. Support empty and sold-out states.

## Catalog and data model
Shopify native fields first: title, description, SKU, product type, vendor, price, inventory, images, weight and status. Use unique SKU per sellable card/condition; group identical cards only when condition and fulfillment are equivalent. Track inventory and disable continue selling when out of stock.

Inspect existing metafields/metaobjects before creating or changing definitions. Proposed logical fields below are not authorization to replace existing keys or types:

| Field | Suggested type / usage |
|---|---|
| custom.pokemon_name | text; character filter |
| custom.card_set | text or metaobject reference; filter |
| custom.card_number | text; preserve leading zeros and slash |
| custom.rarity | text or metaobject reference; filter |
| custom.condition | text or metaobject reference; filter |
| custom.finish | text or metaobject reference; filter |
| custom.energy_type | text or metaobject reference; filter |
| custom.language | text; filter |
| custom.release_year | integer; filter |
| custom.trade_enabled | boolean |
| custom.trade_value | decimal or money, consistent with existing definition |
| custom.trade_preferences | multiline text |

Use reusable metaobjects for controlled vocabularies when appropriate; product metafields may reference them. Confirm current definitions and CSV compatibility using a test export/import before bulk loading. Do not infer card identity, rarity, condition or market value from an image alone. Use a verified set/card number and actual condition. Support non-Pokémon cards in the future.

## Photography and pricing
Use fixed lighting, clear acrylic stand and matte cream or oak backdrop. Target consistent 4:5 images (e.g. 1600 x 2000), actual front/back and flaws; optional angled foil photo. Filename: character-set-cardnumber-condition-view.jpg (sanitize slashes). Use TCGplayer and comparable eBay sold listings for research; never invent values. Track acquisition costs, fees, packaging and shipping separately. No blanket markup or free-shipping threshold without approval.

## Trade workflow
Manual approval first; Shopify does not provide a native barter checkout. Collect product/variant ID, offered card identity, condition, estimated value, contact email, notes and optional front/back images through a secure approved form. Require adult submitter or guardian submission. Validate server-side, rate limit, restrict uploads by size/type and keep photos private. Never expose customer contact information or allow direct contact with Jax. Do not promise acceptance. Adult reviews, accepts/declines/counters, reserves inventory across channels, verifies received cards before dispatch, and records the transaction. Define shipping, disputes, privacy, retention and trade terms before launch. No automatic zero-dollar orders or inventory deductions on submission.

## Marketplace Connect / eBay
Shopify is the source of truth for catalog and inventory. Use official Marketplace Connect; verify installed app capabilities and current fees. Map Shopify title, SKU, images, price, quantity and relevant metafields to eBay category/item specifics (character, set, card number, rarity, finish, condition, language, year, manufacturer, graded status). Verify required values against the actual category. Start with fixed-price test listings; test order import, cancellations, refunds, fulfillment/tracking and inventory sync in both directions. Quantity-one inventory has oversell risk; monitor sync latency and reserve accepted trades across channels. Channel price adjustments require approval. eBay payouts are separate from Shopify Payments. Do not list or transact outside approved adult-managed accounts.

## SEO, AEO, accessibility and performance
- Unique descriptive titles, meta descriptions, canonical URLs, logical headings, internal links, descriptive image alt text, crawlable HTML and accurate Product/Offer structured data. Avoid duplicate schema from apps and theme. Verify sitemap, robots and indexing; do not index private trade submissions.
- Clear card identity, condition, availability and policies; no invented reviews or claims. Use native structured data where correct.
- Target WCAG 2.2 AA: keyboard navigation, visible focus, sufficient contrast, labeled controls, accessible errors, reduced motion, no hover-only functionality. Test mobile and desktop.
- Core Web Vitals targets at 75th percentile: LCP <=2.5s, INP <=200ms, CLS <=0.1. Distinguish lab measurements from field data. Baseline before changes; minimize scripts, image payload and layout shift.

## Testing and delivery
Run available Shopify Theme Check and repository lint/test commands. Verify responsive layouts at 320, 375, 768, 1024 and 1440px; keyboard and reduced motion; theme editor settings and reload; product gallery, variant/stock states, filters, cart and checkout links; trade form validation; structured data and canonical URLs. Test marketplace workflows only in approved test conditions. Record actual results, untested areas and blockers; never claim tests ran if they did not.

## Implementation order
1. Audit existing theme, brand assets, catalog definitions and test product; report gaps and propose a minimal plan.
2. Establish color schemes, typography, header/footer and native homepage sections.
3. Implement interactive hero and test performance/accessibility.
4. Refine PDP, collection filters and catalog import workflow.
5. Implement secure trade request MVP after approval of policy and storage decisions.
6. Validate Marketplace Connect mapping and pilot listings before scaling.
7. Complete SEO, accessibility, performance and launch checklist.

For each task, report files changed, decisions, tests, risks and any manual Shopify admin steps. Keep documentation current. Ask only for decisions that block safe progress. Do not deploy or publish without approval.
