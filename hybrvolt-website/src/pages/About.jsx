import { Link } from 'react-router';
import Meta from '../seo/Meta.jsx';
import { ldTrail, ldBusiness } from '../seo/ld.js';
import PageHead from '../components/ui/PageHead.jsx';
import Glyph from '../components/ui/Glyph.jsx';
import { Callout } from '../components/ui/Tbd.jsx';
import QuoteStrip from '../components/ui/QuoteStrip.jsx';
import { SERVICES } from '../data/services.js';

const TRAIL = [['Accueil', '/'], ['À propos', '/a-propos/']];
const PRINCIPLES = [
  ['Mesurer avant de vendre', 'Une batterie hybride se diagnostique. Nous ne proposons une solution qu’après avoir compris la panne.'],
  ['Réparer quand c’est possible', 'Remplacer un pack entier n’est pas toujours nécessaire. Quand la réparation a du sens, nous la proposons.'],
  ['La référence exacte', 'Chaque pack est identifié sur le VIN ou la référence d’origine avant toute commande.'],
  ['La sécurité d’abord', 'Toute intervention haute tension est réalisée par un technicien habilité, selon une procédure de consignation.'],
];

export default function About() {
  return (
    <>
      <Meta
        title="À propos de HYBRVOLT, atelier batteries hybrides"
        description="HYBRVOLT vend, répare et remplace les batteries de véhicules hybrides en France. Notre approche : mesurer, réparer si possible, intervenir en sécurité."
        path="/a-propos/"
        schema={[ldTrail(TRAIL), ldBusiness()]}
      />
      <PageHead
        trail={TRAIL}
        kicker="L’entreprise"
        title="HYBRVOLT, l’atelier des batteries hybrides"
        intro="Vendre, réparer, remplacer : HYBRVOLT réunit les trois métiers de la batterie de traction pour proposer à chaque conducteur la solution la plus juste pour son véhicule."
        dark
      />

      <section className="band" aria-labelledby="pr-h">
        <div className="wrap">
          <span className="kicker">Nos principes</span>
          <h2 id="pr-h" style={{ marginBottom: 32 }}>Quatre règles d’atelier</h2>
          <ol className="flow">
            {PRINCIPLES.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="band band--steel" aria-labelledby="sv-h">
        <div className="wrap split">
          <div>
            <span className="kicker">Nos métiers</span>
            <h2 id="sv-h">Ce que nous faisons</h2>
          </div>
          <ul className="facts-list">
            {SERVICES.map((s) => (
              <li key={s.key}><Glyph name={s.icon} /><div><strong><Link to={s.slug}>{s.title}</Link></strong><span>{s.pitch}</span></div></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" aria-labelledby="team-h">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <span className="kicker">L’équipe</span>
          <h2 id="team-h">Qui sommes-nous ?</h2>
          <Callout tone="tbd"><p>Section à compléter par HYBRVOLT : histoire, équipe, implantation de l’atelier, habilitations et certifications. Rien n’a été inventé ici.</p></Callout>
        </div>
      </section>

      <QuoteStrip />
    </>
  );
}
