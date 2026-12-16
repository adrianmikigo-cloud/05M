# NOCNY KĘS — kebab & frytki

Polish-language concept for a late-night kebab and fries bar. The menu has category filters, dish details, portion/spice information, an interactive basket, pickup/delivery selection, and a demo checkout. Every dish includes a QR option: scan the generated code to open that exact dish on the menu page. QR links use `?danie=<dish-id>#menu`, and the page opens the selected dish on arrival.

The site's text is displayed in uppercase. The sticky top bar stays above the page, and the side playground offers 12 layout choices, palette/accent controls, section visibility, and motion settings.

## Demo boundaries

NOCNY KĘS, its address, phone, email, menu, ingredients, and prices are fictional sample content. Orders remain in the browser demo: no restaurant receives them, no payment is taken, and customer details are not sent to a server. Allergen and ingredient data are examples only; a real restaurant would need to confirm them.

## Free stock photo credits

The downloaded food photos are from Pexels and are included locally in `public/images/`:

- [Doner kebab with fries on a wooden table](https://pexels.com/photo/delicious-doner-kebab-with-fries-on-wooden-table-34106235) — `kebab-fries.jpg`
- [Grilled kebab with fries and vegetables](https://pexels.com/photo/grilled-kebab-with-fries-and-vegetables-on-plate-36869541) — `plate-kebab.jpg`
- [French fries served on paper](https://pexels.com/photo/close-up-of-french-fries-served-on-paper-19203139) — `fries.jpg`

## Run locally

```sh
npm ci
npm run dev
```

Build and preview:

```sh
npm run build
npm run preview
```

## Workflow examples

The new focused check follows the path-filter pattern used by [`withastro/astro`'s examples-deploy workflow](https://github.com/withastro/astro/blob/main/.github/workflows/examples-deploy.yml) (64k+ stars when checked): it runs when the relevant project folder changes and also supports manual dispatch. Here, the scoped job only installs and builds `kebab01`; the existing root Pages workflow still includes the finished site in the combined `_site` artifact and deploy.
