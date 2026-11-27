// Custom sitemap generator — no external dependencies.
import { writeFileSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, relative } from 'node:path';

const SITE_URL = 'https://mr-override.github.io/athia';

export function sitemap() {
  return {
    name: 'custom-sitemap',
    hooks: {
      'astro:build:done'({ dir, pages, logger }) {
        const dist = fileURLToPath(dir);
        const now = new Date().toISOString().split('.')[0] + 'Z';

        const urls = pages
          .map(({ pathname }) => {
            const isHome = pathname === '/' || pathname === '';
            const path = isHome ? '' : pathname.replace(/\/$/, '');
            const loc = path ? `${SITE_URL}/${path}` : SITE_URL;
            const priority = isHome ? '1.0' : '0.8';
            return `    <url>
      <loc>${loc}</loc>
      <lastmod>${now}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>${priority}</priority>
    </url>`;
          })
          .join('\n');

        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

        writeFileSync(`${dist}/sitemap.xml`, xml, 'utf-8');
        logger.info(`Generated sitemap.xml with ${pages.length} pages`);

        // Convert all absolute paths to relative paths in built HTML files
        const htmlFiles = findHtmlFiles(dist);
        for (const htmlFile of htmlFiles) {
          const relPath = relative(dist, htmlFile);
          const parts = relPath.split('/').filter(Boolean);
          // Root index.html has depth 0 (parts = ['index.html'])
          // Sub-pages have depth = number of directory parts (e.g. ['about', 'index.html'] → depth 1)
          const depth = parts.length > 0 ? parts.length - 1 : 0;
          const prefix = depth === 0 ? './' : '../'.repeat(depth);

          let content = readFileSync(htmlFile, 'utf-8');

          // Convert absolute paths to relative for assets and internal links
          // Skip external URLs (https://, http://) and already-relative paths (./, ../)
          content = content.replace(
            /href="\/([^"]*?)"/g,
            (match, asset) => {
              // Skip sitemap.xml — it's already handled with proper relative path
              if (asset === 'sitemap.xml') return match;
              return `href="${prefix}${asset}"`;
            }
          );

          // Handle bare href="/" (home link) — convert to relative
          content = content.replace(
            /href="\/"/g,
            `href="${prefix}"`
          );

          content = content.replace(
            /src="\/([^"]*?)"/g,
            `src="${prefix}$1"`
          );

          // Convert Astro hydration island component-url attributes
          content = content.replace(
            /component-url="\/([^"]*?)"/g,
            `component-url="${prefix}$1"`
          );

          // Convert Astro hydration module url attributes (importmap)
          content = content.replace(
            /url="\/([^"]*?)"/g,
            `url="${prefix}$1"`
          );

          writeFileSync(htmlFile, content, 'utf-8');
        }
        logger.info(`Converted absolute paths to relative in ${htmlFiles.length} HTML files`);
      },
    },
  };
}

function findHtmlFiles(dir) {
  const results = [];
  const entries = readdirSync(dir);
  for (const entry of entries) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      results.push(...findHtmlFiles(fullPath));
    } else if (entry.endsWith('.html')) {
      results.push(fullPath);
    }
  }
  return results;
}
