import { Link } from 'react-router';
import Meta from '../seo/Meta.jsx';
import { ldTrail, ldService, ldFaq } from '../seo/ld.js';
import PageHead from '../components/ui/PageHead.jsx';
import Glyph from '../components/ui/Glyph.jsx';
import { Val, Callout } from '../components/ui/Tbd.jsx';
import QA from '../components/ui/QA.jsx';
import QuoteStrip from '../components/ui/QuoteStrip.jsx';
import MakerRows from '../components/catalog/MakerRows.jsx';
import { INSTALL_STEPS } from '../data/services.js';
import { COMPANY } from '../data/company.js';
import { faqPick } from '../data/faq.js';
import { quoteHref } from '../lib/finder.js';

const TRAIL = [['Accueil', '/'], ['Remplacement de batterie hybride', '/remplacement-batterie-hybride/']];
const FAQS = faqPick('habilitation', 'identifier', 'zones', 'garantie', 'livraison');
const DESC = 'Remplacement et installation de batteries hybrides par des techniciens habilités haute tension : identification du pack, pose, mise en service et reprise de l’ancienne batterie.';

export default function Replacement() {
  const t = COMPANY.terms;
  return (
    <>
      <Meta
        title="Remplacement et installation de batterie hybride"
        description="Remplacement de batterie hybride avec installation par un technicien habilité : identification du pack, pose, contrôle du système, recyclage de l’ancienne batterie."
        path="/remplacement-batterie-hybride/"
        schema={[ldTrail(TRAIL), ldService('Remplacement et installation de batterie hybride', DESC, '/remplacement-batterie-hybride/'), ldFaq(FAQS)]}
      />
      <PageHead
        trail={TRAIL}
        kicker="Fourniture + pose"
        title="Remplacer et installer votre batterie"
        intro="Quand la réparation n’est plus pertinente, HYBRVOLT fournit un pack neuf ou reconditionné et le fait installer par un technicien habilité, mise en service comprise."
        dark
      >
        <div className="hero__actions">
          <Link className="btn btn--signal" to={quoteHref({ besoin: 'remplacement' })}>Demander un remplacement</Link>
          <Link className="btn btn--line-light" to="/trouver-ma-batterie/">Identifier ma batterie</Link>
        </div>
      </PageHead>

      <section className="band" aria-labelledby="inst-h">
        <div className="wrap">
          <span className="kicker">Déroulement</span>
          <h2 id="inst-h" style={{ marginBottom: 48 }}>De l’identification à la mise en service</h2>
          <ol className="flow">
            {INSTALL_STEPS.map((s) => <li key={s.t}><h3>{s.t}</h3><p>{s.d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="band band--steel" aria-labelledby="safety-h">
        <div className="wrap split">
          <div>
            <span className="kicker">Sécurité</span>
            <h2 id="safety-h">Une intervention haute tension</h2>
            <p>
              Le pack de traction fonctionne à plusieurs centaines de volts. Avant toute dépose, le circuit est consigné selon une procédure stricte et vérifié hors tension.
              Ce travail est réservé à des techniciens formés et habilités, équipés de protections isolantes.
            </p>
            <Callout icon="alert"><p>Ne tentez jamais de déposer ou d’ouvrir une batterie hybride vous-même.</p></Callout>
          </div>
          <dl className="coords">
            <div><dt>Lieu d’installation</dt><dd><Val v={t.installation} /></dd></div>
            <div><dt>Reprise de l’ancienne batterie</dt><dd><Val v={t.coreReturn} /></dd></div>
            <div><dt>Livraison du pack</dt><dd><Val v={t.shipping} /></dd></div>
            <div><dt>Tarif de pose</dt><dd><Val v={null}>Sur devis · grille à renseigner</Val></dd></div>
          </dl>
        </div>
      </section>

      <section className="band" aria-labelledby="rep-makers">
        <div className="wrap">
          <div className="head-row">
            <div><span className="kicker">Véhicules</span><h2 id="rep-makers">Choisissez votre constructeur</h2></div>
          </div>
          <MakerRows />
        </div>
      </section>

      <section className="band band--steel" aria-labelledby="ifaq-h">
        <div className="wrap" style={{ maxWidth: 960 }}>
          <h2 id="ifaq-h">Remplacement : vos questions</h2>
          <QA items={FAQS} />
        </div>
      </section>

      <QuoteStrip title="Planifier un remplacement" text="Véhicule, année, VIN si possible : nous préparons une proposition complète, pièce et pose." href={quoteHref({ besoin: 'remplacement' })} />
    </>
  );
}
