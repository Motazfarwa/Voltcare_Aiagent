import { Link } from 'react-router';
import Meta from '../seo/Meta.jsx';
import { ldTrail, ldService, ldFaq } from '../seo/ld.js';
import PageHead from '../components/ui/PageHead.jsx';
import Glyph from '../components/ui/Glyph.jsx';
import { Val, Callout } from '../components/ui/Tbd.jsx';
import QA from '../components/ui/QA.jsx';
import QuoteStrip from '../components/ui/QuoteStrip.jsx';
import { REPAIR_STEPS } from '../data/services.js';
import { COMPANY } from '../data/company.js';
import { faqPick } from '../data/faq.js';
import { quoteHref } from '../lib/finder.js';

const TRAIL = [['Accueil', '/'], ['Réparation de batterie hybride', '/reparation-batterie-hybride/']];
const FAQS = faqPick('reparer-ou-remplacer', 'reconditionnement', 'delais', 'garantie', 'zones');
const DESC = 'Réparation et reconditionnement de batteries hybrides : test de chaque module, remplacement des modules faibles, rééquilibrage et contrôle sur le véhicule.';

export default function Repair() {
  const t = COMPANY.terms;
  return (
    <>
      <Meta
        title="Réparation et reconditionnement de batterie hybride"
        description="Faites réparer votre batterie hybride : diagnostic, test module par module, remplacement des modules faibles et rééquilibrage. Toyota, Lexus, Honda, Peugeot…"
        path="/reparation-batterie-hybride/"
        schema={[ldTrail(TRAIL), ldService('Réparation de batterie hybride', DESC, '/reparation-batterie-hybride/'), ldFaq(FAQS)]}
      />
      <PageHead
        trail={TRAIL}
        kicker="Atelier · réparation"
        title="Réparer votre batterie hybride"
        intro="Une batterie hybride qui faiblit n’est pas forcément à remplacer. Souvent, quelques modules seulement ont décroché : les remplacer et rééquilibrer le pack peut lui redonner de la capacité."
        dark
      >
        <div className="hero__actions">
          <Link className="btn btn--signal" to={quoteHref({ besoin: 'reparation' })}>Demander une réparation</Link>
          <Link className="btn btn--line-light" to="/diagnostic-batterie-hybride/">Évaluer mes symptômes</Link>
        </div>
      </PageHead>

      <section className="band" aria-labelledby="why-h">
        <div className="wrap split">
          <div>
            <span className="kicker">Pourquoi réparer</span>
            <h2 id="why-h">Garder votre pack d’origine</h2>
            <p>
              Une batterie de traction est une chaîne de modules en série. Le calculateur règle l’ensemble sur le module le plus faible : un seul élément fatigué suffit à
              dégrader tout le pack. Le reconditionnement s’attaque précisément à ce point faible.
            </p>
            <Callout tone="signal" icon="search">
              <p>La réparation n’est proposée qu’après mesure : si la dégradation est généralisée, nous vous le disons et orientons vers un remplacement.</p>
            </Callout>
          </div>
          <ul className="facts-list">
            <li><Glyph name="gauge" /><div><strong>Mesure objective</strong><span>Chaque module est testé sous charge, résultats à l’appui.</span></div></li>
            <li><Glyph name="wrench" /><div><strong>Intervention ciblée</strong><span>Seuls les modules hors tolérance sont remplacés.</span></div></li>
            <li><Glyph name="recycle" /><div><strong>Moins de déchets</strong><span>Le boîtier, la connectique et les modules sains sont conservés.</span></div></li>
            <li><Glyph name="shield" /><div><strong>Sécurité</strong><span>Travail réalisé par des techniciens habilités haute tension.</span></div></li>
          </ul>
        </div>
      </section>

      <section className="band band--dark" aria-labelledby="steps-h">
        <div className="wrap">
          <span className="kicker">Le protocole</span>
          <h2 id="steps-h" style={{ marginBottom: 48 }}>6 étapes en atelier</h2>
          <ol className="flow">
            {REPAIR_STEPS.map((s) => <li key={s.t}><h3>{s.t}</h3><p>{s.d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="band band--steel" aria-labelledby="practical-h">
        <div className="wrap split">
          <div>
            <span className="kicker">En pratique</span>
            <h2 id="practical-h">Organisation de la réparation</h2>
            <p>Ces informations seront précisées par HYBRVOLT.</p>
          </div>
          <dl className="coords">
            <div><dt>Acheminement de la batterie</dt><dd><Val v={t.repairLogistics} /></dd></div>
            <div><dt>Délai d’atelier</dt><dd><Val v={t.repairLeadTime} /></dd></div>
            <div><dt>Garantie après réparation</dt><dd><Val v={null} /></dd></div>
            <div><dt>Tarif</dt><dd><Val v={null}>Sur devis · grille à renseigner</Val></dd></div>
          </dl>
        </div>
      </section>

      <section className="band" aria-labelledby="rfaq-h">
        <div className="wrap" style={{ maxWidth: 960 }}>
          <h2 id="rfaq-h">Réparation : vos questions</h2>
          <QA items={FAQS} />
          <p style={{ marginTop: 24 }}><Link className="arrow-link" to="/guides/reparer-ou-remplacer-batterie-hybride/">Guide : réparer ou remplacer ? <Glyph name="arrow" size={16} /></Link></p>
        </div>
      </section>

      <QuoteStrip title="Faites tester votre batterie" text="Indiquez votre véhicule et vos symptômes : nous vous disons si la réparation a du sens." href={quoteHref({ besoin: 'reparation' })} />
    </>
  );
}
