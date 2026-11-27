import { MAKERS, BATTERIES } from './data/fleet.js';
import { GUIDES } from './data/guides.js';

/** Toutes les URL publiques : source du pré-rendu et du sitemap.xml. */
export function allRoutes() {
  return [
    ['/', 1.0],
    ['/batteries-hybrides/', 0.9],
    ...MAKERS.map((m) => [`/batteries-hybrides/${m.slug}/`, 0.9]),
    ...BATTERIES.map((b) => [b.url, 0.8]),
    ['/trouver-ma-batterie/', 0.8],
    ['/reparation-batterie-hybride/', 0.9],
    ['/remplacement-batterie-hybride/', 0.9],
    ['/diagnostic-batterie-hybride/', 0.7],
    ['/devis/', 0.7],
    ['/guides/', 0.6],
    ...GUIDES.map((g) => [`/guides/${g.slug}/`, 0.6, g.date]),
    ['/faq/', 0.6],
    ['/a-propos/', 0.5],
    ['/contact/', 0.5],
    ['/mentions-legales/', 0.2],
    ['/confidentialite/', 0.2],
    ['/cgv/', 0.2],
  ].map(([path, priority, lastmod]) => ({ path, priority, lastmod }));
}
