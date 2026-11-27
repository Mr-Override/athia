# Athia Website SEO

The public website is built from the Astro project in [`../website/`](../website/) and published from this `docs/` directory through GitHub Pages. Do not edit generated website files here as a substitute for changing their Astro source.

## SEO Configuration

Shared page metadata is defined in [`../website/src/components/Layout.astro`](../website/src/components/Layout.astro); each page supplies its title and description. The sitemap is generated during the Astro build by [`../website/sitemap.mjs`](../website/sitemap.mjs).

### Search Engine Optimization

The following SEO features are configured across all pages:

- **Meta descriptions** — Unique, descriptive meta descriptions per page
- **Canonical URLs** — Prevents duplicate content issues
- **Open Graph tags** — Rich link previews on Facebook, Discord, etc.
- **Twitter Card tags** — Rich link previews on Twitter/X
- **JSON-LD structured data** — Schema.org markup for search engines
- **Robots meta tags** — Index and follow directives
- **Theme color meta** — Browser UI color theming

### Files

- `sitemap.xml` — Generated page listing for search engine indexing
- [`../website/src/components/Layout.astro`](../website/src/components/Layout.astro) — Shared page metadata and structured data
- [`../website/sitemap.mjs`](../website/sitemap.mjs) — Build-time sitemap generation

### Updating Content

When adding or updating pages:

1. Add or update the page under [`../website/src/pages/`](../website/src/pages/) and provide an accurate title and description to the shared layout.
2. Keep page metadata and structured data in [`../website/src/components/Layout.astro`](../website/src/components/Layout.astro) accurate.
3. Run the website build to regenerate the published site and sitemap in `docs/`.
