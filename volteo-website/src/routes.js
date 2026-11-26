import { BRANDS } from './data/brands.js';
import { PRODUCTS } from './data/products.js';
import { ARTICLES } from './data/articles.js';

/**
 * Liste de toutes les URL publiques : utilisée pour le pré-rendu et le sitemap.xml.
 * `priority` / `changefreq` alimentent le sitemap.
 */
export function getStaticRoutes() {
  return [
    { path: '/', priority: 1.0, changefreq: 'weekly' },
    { path: '/batterie-hybride/', priority: 0.9, changefreq: 'weekly' },
    ...BRANDS.map((b) => ({ path: `/batterie-hybride/${b.slug}/`, priority: 0.9, changefreq: 'weekly' })),
    ...PRODUCTS.map((p) => ({ path: p.path, priority: 0.8, changefreq: 'weekly' })),
    { path: '/services/', priority: 0.7, changefreq: 'monthly' },
    { path: '/devis/', priority: 0.7, changefreq: 'monthly' },
    { path: '/conseils/', priority: 0.6, changefreq: 'weekly' },
    ...ARTICLES.map((a) => ({ path: `/conseils/${a.slug}/`, priority: 0.6, changefreq: 'monthly', lastmod: a.date })),
    { path: '/faq/', priority: 0.6, changefreq: 'monthly' },
    { path: '/a-propos/', priority: 0.5, changefreq: 'monthly' },
    { path: '/contact/', priority: 0.5, changefreq: 'monthly' },
    { path: '/mentions-legales/', priority: 0.2, changefreq: 'yearly' },
    { path: '/politique-de-confidentialite/', priority: 0.2, changefreq: 'yearly' },
    { path: '/cgv/', priority: 0.2, changefreq: 'yearly' },
  ];
}
