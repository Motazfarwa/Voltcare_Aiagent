import { useId, useState } from 'react';
import { Link } from 'react-router';
import Glyph from '../ui/Glyph.jsx';
import { MAKERS, yearList, span } from '../../data/fleet.js';
import { lookup, quoteHref } from '../../lib/finder.js';
import { pushEvent } from '../../lib/leads.js';

/**
 * Barre de recherche véhicule horizontale (marque | modèle | année | Rechercher).
 * Le résultat s'affiche au-dessus de la barre après validation : fiche batterie ou étude sur devis.
 */
export default function FinderBar({ title = 'Trouver ma batterie', presetMaker = '' }) {
  const id = useId();
  const [maker, setMaker] = useState(presetMaker);
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [hit, setHit] = useState(null);

  const makerObj = MAKERS.find((m) => m.slug === maker);
  const modelObj = makerObj?.models.find((m) => m.slug === model);

  const submit = (e) => {
    e.preventDefault();
    if (!maker || !model) return;
    const res = lookup(maker, model, year);
    setHit(res);
    pushEvent('vehicle_found', { vehicle: `${maker}/${model}`, year, has_pack: Boolean(res?.battery) });
  };

  return (
    <section className="finder-bar" aria-label="Recherche par véhicule" id="recherche-vehicule">
      <div className="wrap">
        <form className="finder-bar__inner" onSubmit={submit}>
          <p className="finder-bar__title">
            <small>Étape 1 · 3 champs</small>
            {title}
          </p>
          <label htmlFor={`${id}-mk`}>
            Marque
            <select id={`${id}-mk`} className="ctl" value={maker} onChange={(e) => { setMaker(e.target.value); setModel(''); setYear(''); setHit(null); }}>
              <option value="">Choisir…</option>
              {MAKERS.map((m) => <option key={m.slug} value={m.slug}>{m.name}</option>)}
            </select>
          </label>
          <label htmlFor={`${id}-md`}>
            Modèle
            <select id={`${id}-md`} className="ctl" value={model} disabled={!makerObj} onChange={(e) => { setModel(e.target.value); setYear(''); setHit(null); }}>
              <option value="">{makerObj ? 'Choisir…' : '—'}</option>
              {makerObj?.models.map((m) => <option key={m.slug} value={m.slug}>{m.name} ({span(m.years)})</option>)}
            </select>
          </label>
          <label htmlFor={`${id}-yr`}>
            Année
            <select id={`${id}-yr`} className="ctl" value={year} disabled={!modelObj} onChange={(e) => { setYear(e.target.value); setHit(null); }}>
              <option value="">{modelObj ? 'Facultatif' : '—'}</option>
              {modelObj && yearList(modelObj.years).map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
          </label>
          <button className="btn btn--signal" type="submit" disabled={!model}>
            <Glyph name="search" size={18} /> Rechercher
          </button>
        </form>

        {hit && (
          <div className="finder-result" aria-live="polite">
            {hit.battery ? (
              <>
                <div>
                  <strong>{hit.battery.title}</strong>
                  <p>{hit.model.gen} · {span(hit.model.years)} · {hit.battery.pack.chem}. Référence exacte vérifiée avant toute commande ou intervention.</p>
                </div>
                <div className="finder-result__actions">
                  <Link className="btn btn--signal btn--sm" to={hit.battery.url}>Voir la fiche</Link>
                  <Link className="btn btn--line-light btn--sm" to={quoteHref({ marque: maker, modele: model, annee: year })}>Devis</Link>
                </div>
              </>
            ) : (
              <>
                <div>
                  <strong>{hit.maker.name} {hit.model.name} : étude sur devis</strong>
                  <p>Pas encore de fiche pour ce véhicule. Envoyez-nous sa description, nous recherchons la solution adaptée.</p>
                </div>
                <div className="finder-result__actions">
                  <Link className="btn btn--signal btn--sm" to={quoteHref({ marque: maker, modele: model, annee: year })}>Demander une étude</Link>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
