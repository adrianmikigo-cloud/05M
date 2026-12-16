# Transport07 — RUDDER 07

A distinctly industrial editorial direction for a fictional European road-logistics brand. The UI is uppercase throughout, with a sticky top navigation that stays above the page and a right-side control drawer for 12 layout directions, three themes, accent colors, section toggles, and motion. Preferences persist in local storage.

All company, contact, route, timing, and tracking details are fictional sample content. The tracking IDs `GH-0701` and `GH-0702` only demonstrate sample states; there is no fleet connection. The quote form opens a draft email to an intentionally non-deliverable `.example` address and does not submit data to a server.

## Run locally

```sh
npm ci
npm run dev
```

Create a production build and preview it:

```sh
npm run build
npm run preview
```

## GitHub Pages workflow reference

For this iteration, I reviewed the publish-directory example in the well-rated [`peaceiris/actions-gh-pages`](https://github.com/peaceiris/actions-gh-pages) project (5,377 stars when checked). Its `publish_dir` pattern is useful for deploying a standalone static site. This repository combines many independently built projects into one Pages artifact, so `transport07` follows the existing multi-site pattern instead of switching the repository to a separate publishing branch/action. Its `dist` output is copied into `_site/transport07/` by the root workflow.
