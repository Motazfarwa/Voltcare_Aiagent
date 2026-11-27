import { useState } from 'react';
import { Link, useParams } from 'react-router';
import Meta from '../seo/Meta.jsx';
import { ldTrail, ldBattery, ldFaq } from '../seo/ld.js';
import Trail from '../components/ui/Trail.jsx';
import Glyph from '../components/ui/Glyph.jsx';
import { Tbd, Val, Callout } from '../components/ui/Tbd.jsx';
import QA from '../components/ui/QA.jsx';
import QuoteStrip from '../components/ui/QuoteStrip.jsx';
import PackArt from '../components/catalog/PackArt.jsx';
import PackRow from '../components/catalog/PackRow.jsx';
import { getBattery, getMaker, BATTERIES, span } from '../data/fleet.js';
import { COMPANY } from '../data/company.js';
import { faqPick } from '../data/faq.js';
import { quoteHref } from '../lib/finder.js';
import Missing from './Missing.jsx';

const SOLUTIONS = [
  { v: 'neuve', t: 'Batterie neuve', d: 'Pack neuf, modules neufs appariés.' },
  { v: 'reconditionnee', t: 'Batterie reconditionnée', d: 'Pack contrôlé, modules faibles remplacés.' },
  { v: 'reparation', t: 'Réparer ma batterie', d: 'Reconditionnement de votre pack d’origine.' },
];
const TABS = [
  ['specs', 'Caractéristiques'],
  ['vehicules', 'Véhicules'],
  ['solutions', 'Solutions'],
  ['faq', 'Questions'],
];

export default function BatteryPage() {
  const { maker, model } = useParams();
  const b = getBattery(maker, model);
  const [sol, setSol] = useState('reconditionnee');
  const [pose, setPose] = useState(true);
  const [tab, setTab] = useState('specs');
  if (!b) return <Missing />;

  const mk = getMaker(maker);
  const trail = [['Accueil', '/'], ['Batteries hybrides', '/batteries-hybrides/'], [b.makerName, `/batteries-hybrides/${maker}/`], [b.model, b.url]];
  const faqs = [
    {
      id: 'b-compat',
      q: `Comment être sûr que ce pack convient à ma ${b.makerName} ${b.model} ?`,
      a: `Cette fiche couvre les ${b.makerName} ${b.model} (${b.gen}) produites de ${b.years[0]} à ${b.years[1]}. La compatibilité est confirmée sur le VIN ou la référence du pack d'origine avant toute commande ou intervention.`,
    },
    ...faqPick('reparer-ou-remplacer', 'habilitation', 'garantie', 'delais', 'livraison'),
  ];
  const offer = b.offers[sol];
  const others = BATTERIES.filter((x) => x.maker === maker && x.id !== b.id).slice(0, 4);
  const quote = quoteHref({ marque: maker, modele: model, solution: sol, pose: pose ? '1' : '' });
  const specs = [
    ['Technologie', b.pack.chem],
    ['Tension nominale', b.pack.volts],
    ['Capacité', b.pack.ah],
    ['Nombre de modules', b.pack.modules],
    ['Génération du véhicule', b.gen],
    ['Référence d’origine', null],
    ['Masse', null],
  ];
  const title = `Batterie hybride ${b.makerName} ${b.model}`;

  return (
    <>
      <Meta
        title={title.length > 46 ? title : `${title} (${span(b.years)})`}
        description={`Batterie ${b.pack.chem} pour ${b.makerName} ${b.model} ${span(b.years)} : pack neuf, reconditionné ou réparation du vôtre, avec installation. Fiche technique et devis.`}
        path={b.url}
        type="product"
        schema={[ldTrail(trail), ldBattery(b), ldFaq(faqs)]}
      />

      <section className="pack-hero">
        <div className="wrap">
          <Trail items={trail} />
          <div className="pack-hero__grid">
            <div>
              <h1>{title}</h1>
              <div className="pack-hero__chips">
                <span className="spec-chip spec-chip--hot">{b.gen}</span>
                <span className="spec-chip num">{span(b.years)}</span>
                <span className="spec-chip">{b.pack.chem}</span>
                {b.pack.volts && <span className="spec-chip num">{b.pack.volts}</span>}
                {b.pack.modules && <span className="spec-chip num">{b.pack.modules} modules</span>}
              </div>
              <p style={{ marginTop: 18, maxWidth: '56ch' }}>
                Pack de traction haute tension des {b.makerName} {b.model}. Trois solutions possibles selon l’état de votre batterie : remplacement par un pack neuf,
                par un pack reconditionné, ou réparation de votre batterie d’origine.
              </p>
            </div>
            <figure className="pack-hero__art" style={{ margin: 0 }}>
              <PackArt battery={b} />
              <figcaption>Schéma indicatif · photos réelles à venir</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <div className="wrap pack-body">
        <div>
          <div className="tabs__list" role="tablist" aria-label="Informations sur la batterie">
            {TABS.map(([k, label]) => (
              <button key={k} type="button" role="tab" id={`tab-${k}`} aria-controls={`panel-${k}`} aria-selected={tab === k} className="tabs__tab" onClick={() => setTab(k)}>
                {label}
              </button>
            ))}
          </div>

          <section className="tabs__panel" role="tabpanel" id="panel-specs" aria-labelledby="tab-specs" hidden={tab !== 'specs'}>
            <h2 style={{ fontSize: '1.8rem' }}>Caractéristiques du pack</h2>
            <table className="spec-table">
              <tbody>
                {specs.map(([k, val]) => (
                  <tr key={k}><th scope="row">{k}</th><td className="num"><Val v={val} /></td></tr>
                ))}
              </tbody>
            </table>
            <div style={{ marginTop: 16 }}>
              <Callout tone="tbd"><p>Valeurs d’origine constructeur données à titre indicatif, à confirmer sur la référence exacte de la pièce.</p></Callout>
            </div>
          </section>

          <section className="tabs__panel" role="tabpanel" id="panel-vehicules" aria-labelledby="tab-vehicules" hidden={tab !== 'vehicules'}>
            <h2 style={{ fontSize: '1.8rem' }}>Véhicules concernés</h2>
            <table className="spec-table">
              <thead><tr><th scope="col">Véhicule</th><th scope="col">Génération</th><th scope="col">Années</th></tr></thead>
              <tbody><tr><td style={{ fontFamily: 'var(--body)', fontWeight: 600 }}>{b.makerName} {b.model}</td><td>{b.gen}</td><td className="num">{span(b.years)}</td></tr></tbody>
            </table>
            <div style={{ marginTop: 16 }}>
              <Callout icon="search"><p>Une même génération peut avoir plusieurs références de batterie. Donnez-nous le <strong>VIN</strong> (case E de la carte grise) : nous vérifions avant toute commande.</p></Callout>
            </div>
          </section>

          <section className="tabs__panel" role="tabpanel" id="panel-solutions" aria-labelledby="tab-solutions" hidden={tab !== 'solutions'}>
            <h2 style={{ fontSize: '1.8rem' }}>Neuve, reconditionnée ou réparée ?</h2>
            <ul className="facts-list">
              <li><Glyph name="cart" /><div><strong>Batterie neuve</strong><span>Modules neufs, pour viser la plus longue durée de service.</span></div></li>
              <li><Glyph name="recycle" /><div><strong>Batterie reconditionnée</strong><span>Pack contrôlé et rééquilibré : un compromis entre budget et fiabilité.</span></div></li>
              <li><Glyph name="wrench" /><div><strong>Réparation de votre pack</strong><span>Vous conservez votre batterie d’origine : seuls les modules faibles sont remplacés. <Link to="/reparation-batterie-hybride/">En savoir plus</Link></span></div></li>
              <li><Glyph name="shield" /><div><strong>Installation</strong><span>Par un technicien habilité haute tension. <Link to="/remplacement-batterie-hybride/">Le déroulement</Link></span></div></li>
            </ul>
          </section>

          <section className="tabs__panel" role="tabpanel" id="panel-faq" aria-labelledby="tab-faq" hidden={tab !== 'faq'}>
            <h2 style={{ fontSize: '1.8rem' }}>Questions sur cette batterie</h2>
            <QA items={faqs} />
          </section>
        </div>

        <aside className="config" aria-labelledby="cfg-h">
          <div className="config__head">
            <h2 id="cfg-h">Choisir ma solution</h2>
            <p>{b.makerName} {b.model} · {b.gen}</p>
          </div>
          <div className="config__body">
            <fieldset className="choices">
              <legend className="sr-only">Solution</legend>
              {SOLUTIONS.map((s) => (
                <label className="choice" key={s.v}>
                  <input type="radio" name="solution" value={s.v} checked={sol === s.v} onChange={() => setSol(s.v)} />
                  <span className="choice__box">
                    <span className="choice__title">{s.t}</span>
                    <span />
                    <span className="choice__desc">{s.d}</span>
                  </span>
                </label>
              ))}
            </fieldset>
            <label className="check">
              <input type="checkbox" checked={pose} onChange={(e) => setPose(e.target.checked)} />
              <span>Avec dépose et installation</span>
            </label>
            <div className="config__price">
              <span>Prix TTC</span>
              <strong className="num">{typeof offer.price === 'number' ? `${offer.price} €` : <Tbd>Tarif à renseigner</Tbd>}</strong>
            </div>
            <div className="config__meta">
              <div><span>Garantie</span><Val v={offer.warranty} /></div>
              {sol === 'reparation' ? <div><span>Délai d’atelier</span><Val v={offer.leadTime} /></div> : <div><span>Disponibilité</span><Val v={offer.stock} /></div>}
              {pose && <div><span>Installation</span><Val v={COMPANY.terms.installation}>Modalités à renseigner</Val></div>}
            </div>
            <Link className="btn btn--signal btn--full" to={quote} data-track="quote_cta">Obtenir mon devis</Link>
            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--muted)' }}>Aucun engagement : la compatibilité est vérifiée avec vous avant toute commande.</p>
          </div>
        </aside>
      </div>

      {others.length > 0 && (
        <section className="band band--tight" aria-labelledby="others-h" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="head-row" style={{ marginBottom: 16 }}>
              <h2 id="others-h" style={{ margin: 0, fontSize: '1.9rem' }}>Autres batteries {mk.name}</h2>
              <Link className="arrow-link" to={`/batteries-hybrides/${maker}/`}>Toute la gamme {mk.name} <Glyph name="arrow" size={16} /></Link>
            </div>
            <div className="pack-list">{others.map((o) => <PackRow key={o.id} b={o} />)}</div>
          </div>
        </section>
      )}

      <QuoteStrip title={`Batterie ${b.model} : on en parle ?`} href={quote} />
    </>
  );
}
