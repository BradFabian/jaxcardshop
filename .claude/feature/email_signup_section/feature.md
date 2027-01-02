# Email Signup Section

## Brief

We want a email signup that is intergrated into the footer. This way it will be available on any page the user lands on.
Reference image is in the refeeence folder.

---

## Scoping Questions

Generated: 2027-01-01
Chosen approach: keep the signup in the footer (no new section, no app), then match the footer to the reference screenshots exactly.

## Extended Brief

Generated: 2027-01-01

### Requirements

- Desktop: badge with the signup beside it, divider, Shop / Trade / About links, divider, social icons; then a thin line, copyright on the left and the tagline with swoosh on the right.
- Copy: "Join Our Newsletter", "Be the first to know about new cards, restocks and special drops!", "Your email address", "All rights reserved."
- Tablet: signup on its own row above the links. Mobile: everything stacked and left-aligned.

### How It Is Built

- `sections/footer.liquid`: Dawn's footer, rearranged. New settings: email field label and copyright note.
- `snippets/jax-footer-newsletter.liquid`: the signup form (Dawn's native customer form).
- `assets/jax-footer.css`: all footer styling, loaded after Dawn's footer CSS. Footer rules moved here from `jax-brand.css`.
- `sections/footer-group.json`: copy and settings.

### Bugs Found and Fixed

- The submit button was invisible until focused (charcoal arrow on charcoal).
- The form sat under the link columns on desktop.
- Cause of both: Dawn's footer CSS loaded after `jax-brand.css` and overrode it.

### Decisions and Differences From the Screenshot

- Hidden to match the screenshot: payment icons, country and language selectors, Follow on Shop, "Powered by Shopify". All but "Powered by Shopify" can be turned back on in the footer settings.
- Policy links stay on beside the copyright if the store has policies, so they are not lost. Turn off "Show policy links" once they are in the About menu.
- The year is automatic (2027, not 2026).
- Links are spaced slightly wider than the screenshot so they are easier to tap (WCAG 2.2 target size).
- Background stays brand charcoal #333333.

### Needs the Owner (Shopify admin)

- Social URLs (Theme settings > Social media). Planned: Instagram, TikTok, YouTube and Facebook, all run by Jax's dad, but not at launch. The owner wants `#` placeholders kept so all four icons show until the accounts exist; replace each with the real address later. The footer is designed for zero to four icons (two per row on desktop); with none, the second divider is hidden and the link columns spread out.
- Menus footer-trade and footer-about need the links in the screenshot, and pages for "How Trading Works" and "Trade FAQs".
