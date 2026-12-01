import { Link } from 'react-router';
import Meta from '../seo/Meta.jsx';
import { ldBusiness, ldWebsite, ldFaq } from '../seo/ld.js';
import Glyph from '../components/ui/Glyph.jsx';
import QA from '../components/ui/QA.jsx';
import QuoteStrip from '../components/ui/QuoteStrip.jsx';
import HeroArt from '../components/home/HeroArt.jsx';
import NeedTiles from '../components/home/NeedTiles.jsx';
import SymptomChecker from '../components/home/SymptomChecker.jsx';
import FinderBar from '../components/catalog/FinderBar.jsx';
import MakerRows from '../components/catalog/MakerRows.jsx';
import { REPAIR_STEPS } from '../data/services.js';
import { GUIDES } from '../data/guides.js';
import { BATTERIES, MAKERS } from '../data/fleet.js';
import { faqPick } from '../data/faq.js';

const HOME_FAQ = faqPick('reparer-ou-remplacer', 'reconditionnement', 'identifier', 'habilitation', 'zones');

export default function Home() {
  return (
    <>
      <Meta
        title="Batterie hybride : réparation, vente, remplacement – HYBRVOLT"
        description="Batterie hybride à réparer ou à remplacer ? HYBRVOLT identifie le pack de votre Toyota, Lexus, Honda, Peugeot, DS ou Porsche et propose la bonne solution."
        path="/"
        schema={[ldBusiness(), ldWebsite(), ldFaq(HOME_FAQ)]}
      />

      <section className="hero" aria-labelledby="hero-h">
        <div className="wrap hero__grid">
          <div>
            <span className="kicker">Spécialiste batteries de traction</span>
            <h1 id="hero-h">Batterie hybride : <mark>réparer</mark> ou remplacer.</h1>
            <p className="hero__lead">
              HYBRVOLT vend, répare et installe les batteries des véhicules hybrides partout en France. On commence par identifier votre pack, puis on choisit avec vous la
              solution la plus pertinente.
            </p>
            <div className="hero__actions">
              <Link className="btn btn--signal" to="/devis/">Demander un devis <Glyph name="arrow" size={18} /></Link>
              <Link className="btn btn--line" to="/diagnostic-batterie-hybride/">Tester mes symptômes</Link>
            </div>
            <ul className="hero__facts">
              <li className="spec-chip spec-chip--hot">{MAKERS.length} constructeurs</li>
              <li className="spec-chip">{BATTERIES.length} fiches batteries</li>
              <li className="spec-chip">NiMH · Li-ion</li>
              <li className="spec-chip">France entière</li>
            </ul>
          </div>
          <div className="hero__art"><HeroArt /></div>
        </div>
      </section>

      <FinderBar />

      <section className="band" aria-labelledby="needs-h">
        <div className="wrap">
          <div className="head-row">
            <div>
              <span className="kicker">Par où commencer</span>
              <h2 id="needs-h">Que voulez-vous faire ?</h2>
            </div>
            <p className="intro" style={{ margin: 0 }}>Trois métiers, une même exigence : la bonne référence, et une intervention en sécurité.</p>
          </div>
          <NeedTiles />
        </div>
      </section>

      <section className="band band--dark" aria-labelledby="sym-h">
        <div className="wrap">
          <div className="head-row">
            <div>
              <span className="kicker">Auto-évaluation · 30 secondes</span>
              <h2 id="sym-h">Votre batterie montre-t-elle des signes de fatigue ?</h2>
            </div>
          </div>
          <SymptomChecker />
        </div>
      </section>

      <section className="band" aria-labelledby="makers-h">
        <div className="wrap">
          <div className="head-row">
            <div>
              <span className="kicker">Catalogue</span>
              <h2 id="makers-h">Batteries par constructeur</h2>
            </div>
            <Link className="arrow-link" to="/batteries-hybrides/">Tout le catalogue <Glyph name="arrow" size={16} /></Link>
          </div>
          <MakerRows />
        </div>
      </section>

      <section className="band band--steel" aria-labelledby="flow-h">
        <div className="wrap">
          <div className="head-row">
            <div>
              <span className="kicker">Réparation en atelier</span>
              <h2 id="flow-h">Ce qui arrive à votre batterie chez nous</h2>
            </div>
            <Link className="arrow-link" to="/reparation-batterie-hybride/">La réparation en détail <Glyph name="arrow" size={16} /></Link>
          </div>
          <ol className="flow">
            {REPAIR_STEPS.map((s) => (
              <li key={s.t}><h3>{s.t}</h3><p>{s.d}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band" aria-labelledby="guides-h">
        <div className="wrap">
          <div className="head-row">
            <div>
              <span className="kicker">Guides techniques</span>
              <h2 id="guides-h">Comprendre avant de décider</h2>
            </div>
            <Link className="arrow-link" to="/guides/">Tous les guides <Glyph name="arrow" size={16} /></Link>
          </div>
          <div className="guide-index">
            {GUIDES.slice(0, 3).map((g) => (
              <article className="guide-item" key={g.slug}>
                <span className="guide-item__tag">{g.tag}</span>
                <div>
                  <h3><Link to={`/guides/${g.slug}/`}>{g.title}</Link></h3>
                  <p>{g.excerpt}</p>
                </div>
                <span className="guide-item__time">{g.minutes} min</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--steel" aria-labelledby="faq-h">
        <div className="wrap" style={{ maxWidth: 960 }}>
          <span className="kicker">Questions fréquentes</span>
          <h2 id="faq-h">Avant de nous confier votre batterie</h2>
          <QA items={HOME_FAQ} />
          <p style={{ marginTop: 24 }}><Link className="arrow-link" to="/faq/">Toutes les questions <Glyph name="arrow" size={16} /></Link></p>
        </div>
      </section>

      <QuoteStrip />
    </>
  );
}
