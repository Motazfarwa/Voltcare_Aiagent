/**
 * Pré-rendu statique : un fichier HTML complet par URL (lisible par Google sans JavaScript),
 * puis 404.html, sitemap.xml et robots.txt.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { render, allRoutes, COMPANY } = await import(pathToFileURL(path.join(root, 'dist-server', 'entry-server.js')).href);

let template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8');
// Préchargement des polices principales (titres + texte) pour un affichage rapide et stable.
const fonts = fs.readdirSync(path.join(dist, 'assets')).filter((f) => /^(archivo-latin-wdth|ibm-plex-sans-latin-400-normal)[^/]*\.woff2$/.test(f));
template = template.replace(
  '<!--head-->',
  fonts.map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`).join('\n    ') + '\n    <!--head-->',
);

// data-route : URL pour laquelle le HTML a été généré. Le navigateur n'hydrate que si elle
// correspond à l'URL courante (sinon, par ex. réécriture SPA vers index.html, il fait un rendu neuf).
const page = (url, route = url) => {
  const { html, head, noindex } = render(url);
  const out = template
    .replace('<!--head-->', head)
    .replace('<div id="root"><!--app--></div>', `<div id="root" data-route="${route}">${html}</div>`);
  return { out, noindex };
};

const indexed = [];
for (const r of allRoutes()) {
  const { out, noindex } = page(r.path);
  const dir = path.join(dist, r.path);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), out);
  if (!noindex) indexed.push(r);
}
fs.writeFileSync(path.join(dist, '404.html'), page('/__introuvable__/', '*').out);

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexed
    .map((r) => `  <url><loc>${COMPANY.url}${r.path}</loc><lastmod>${r.lastmod || today}</lastmod><priority>${r.priority.toFixed(1)}</priority></url>`)
    .join('\n')}\n</urlset>\n`,
);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${COMPANY.url}/sitemap.xml\n`);

console.log(`HYBRVOLT : ${indexed.length} pages pré-rendues + 404, sitemap → ${COMPANY.url}`);
