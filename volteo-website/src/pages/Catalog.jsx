import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import Seo from '../seo/Seo.jsx';
import { breadcrumbSchema } from '../seo/schema.js';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import Icon from '../components/ui/Icon.jsx';
import ProductCard from '../components/catalog/ProductCard.jsx';
import CtaBand from '../components/ui/CtaBand.jsx';
import { BRANDS } from '../data/brands.js';
import { productsByBrand, CHEMISTRY_TYPES, PRODUCTS } from '../data/products.js';
import { searchProducts, SORTS } from '../lib/catalog.js';
import { SITE } from '../data/site.js';

const DEFAULT = { q: '', brand: '', model: '', chemistry: '', sort: 'pertinence' };
const KEYS = { q: 'q', brand: 'marque', model: 'modele', chemistry: 'type', sort: 'tri' };

const CRUMBS = [
  { label: 'Accueil', to: '/' },
  { label: 'Batteries hybrides', to: '/batterie-hybride/' },
];

export default function Catalog() {
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState(DEFAULT);
  const [ready, setReady] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);

  // Lecture de l'URL après le montage (le HTML pré-rendu correspond à l'état par défaut).
  useEffect(() => {
    const next = { ...DEFAULT };
    for (const [k, p] of Object.entries(KEYS)) if (params.get(p)) next[k] = params.get(p);
    setFilters(next);
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Synchronisation de l'URL : filtres partageables, sans créer de nouvelle page indexable (canonique fixe).
  useEffect(() => {
    if (!ready) return;
    const p = new URLSearchParams();
    for (const [k, key] of Object.entries(KEYS)) if (filters[k] && filters[k] !== DEFAULT[k]) p.set(key, filters[k]);
    setParams(p, { replace: true, preventScrollReset: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, ready]);

  const results = useMemo(() => searchProducts(filters), [filters]);
  const models = filters.brand ? productsByBrand(filters.brand) : [];
  const set = (patch) => setFilters((f) => ({ ...f, ...patch }));
  const activeCount = ['q', 'brand', 'model', 'chemistry'].filter((k) => filters[k]).length;

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Catalogue des batteries hybrides Voltéo',
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE.url}${p.path}`, name: p.name })),
  };

  return (
    <>
      <Seo
        title="Batteries hybrides : catalogue par marque et modèle"
        description="Batteries hybrides Toyota, Lexus, Honda, Peugeot, Citroën, DS et Porsche : recherchez par véhicule ou technologie (NiMH, lithium-ion) et demandez un devis."
        path="/batterie-hybride/"
        jsonLd={[breadcrumbSchema(CRUMBS), itemList]}
      />

      <div className="container page-hero">
        <Breadcrumbs items={CRUMBS} />
        <h1>Catalogue des batteries hybrides</h1>
        <p className="lead">
          {PRODUCTS.length} fiches batteries pour {BRANDS.length} marques. Filtrez par véhicule ou par technologie, puis demandez un devis pour confirmer la
          référence exacte.
        </p>
      </div>

      <section className="container" style={{ paddingBottom: 'clamp(48px, 7vw, 96px)' }} aria-label="Résultats du catalogue">
        <div className="catalog">
          <aside className={`card filters${panelOpen ? ' is-open' : ''}`} aria-label="Filtres">
            <div className="filters__title">
              <h2 style={{ fontSize: '1.05rem', margin: 0 }}>Filtrer</h2>
              <span style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                {activeCount > 0 && (
                  <button type="button" className="filters__reset" onClick={() => setFilters({ ...DEFAULT, sort: filters.sort })}>
                    Réinitialiser ({activeCount})
                  </button>
                )}
                <button type="button" className="btn btn--secondary btn--sm filters-toggle" aria-expanded={panelOpen} onClick={() => setPanelOpen((o) => !o)}>
                  <Icon name="filter" size={16} /> {panelOpen ? 'Masquer' : 'Afficher'}
                </button>
              </span>
            </div>

            <div className="filters__body">
              <div className="field">
                <label className="field__label" htmlFor="cat-q">Recherche</label>
                <div className="catalog__search">
                  <Icon name="search" size={18} />
                  <input
                    id="cat-q"
                    className="input"
                    type="search"
                    placeholder="Prius, CT 200h, NiMH…"
                    value={filters.q}
                    onChange={(e) => set({ q: e.target.value })}
                  />
                </div>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="cat-brand">Marque</label>
                <select id="cat-brand" className="select" value={filters.brand} onChange={(e) => set({ brand: e.target.value, model: '' })}>
                  <option value="">Toutes les marques</option>
                  {BRANDS.map((b) => (
                    <option key={b.slug} value={b.slug}>{b.name}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="cat-model">Modèle</label>
                <select id="cat-model" className="select" value={filters.model} onChange={(e) => set({ model: e.target.value })} disabled={!filters.brand}>
                  <option value="">{filters.brand ? 'Tous les modèles' : 'Choisissez une marque'}</option>
                  {models.map((p) => (
                    <option key={p.slug} value={p.slug}>{p.model}</option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="cat-type">Type de batterie</label>
                <select id="cat-type" className="select" value={filters.chemistry} onChange={(e) => set({ chemistry: e.target.value })}>
                  <option value="">Toutes technologies</option>
                  {CHEMISTRY_TYPES.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </aside>

          <div>
            <div className="catalog__toolbar">
              <p className="catalog__count" aria-live="polite">
                <strong className="tnum">{results.length}</strong> batterie{results.length > 1 ? 's' : ''} trouvée{results.length > 1 ? 's' : ''}
              </p>
              <label className="catalog__sort">
                Trier
                <select className="select" value={filters.sort} onChange={(e) => set({ sort: e.target.value })}>
                  {SORTS.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </label>
            </div>

            {results.length ? (
              <div className="grid grid--3">
                {results.map((p) => (
                  <ProductCard key={p.id} product={p} headingLevel={2} />
                ))}
              </div>
            ) : (
              <div className="card empty-state">
                <h2 style={{ fontSize: 'var(--fs-lg)' }}>Aucune fiche ne correspond</h2>
                <p>Votre véhicule n’apparaît pas encore dans le catalogue ? Décrivez-le : nous recherchons la batterie adaptée.</p>
                <Link className="btn btn--primary" to="/devis/">
                  Demander un devis
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <CtaBand title="Votre modèle n’est pas dans la liste ?" />
    </>
  );
}
