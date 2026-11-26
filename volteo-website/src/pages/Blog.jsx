import { Link } from 'react-router';
import Seo from '../seo/Seo.jsx';
import { breadcrumbSchema } from '../seo/schema.js';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import CtaBand from '../components/ui/CtaBand.jsx';
import { ARTICLES } from '../data/articles.js';

const CRUMBS = [
  { label: 'Accueil', to: '/' },
  { label: 'Conseils', to: '/conseils/' },
];

export default function Blog() {
  return (
    <>
      <Seo
        title="Conseils batterie hybride : symptômes, prix, remplacement"
        description="Guides Voltéo pour comprendre votre batterie hybride : signes d’usure, neuf ou reconditionné, NiMH ou lithium-ion, référence, prix et étapes du remplacement."
        path="/conseils/"
        jsonLd={[breadcrumbSchema(CRUMBS)]}
      />

      <div className="container page-hero">
        <Breadcrumbs items={CRUMBS} />
        <h1>Conseils et guides batterie hybride</h1>
        <p className="lead">Des explications claires pour comprendre votre batterie, reconnaître une panne et préparer un remplacement en toute sérénité.</p>
      </div>

      <section className="container" style={{ paddingBottom: 'clamp(48px, 7vw, 96px)' }}>
        <div className="grid grid--3">
          {ARTICLES.map((a) => (
            <article className="card article-card" key={a.slug}>
              <div className="article-card__meta">
                <span className="badge">{a.category}</span>
                <span>{a.readingTime} min</span>
              </div>
              <h2 style={{ fontSize: '1.15rem', margin: 0 }}>
                <Link to={`/conseils/${a.slug}/`} style={{ color: 'var(--ink)', textDecoration: 'none' }} className="stretched">
                  {a.title}
                </Link>
              </h2>
              <p>{a.description}</p>
              <span className="article-card__go">Lire l’article →</span>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
