import { createContext, useContext, useEffect } from 'react';
import { SITE } from '../data/site.js';

/**
 * Gestion des balises <head>.
 * - Au pré-rendu (serveur) : <Seo> écrit ses données dans le collecteur du contexte,
 *   puis scripts/prerender.mjs les injecte dans le HTML statique.
 * - Dans le navigateur : <Seo> met à jour le <head> à chaque navigation.
 */
export const SeoContext = createContext(null);

const DEFAULT_IMAGE = '/og-volteo.png';

export function buildHead({ title, description, path = '/', image, type = 'website', noindex = false, jsonLd = [] }) {
  const fullTitle = path === '/' ? title : `${title} | ${SITE.name}`;
  const url = `${SITE.url}${path}`;
  const img = `${SITE.url}${image || DEFAULT_IMAGE}`;
  return {
    title: fullTitle,
    meta: [
      { name: 'description', content: description },
      { name: 'robots', content: noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large' },
      { property: 'og:type', content: type },
      { property: 'og:site_name', content: SITE.name },
      { property: 'og:locale', content: SITE.locale },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: img },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: fullTitle },
      { name: 'twitter:description', content: description },
    ],
    canonical: url,
    jsonLd: Array.isArray(jsonLd) ? jsonLd.filter(Boolean) : [jsonLd],
    noindex,
  };
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Sérialisation HTML (utilisée au pré-rendu). */
export function headToHtml(head) {
  const metas = head.meta
    .map((m) => (m.name ? `<meta name="${m.name}" content="${esc(m.content)}" data-seo>` : `<meta property="${m.property}" content="${esc(m.content)}" data-seo>`))
    .join('\n    ');
  const ld = head.jsonLd
    .map((d) => `<script type="application/ld+json" data-seo>${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`)
    .join('\n    ');
  return `<title>${esc(head.title)}</title>\n    ${metas}\n    <link rel="canonical" href="${esc(head.canonical)}" data-seo>\n    ${ld}`;
}

function applyHead(head) {
  document.title = head.title;
  document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());
  const frag = document.createDocumentFragment();
  head.meta.forEach((m) => {
    const el = document.createElement('meta');
    if (m.name) el.setAttribute('name', m.name);
    else el.setAttribute('property', m.property);
    el.setAttribute('content', m.content);
    el.setAttribute('data-seo', '');
    frag.appendChild(el);
  });
  const link = document.createElement('link');
  link.rel = 'canonical';
  link.href = head.canonical;
  link.setAttribute('data-seo', '');
  frag.appendChild(link);
  head.jsonLd.forEach((d) => {
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify(d);
    s.setAttribute('data-seo', '');
    frag.appendChild(s);
  });
  document.head.appendChild(frag);
}

export default function Seo(props) {
  const collector = useContext(SeoContext);
  const head = buildHead(props);
  if (collector) collector.head = head;
  const key = JSON.stringify(head);
  useEffect(() => {
    applyHead(head);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return null;
}
