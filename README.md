# PortFolio

Prasad Suryavanshi's portfolio: a Vite + React + TypeScript single-page app
that presents a security-led hybrid profile and deploys to GitHub Pages.

## Requirements

- Node.js 22 or newer
- npm

## Install

```sh
npm install
```

## Run locally

```sh
npm run dev
```

Vite serves the app at the printed local URL. Routes are hash-based, so the
landing page is `/#/`.

## Contact form

Copy `.env.example` to `.env.local` and set `VITE_FORMSPREE_ENDPOINT` to your
Formspree form URL. Until it is set, the form shows a configuration message
instead of pretending to send.

## Test

```sh
npm test -- --run
```

Runs the Vitest suite once in a jsdom environment.

## Build

```sh
npm run build
```

Type-checks the project and writes the production bundle to `dist/`.

Preview the production build locally:

```sh
npm run preview
```

## Deploy

Deployment is automated by `.github/workflows/deploy.yml`. Every push to
`main` installs dependencies with `npm ci`, runs the tests, builds the site,
and publishes `dist/` to the `gh-pages` branch with
`peaceiris/actions-gh-pages@v4`.

The live site is served from:

<https://prasad3suryavanshi.github.io/PortFolio/>

Live deployment remains pending until a commit is pushed to `main`. The
repository's GitHub Pages source must be set to the `gh-pages` branch.

## Project structure

- `src/App.tsx` — router-free route table, wrapped by `HashRouter` in `main.tsx`
- `src/pages/` — page views
- `src/index.css` — Tailwind CSS entry point
- `vite.config.ts` — Vite, Tailwind, and Vitest configuration

The Vite `base` path is `/PortFolio/`, matching the GitHub Pages project URL.
