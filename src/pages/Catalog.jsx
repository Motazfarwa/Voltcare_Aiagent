import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import Meta from '../seo/Meta.jsx';
import { ldTrail } from '../seo/ld.js';
import PageHead from '../components/ui/PageHead.jsx';
import PackRow, { PackListHead } from '../components/catalog/PackRow.jsx';
import QuoteStrip from '../components/ui/QuoteStrip.jsx';
import { MAKERS, BATTERIES } from '../data/fleet.js';
import { COMPANY } from '../data/company.js';
import { findBatteries, ORDERS } from '../lib/finder.js';

const TRAIL = [['Accueil', '/'], ['Batteries hybrides', '/batteries-hybrides/']];
const BLANK = { q: '', maker: '', chem: '', order: 'marque' };
const PARAMS = { q: 'recherche', maker: 'marque', chem: 'techno', order: 'tri' };

export default function Catalog() {
  const [params, setParams] = useSearchParams();
  const [f, setF] = useState(BLANK);
  const [ready, setReady] = useState(false);

  // Filtres lus dans l'URL après le montage (HTML pré-rendu = état par défaut).
  useEffect(() => {
    const init = { ...BLANK };
    Object.entries(PARAMS).forEach(([k, p]) => { if (params.get(p)) init[k] = params.get(p); });
    setF(init);
    setReady(true);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!ready) return;
    const p = new URLSearchParams();
    Object.entries(PARAMS).forEach(([k, key]) => { if (f[k] && f[k] !== BLANK[k]) p.set(key, f[k]); });
    setParams(p, { replace: true, preventScrollReset: true });
  }, [f, ready]); // eslint-disable-line react-hooks/exhaustive-deps

  const list = useMemo(() => findBatteries(f), [f]);
  const up = (patch) => setF((o) => ({ ...o, ...patch }));
  const active = ['q', 'maker', 'chem'].filter((k) => f[k]).length;

  return (
    <>
      <Meta
        title="Batteries hybrides : catalogue par constructeur et modèle"
        description="Catalogue HYBRVOLT des batteries hybrides Toyota, Lexus, Honda, Peugeot, Citroën / DS et Porsche : technologie, tension, années. Achat, réparation ou remplacement."
        path="/batteries-hybrides/"
        schema={[
          ldTrail(TRAIL),
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Batteries hybrides HYBRVOLT',
            numberOfItems: BATTERIES.length,
            itemListElement: BATTERIES.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.title, url: COMPANY.url + b.url })),
          },
        ]}
      />
      <PageHead
        trail={TRAIL}
        kicker={`${BATTERIES.length} fiches · ${MAKERS.length} constructeurs`}
        title="Catalogue des batteries hybrides"
        intro="Chaque fiche peut déboucher sur un achat (neuf ou reconditionné), une réparation de votre pack ou un remplacement avec installation."
      />

      <section className="wrap" style={{ paddingBlock: '28px clamp(48px, 7vw, 96px)' }} aria-label="Recherche dans le catalogue">
        <div className="filters-bar">
          <div className="fld">
            <label className="fld__label" htmlFor="cat-q">Recherche</label>
            <input id="cat-q" className="ctl" type="search" placeholder="Prius, CT 200h, 288 V…" value={f.q} onChange={(e) => up({ q: e.target.value })} />
          </div>
          <div className="fld">
            <label className="fld__label" htmlFor="cat-chem">Technologie</label>
            <select id="cat-chem" className="ctl" value={f.chem} onChange={(e) => up({ chem: e.target.value })}>
              <option value="">Toutes</option>
              <option value="nimh">NiMH</option>
              <option value="liion">Lithium-ion</option>
            </select>
          </div>
          <div className="fld">
            <label className="fld__label" htmlFor="cat-order">Trier par</label>
            <select id="cat-order" className="ctl" value={f.order} onChange={(e) => up({ order: e.target.value })}>
              {ORDERS.map((o) => <option key={o.v} value={o.v}>{o.label}</option>)}
            </select>
          </div>
        </div>

        <div className="chips" role="group" aria-label="Filtrer par constructeur">
          <button type="button" className="chip" aria-pressed={!f.maker} onClick={() => up({ maker: '' })}>Tous</button>
          {MAKERS.map((m) => (
            <button type="button" key={m.slug} className="chip" aria-pressed={f.maker === m.slug} onClick={() => up({ maker: f.maker === m.slug ? '' : m.slug })}>{m.name}</button>
          ))}
        </div>

        <div className="result-line" aria-live="polite">
          <span><b className="num">{list.length}</b> batterie{list.length > 1 ? 's' : ''}</span>
          {active > 0 && <button type="button" className="back-btn" style={{ margin: 0 }} onClick={() => setF({ ...BLANK, order: f.order })}>Effacer les filtres ({active})</button>}
        </div>

        <div className="pack-list">
          <PackListHead />
          {list.map((b) => <PackRow key={b.id} b={b} level={2} />)}
          {!list.length && (
            <div className="empty">
              <h2 style={{ fontSize: '1.6rem' }}>Aucune fiche ne correspond</h2>
              <p>Votre véhicule n’est pas encore référencé ? Nous pouvons l’étudier sur devis.</p>
              <Link className="btn btn--signal" to="/devis/">Demander une étude</Link>
            </div>
          )}
        </div>
      </section>

      <QuoteStrip title="Modèle absent du catalogue ?" text="Le parc hybride évolue vite. Décrivez votre véhicule : nous recherchons le pack et la solution adaptés." />
    </>
  );
}
