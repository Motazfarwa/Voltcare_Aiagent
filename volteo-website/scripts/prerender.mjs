/**
 * Pré-rendu statique (SSG) : génère un fichier HTML complet par URL,
 * lisible par Google sans exécuter JavaScript, puis sitemap.xml et robots.txt.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const serverEntry = path.join(root, 'dist-server', 'entry-server.js');

const { render, getStaticRoutes, SITE } = await import(pathToFileURL(serverEntry).href);
let template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8');

// Préchargement de la police latine (évite le saut de texte au chargement, améliore le LCP).
const latinFont = fs.readdirSync(path.join(dist, 'assets')).find((f) => /^manrope-latin-wght.*\.woff2$/.test(f));
if (latinFont) {
  template = template.replace(
    '<!--head-->',
    `<link rel="preload" href="/assets/${latinFont}" as="font" type="font/woff2" crossorigin>\n    <!--head-->`,
  );
}

const fill = (url) => {
  const { html, head, noindex } = render(url);
  return { page: template.replace('<!--head-->', head).replace('<!--app-->', html), noindex };
};

const routes = getStaticRoutes();
const indexable = [];

for (const route of routes) {
  const { page, noindex } = fill(route.path);
  const dir = path.join(dist, route.path);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page);
  if (!noindex) indexable.push(route);
}

// Page 404 (servie par l'hébergeur pour toute URL inconnue).
fs.writeFileSync(path.join(dist, '404.html'), fill('/page-introuvable-404/').page);

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable
  .map(
    (r) => `  <url>
    <loc>${SITE.url}${r.path}</loc>
    <lastmod>${r.lastmod || today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority.toFixed(1)}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);

fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *
Allow: /
Disallow: /devis/?*

Sitemap: ${SITE.url}/sitemap.xml
`,
);

console.log(`Pré-rendu : ${routes.length} pages + 404, ${indexable.length} URL dans le sitemap (${SITE.url}).`);
