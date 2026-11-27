# Athia Website

This directory contains the Astro source for the Athia project website. The generated static site is published through GitHub Pages from the repository's `docs/` directory.

## Requirements

- Node.js `>=22.23.4`
- npm

## Development

Run these commands from this directory:

```sh
npm ci
npm run dev
```

Astro serves the local development site at <http://localhost:4321> by default. To create and preview a production build, run:

```sh
npm run build
npm run preview
```

## Project Structure

- `src/pages/` — Website pages and routes
- `src/components/` — Shared Astro and React components
- `src/styles/` — Global styles
- `public/` — Static assets copied into the build

## Build Output

The production build is written to `../docs/`, which is also where the project's authored documentation lives and where GitHub Pages serves the website from. The Astro output configuration preserves existing files in `docs/`. Do not modify `astro.config.mjs`; an incorrect output setting could erase the documentation directory.

For the authored project documentation, see [`../docs/documentation/`](../docs/documentation/).
