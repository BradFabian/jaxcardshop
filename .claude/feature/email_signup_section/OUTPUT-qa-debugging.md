# QA: Footer Email Signup

Feature spec: `.claude/feature/email_signup_section/feature.md`

## Current Round (Round 1)

Status: **Passed** — tested by the owner, completed 2027-01-01. Every item passed; no fixes needed, so no Round 2. Dev theme re-checked against the repo afterwards: identical. Follow-up seen in the owner's screenshot: the Shop, Trade and About footer menus show headings but no links yet (menus are set up in Shopify admin).

Checked by Claude in a local render of the real form markup and theme CSS (fallback body font, sample menu links, simulated messages; not the real storefront): yellow button visible, form readable and no horizontal overflow at 320, 375, 768, 1024 and 1440px; error and success messages visible; focus ring on the field and button. Theme check: 0 errors, 5 stock warnings.

### Real signup (needs the storefront and admin)

- [x] Submit a real email address you own: "Thanks for subscribing" appears
- [x] In admin, Customers: that address is listed as subscribed to email, with the `newsletter` tag
- [x] Submit the same address again: the result is sensible, with no broken page
- [x] Submit an empty field, then `test`: the browser asks for a valid email

### Look

- [x] Desktop (1440 and 1024px): matches the reference screenshots
- [x] Link names stay on one line at 1024px
- [x] Yellow button with a dark arrow is visible without hovering or clicking
- [x] Social icons and second divider appear once the URLs are set; no empty gap before that
- [x] 768px: signup above the three link columns
- [x] Real phone: everything stacked, field does not zoom the page, button is easy to tap
- [x] Footer looks the same on the homepage, a product, a collection and the About page

### Accessibility

- [x] Tab goes field, then button, each with a visible focus ring; Enter submits
- [x] VoiceOver reads "Email" for the field and "Subscribe" for the button, and the success message after submitting

## Previous Rounds

None yet.
