import { createContext, useContext, useEffect } from 'react';
import { COMPANY } from '../data/company.js';

/**
 * Balises <head> par page.
 * Pré-rendu : les données sont collectées via MetaContext puis injectées dans le HTML statique.
 * Navigateur : le <head> est mis à jour à chaque navigation.
 */
export const MetaContext = createContext(null);

export function composeMeta({ title, description, path, type = 'website', noindex = false, schema = [] }) {
  // Le suffixe de marque n'est ajouté que s'il ne fait pas dépasser ~65 caractères (titre tronqué par Google au-delà).
  const suffixed = `${title} – ${COMPANY.name}`;
  const full = path === '/' || suffixed.length > 65 ? title : suffixed;
  const url = COMPANY.url + path;
  const image = `${COMPANY.url}/hybrvolt-share.png`;
  return {
    title: full,
    tags: [
      ['name', 'description', description],
      ['name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'],
      ['property', 'og:site_name', COMPANY.name],
      ['property', 'og:locale', 'fr_FR'],
      ['property', 'og:type', type],
      ['property', 'og:title', full],
      ['property', 'og:description', description],
      ['property', 'og:url', url],
      ['property', 'og:image', image],
      ['name', 'twitter:card', 'summary_large_image'],
    ],
    canonical: url,
    schema: [].concat(schema).filter(Boolean),
    noindex,
  };
}

const attr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function metaToHtml(m) {
  return [
    `<title>${attr(m.title)}</title>`,
    ...m.tags.map(([k, n, c]) => `<meta ${k}="${n}" content="${attr(c)}" data-hv>`),
    `<link rel="canonical" href="${attr(m.canonical)}" data-hv>`,
    ...m.schema.map((s) => `<script type="application/ld+json" data-hv>${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`),
  ].join('\n    ');
}

function apply(m) {
  document.title = m.title;
  document.head.querySelectorAll('[data-hv]').forEach((n) => n.remove());
  const add = (el) => { el.setAttribute('data-hv', ''); document.head.appendChild(el); };
  m.tags.forEach(([k, n, c]) => { const el = document.createElement('meta'); el.setAttribute(k, n); el.setAttribute('content', c); add(el); });
  const link = document.createElement('link'); link.rel = 'canonical'; link.href = m.canonical; add(link);
  m.schema.forEach((s) => { const el = document.createElement('script'); el.type = 'application/ld+json'; el.textContent = JSON.stringify(s); add(el); });
}

export default function Meta(props) {
  const sink = useContext(MetaContext);
  const m = composeMeta(props);
  if (sink) sink.meta = m;
  const key = JSON.stringify(m);
  useEffect(() => apply(m), [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}
