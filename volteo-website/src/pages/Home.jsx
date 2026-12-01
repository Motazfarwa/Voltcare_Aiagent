import { Link } from 'react-router';
import Seo from '../seo/Seo.jsx';
import { organizationSchema, websiteSchema, faqSchema } from '../seo/schema.js';
import Icon from '../components/ui/Icon.jsx';
import { Pending, Notice } from '../components/ui/Pending.jsx';
import VehicleSelector from '../components/catalog/VehicleSelector.jsx';
import BrandGrid from '../components/catalog/BrandGrid.jsx';
import ProductCard from '../components/catalog/ProductCard.jsx';
import FaqList from '../components/ui/FaqList.jsx';
import CtaBand from '../components/ui/CtaBand.jsx';
import GoogleReviews from '../components/ui/GoogleReviews.jsx';
import { productBySlug } from '../data/products.js';
import { faqById } from '../data/faq.js';
import { ARTICLES } from '../data/articles.js';
import { SITE } from '../data/site.js';

const FEATURED = ['prius-3', 'auris-2', 'yaris-3', 'ct-200h'].map(productBySlug).filter(Boolean);
const HOME_FAQ = faqById(['reference', 'signes', 'neuve-reconditionnee', 'pose', 'garantie']);

const BENEFITS = [
  { icon: 'search', title: 'La bonne référence, vérifiée', text: 'Chaque demande est contrôlée à partir de l’immatriculation ou du VIN avant toute commande.' },
  { icon: 'layers', title: 'Des informations claires', text: 'Technologie, tension, années couvertes : l’essentiel est lisible sur chaque fiche.' },
  { icon: 'shield', title: 'Des garanties lisibles', text: 'Les conditions de chaque type de batterie sont présentées simplement, sans petites lignes.' },
  { icon: 'recycle', title: 'Une ancienne batterie recyclée', text: 'Les batteries usagées doivent rejoindre une filière de recyclage agréée.' },
];

const STEPS = [
  { title: 'Sélectionnez votre véhicule', text: 'Marque, modèle et année : vous accédez à la fiche batterie correspondante.' },
  { title: 'Nous confirmons la référence', text: 'Envoyez votre demande avec l’immatriculation ou le VIN : nous vérifions la compatibilité.' },
  { title: 'Vous validez l’offre', text: 'Type de batterie, prix, garantie et modalités de remise vous sont présentés clairement.' },
  { title: 'Pose par un professionnel', text: 'La batterie est installée par un technicien habilité haute tension, selon les modalités convenues.' },
];

export default function Home() {
  return (
    <>
      <Seo
        title="Batterie hybride : vente et remplacement partout en France | Voltéo"
        description="Trouvez la batterie hybride de votre Toyota, Lexus, Honda, Peugeot, Citroën, DS ou Porsche. Sélection par véhicule, fiches techniques claires et devis personnalisé."
        path="/"
        jsonLd={[organizationSchema(), websiteSchema(), faqSchema(HOME_FAQ)]}
      />

      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__inner">
          <div>
            <span className="eyebrow">Batteries hybrides · France entière</span>
            <h1 id="hero-title">
              La batterie hybride qu’il faut à <em>votre</em> voiture.
            </h1>
            <p className="hero__lead">
              Voltéo vous aide à identifier la batterie de traction de votre véhicule hybride, à comparer les options neuves et reconditionnées, puis à
              obtenir un devis clair.
            </p>
            <div className="hero__actions hero__actions--single">
              <Link className="btn btn--volt btn--xl" to="/devis/" data-track="quote_cta">
                Demander un devis <Icon name="arrowRight" size={22} />
              </Link>
              <p className="hero__cta-note">
                <Icon name="clock" size={16} /> Formulaire simple, 2 minutes suffisent
              </p>
            </div>
            <ul className="hero__points">
              <li><Icon name="check" size={18} /> 7 marques couvertes</li>
              <li><Icon name="check" size={18} /> Compatibilité vérifiée avant commande</li>
              <li><Icon name="check" size={18} /> Devis personnalisé</li>
            </ul>
          </div>
          <VehicleSelector />
        </div>
      </section>

      <section className="section" id="marques" aria-labelledby="brands-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Nos batteries</span>
            <h2 id="brands-title">Choisissez la marque de votre véhicule</h2>
            <p className="lead">Chaque marque dispose de sa page : modèles, générations, années et fiches batteries correspondantes.</p>
          </div>
          <BrandGrid />
        </div>
      </section>

      <section className="section section--white" aria-labelledby="featured-title">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <span className="eyebrow">Les plus recherchées</span>
              <h2 id="featured-title">Batteries hybrides populaires</h2>
            </div>
            <Link className="link-arrow" to="/batterie-hybride/">
              Tout le catalogue <Icon name="arrowRight" size={16} />
            </Link>
          </div>
          <div className="grid grid--4">
            {FEATURED.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="benefits-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">L’approche Voltéo</span>
            <h2 id="benefits-title">Un achat technique, rendu simple</h2>
            <p className="lead">Une batterie hybride est une pièce coûteuse et très spécifique. Notre rôle : vous éviter l’erreur de référence et les mauvaises surprises.</p>
          </div>
          <div className="grid grid--2">
            {BENEFITS.map((b) => (
              <div className="card benefit" key={b.title}>
                <span className="icon-chip"><Icon name={b.icon} size={22} /></span>
                <div>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GoogleReviews />

      <section className="section section--ink" id="comment-ca-marche" aria-labelledby="steps-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Le parcours Voltéo</span>
            <h2 id="steps-title">De votre véhicule à la batterie posée, en 4 étapes</h2>
          </div>
          <ol className="steps">
            {STEPS.map((s) => (
              <li className="card step" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="garanties" aria-labelledby="warranty-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Offres et garanties</span>
            <h2 id="warranty-title">Neuve ou reconditionnée : à vous de choisir</h2>
            <p className="lead">Deux familles de batteries, présentées avec leurs conditions. Les durées de garantie et les tarifs seront publiés ici.</p>
          </div>
          <div className="offer-grid">
            {[
              { label: 'Reconditionnée', title: 'L’option économique', text: 'Batterie d’origine contrôlée, modules faibles remplacés, ensemble rééquilibré.' },
              { label: 'Neuve', title: 'L’option longévité', text: 'Batterie composée exclusivement de modules neufs.' },
            ].map((o) => (
              <div className="card offer-tier" key={o.label}>
                <span className="offer-tier__label">{o.label}</span>
                <h3>{o.title}</h3>
                <p style={{ margin: 0, color: 'var(--muted)', fontSize: 'var(--fs-sm)' }}>{o.text}</p>
                <dl>
                  <div><dt>Garantie</dt><dd><Pending /></dd></div>
                  <div><dt>Prix</dt><dd><Pending /></dd></div>
                  <div><dt>Délai</dt><dd><Pending /></dd></div>
                </dl>
              </div>
            ))}
          </div>
          {!SITE.commerce.delivery && (
            <div style={{ marginTop: 20 }}>
              <Notice>
                <p>Les conditions de livraison, de retrait et de reprise de l’ancienne batterie seront précisées prochainement.</p>
              </Notice>
            </div>
          )}
        </div>
      </section>

      <section className="section section--white" aria-labelledby="guides-title">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <span className="eyebrow">Conseils</span>
              <h2 id="guides-title">Comprendre sa batterie hybride</h2>
            </div>
            <Link className="link-arrow" to="/conseils/">
              Tous les conseils <Icon name="arrowRight" size={16} />
            </Link>
          </div>
          <div className="grid grid--3">
            {ARTICLES.slice(0, 3).map((a) => (
              <article className="card article-card" key={a.slug}>
                <div className="article-card__meta">
                  <span className="badge">{a.category}</span>
                  <span>{a.readingTime} min de lecture</span>
                </div>
                <h3><Link to={`/conseils/${a.slug}/`}>{a.title}</Link></h3>
                <p>{a.description}</p>
                <span className="article-card__go">Lire l’article →</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <div className="section-head">
            <span className="eyebrow">Avant de commander</span>
            <h2 id="faq-title">Questions fréquentes</h2>
          </div>
          <FaqList items={HOME_FAQ} />
          <p style={{ marginTop: 20 }}>
            <Link className="link-arrow" to="/faq/">
              Toutes les questions <Icon name="arrowRight" size={16} />
            </Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
