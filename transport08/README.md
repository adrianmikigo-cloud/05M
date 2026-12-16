# Transport08 — DAYSHIFT 08

A bright, neighborhood-scale logistics concept with a butter-yellow canvas, cobalt identity, and small coral accents. The page renders in uppercase, keeps its top navigation sticky above the content, and includes a side menu for 12 layout directions, color themes, accent colors, section visibility, and motion. Choices are stored locally in the browser.

DAYSHIFT 08 is fictional. Company details, contact information, service zones, delivery windows, and tracking statuses are sample content only. Tracking codes `DS0801` and `DS0802` do not connect to a real fleet. The quote form only opens an email draft addressed to an intentionally non-deliverable `.example` address; it does not send form data to a server.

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

## GitHub Actions example reviewed

This iteration reviews the `checkout → build → deploy folder` example from [`JamesIves/github-pages-deploy-action`](https://github.com/JamesIves/github-pages-deploy-action) (4,608 stars when checked). The action's sample publishes a single built folder to a branch and requires Pages to be configured to publish from that branch. This repository instead combines multiple sites into one GitHub Pages artifact, so Transport08 follows the existing `npm ci` / `npm run build` / `_site/transport08` / `actions/deploy-pages` setup; the deployment mechanism is intentionally unchanged.
