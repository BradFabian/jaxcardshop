# Featured Products Section

## Brief

---

## Scoping Questions

[Do not write this manually. This section gets filled in by AI via the `/scope-feature` skill.
AI will write questions here for you to answer by checking boxes and adding notes.]

### Decisions Already Made (2027-01-01)

Chosen approach: Dawn's native "Featured collection" section, no custom section for now. The owner set these in the theme editor and is happy with them.

Changes to `featured_collection` in `templates/index.json`:

| Setting | Previous value | Chosen value |
|---|---|---|
| `products_to_show` | 8 | 4 |
| `show_view_all` | true | false |
| `show_rating` | false | true |
| `swipe_on_mobile` | false | true |

All other settings stay as they are.

- Applied on `feature/featured-products` and matching the unpublished "Jax – Meet Jax Dev" theme (#170911957209).
- QA: passed, tested by the owner on that theme (2027-01-01).
- Ratings: Dawn shows stars only for products with real review data, so nothing appears until there are reviews.
- Reviews app: the owner chose Judge.me (2027-01-01; not installed yet). It documents Shopify's standard `reviews.rating` and `reviews.rating_count` metafields, the same ones Dawn's product cards and product page read, so no custom code is expected for card stars. Confirm with a real review after install.
- When installing: add widgets to an unpublished theme first, then check for double stars (Dawn's plus the app's), duplicate Product structured data, and page speed.

## Extended Brief

[Do not write this manually. This section gets filled in by AI via the `/scope-feature` skill, after you've answered the scoping questions above.]
