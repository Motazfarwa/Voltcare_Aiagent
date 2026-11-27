import { useState } from 'react';
import { Link } from 'react-router';
import Meta from '../seo/Meta.jsx';
import { ldTrail } from '../seo/ld.js';
import PageHead from '../components/ui/PageHead.jsx';
import { Callout } from '../components/ui/Tbd.jsx';
import QuoteStrip from '../components/ui/QuoteStrip.jsx';
import PackArt from '../components/catalog/PackArt.jsx';
import { MAKERS, span, yearList } from '../data/fleet.js';
import { lookup, quoteHref } from '../lib/finder.js';
import { pushEvent } from '../lib/leads.js';

const TRAIL = [['Accueil', '/'], ['Trouver ma batterie', '/trouver-ma-batterie/']];
const STEPS = ['Constructeur', 'Modèle', 'Année', 'Résultat'];

/** Recherche guidée plein écran : grandes tuiles cliquables, une question à la fois. */
export default function Finder() {
  const [maker, setMaker] = useState(null);
  const [model, setModel] = useState(null);
  const [year, setYear] = useState(null);

  const step = !maker ? 0 : !model ? 1 : !year ? 2 : 3;
  const hit = step === 3 ? lookup(maker.slug, model.slug, year) : null;

  const pickYear = (y) => {
    setYear(y);
    pushEvent('vehicle_found', { vehicle: `${maker.slug}/${model.slug}`, year: y, source: 'finder' });
  };
  const back = () => {
    if (year) setYear(null);
    else if (model) setModel(null);
    else setMaker(null);
  };

  return (
    <>
      <Meta
        title="Trouver la batterie hybride de mon véhicule"
        description="Identifiez la batterie hybride de votre véhicule en 3 clics : constructeur, modèle, année. HYBRVOLT vérifie ensuite la référence exacte avant toute commande."
        path="/trouver-ma-batterie/"
        schema={[ldTrail(TRAIL)]}
      />
      <PageHead trail={TRAIL} kicker="3 questions" title="Trouver ma batterie" intro="Répondez aux trois questions : nous vous montrons la fiche du pack correspondant, ou nous étudions votre cas sur devis." />

      <section className="wrap" style={{ paddingBlock: '32px clamp(48px, 7vw, 96px)' }} aria-live="polite">
        <ol className="stepper" aria-label="Progression">
          {STEPS.map((s, i) => (
            <li key={s} data-state={i < step ? 'done' : i === step ? 'now' : 'todo'} aria-current={i === step ? 'step' : undefined}>
              {String(i + 1).padStart(2, '0')} · {s}
            </li>
          ))}
        </ol>

        {step > 0 && <button type="button" className="back-btn" onClick={back}>← Revenir à l’étape précédente</button>}

        {step === 0 && (
          <>
            <h2 style={{ fontSize: '2rem' }}>Quel est le constructeur ?</h2>
            <div className="tiles">
              {MAKERS.map((m) => (
                <button type="button" className="tile" key={m.slug} onClick={() => setMaker(m)}>
                  <strong>{m.name}</strong>
                  <span>{m.models.length} modèles</span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <h2 style={{ fontSize: '2rem' }}>Quel modèle {maker.name} ?</h2>
            <div className="tiles">
              {maker.models.map((m) => (
                <button type="button" className="tile" key={m.slug} onClick={() => setModel(m)}>
                  <strong>{m.name}</strong>
                  <span>{m.gen} · {span(m.years)}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2 style={{ fontSize: '2rem' }}>Année de mise en circulation ?</h2>
            <div className="tiles" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 110px), 1fr))' }}>
              {yearList(model.years).map((y) => (
                <button type="button" className="tile tile--year" key={y} onClick={() => pickYear(String(y))}>
                  <strong>{y}</strong>
                </button>
              ))}
            </div>
            <p style={{ marginTop: 16, fontSize: '0.9rem', color: 'var(--muted)' }}>
              Années de commercialisation en Europe, indicatives. Votre année n’apparaît pas ? <Link to={quoteHref({ marque: maker.slug, modele: model.slug })}>Décrivez votre véhicule</Link>.
            </p>
          </>
        )}

        {step === 3 && hit && (
          <div className="outcome">
            {hit.battery ? (
              <>
                <div style={{ border: '1px solid var(--line)' }}><PackArt battery={hit.battery} /></div>
                <div>
                  <span className="kicker">Fiche trouvée</span>
                  <h2 style={{ fontSize: '2.2rem' }}>{hit.battery.title}</h2>
                  <p>{maker.name} {model.name} ({model.gen}) de {year} · {hit.battery.pack.chem}{hit.battery.pack.volts ? ` · ${hit.battery.pack.volts}` : ''}.</p>
                  <Callout icon="search"><p>Pour confirmer à 100 %, nous vérifierons la référence de votre pack ou votre VIN avant toute commande.</p></Callout>
                  <div className="outcome__actions">
                    <Link className="btn btn--signal" to={hit.battery.url}>Voir la fiche</Link>
                    <Link className="btn btn--line" to={quoteHref({ marque: maker.slug, modele: model.slug, annee: year })}>Demander un devis</Link>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="need__icon" style={{ width: 88, height: 88, fontSize: 40 }} aria-hidden="true">?</div>
                <div>
                  <span className="kicker">Étude sur devis</span>
                  <h2 style={{ fontSize: '2.2rem' }}>{maker.name} {model.name} : pas encore de fiche</h2>
                  <p>Nous ne publions une fiche que lorsque le pack est identifié avec certitude. Votre véhicule peut néanmoins être étudié : envoyez-nous sa description.</p>
                  <div className="outcome__actions">
                    <Link className="btn btn--signal" to={quoteHref({ marque: maker.slug, modele: model.slug, annee: year })}>Demander une étude</Link>
                    <button type="button" className="btn btn--line" onClick={() => { setMaker(null); setModel(null); setYear(null); }}>Nouvelle recherche</button>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </section>

      <QuoteStrip title="Vous connaissez déjà la référence ?" text="Indiquez-la directement dans votre demande : c’est le moyen le plus rapide d’obtenir une réponse précise." />
    </>
  );
}
