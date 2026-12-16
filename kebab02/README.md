# NOCNY KĘS 02 — MOTION LAB

The same fictional kebab-and-fries bar, reimagined as a motion-heavy version. The side **UKŁADY + EFEKTY** menu controls all 12 layouts, palette/accent, visible sections, and each visual effect independently:

- ambient animated background
- animated multicolor headings
- animated buttons
- auto-moving horizontal photo gallery (manual scroll/arrows remain available when motion is off)
- floating stickers
- neon menu-card hover
- photo zoom/drift
- animated section entrances
- global animation switch

Preferences persist locally. The page honors the browser's reduced-motion preference.

## Menu, QR and order demo

The menu retains dish categories, details, QR codes, basket quantities, and pickup/delivery demo checkout. Each QR URL opens that specific dish in the menu. NOCNY KĘS, prices, ingredients, address, and contact are fictional sample data. Orders are only a local browser simulation: nothing is transmitted to a restaurant, and no payment is taken. Ingredient and allergen data are examples and must not be relied on for a real meal.

## Free stock photos

Food photos are downloaded from Pexels into `public/images/` and used as local site assets (no hotlinking):

- [Doner kebab with fries on a wooden table](https://pexels.com/photo/delicious-doner-kebab-with-fries-on-wooden-table-34106235) — `kebab-fries.jpg`
- [Grilled kebab with fries and vegetables](https://pexels.com/photo/grilled-kebab-with-fries-and-vegetables-on-plate-36869541) — `plate-kebab.jpg`
- [French fries served on paper](https://pexels.com/photo/close-up-of-french-fries-served-on-paper-19203139) — `fries.jpg`

## Run locally

```sh
npm ci
npm run dev
```

```sh
npm run build
npm run preview
```

The root Pages workflow publishes this version at `/05M/kebab02/` alongside the other site concepts.
