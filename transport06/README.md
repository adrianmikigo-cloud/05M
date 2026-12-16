# Transport06 — Pivot Cargo

A colorful, urban-logistics concept for a fictional transport company. The right-hand side menu has 12 layout alternatives, three palettes, four accent colors, optional page sections, and a motion switch. Configuration is saved in local storage.

Company name, contacts, routes and tracking statuses are sample content. `.example` email addresses are intentionally non-deliverable; the tracking demo is not connected to a fleet. The quote form opens an email draft and does not send data to a backend.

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

## GitHub Pages deployment

The root Pages workflow uses the GitHub-owned starter workflow [actions/starter-workflows · Pages static](https://github.com/actions/starter-workflows/blob/main/pages/static.yml) as a reference for Pages setup, artifact upload/deploy, and queued (non-canceling) releases. It retains the repository's existing deployment configuration so the active feature branch remains eligible to publish. `transport06` is built into the existing multi-site `_site` artifact.
