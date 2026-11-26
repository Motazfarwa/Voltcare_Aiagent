import { Link, useParams } from 'react-router';
import Seo from '../seo/Seo.jsx';
import { breadcrumbSchema, articleSchema } from '../seo/schema.js';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import Icon from '../components/ui/Icon.jsx';
import CtaBand from '../components/ui/CtaBand.jsx';
import VehicleSelector from '../components/catalog/VehicleSelector.jsx';
import { ARTICLES, getArticle } from '../data/articles.js';
import { getBrand } from '../data/brands.js';
import NotFound from './NotFound.jsx';

const dateFr = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

function Block({ b }) {
  if (b.t === 'h2') return <h2>{b.c}</h2>;
  if (b.t === 'h3') return <h3>{b.c}</h3>;
  if (b.t === 'ul') return <ul>{b.c.map((li) => <li key={li}>{li}</li>)}</ul>;
  if (b.t === 'note')
    return (
      <div className="callout" role="note">
        <Icon name="alert" size={18} />
        <p>{b.c}</p>
      </div>
    );
  return <p>{b.c}</p>;
}

export default function ArticlePage() {
  const { slug } = useParams();
  const article = getArticle(slug);
  if (!article) return <NotFound />;

  const crumbs = [
    { label: 'Accueil', to: '/' },
    { label: 'Conseils', to: '/conseils/' },
    { label: article.title, to: `/conseils/${slug}/` },
  ];
  const others = ARTICLES.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <>
      <Seo
        title={article.title}
        description={article.description}
        path={`/conseils/${slug}/`}
        type="article"
        jsonLd={[breadcrumbSchema(crumbs), articleSchema(article)]}
      />

      <div className="container page-hero">
        <Breadcrumbs items={crumbs} />
        <span className="eyebrow" style={{ marginTop: 18 }}>{article.category}</span>
        <h1 style={{ marginTop: 0, maxWidth: '24ch' }}>{article.title}</h1>
        <p className="article-card__meta">
          <time dateTime={article.date}>Publié le {dateFr(article.date)}</time> · {article.readingTime} min de lecture
        </p>
      </div>

      <div className="container" style={{ paddingBottom: 'clamp(40px, 6vw, 80px)' }}>
        <div className="article-layout">
          <article className="prose">
            <p className="lead" style={{ color: 'var(--text)' }}>{article.description}</p>
            {article.body.map((b, i) => (
              <Block key={i} b={b} />
            ))}

            <h2>Pour aller plus loin</h2>
            <ul>
              {article.related.brands.map((br) => (
                <li key={br}>
                  <Link to={`/batterie-hybride/${br}/`}>Batterie hybride {getBrand(br)?.name}</Link>
                </li>
              ))}
            </ul>
          </article>

          <aside className="article-aside" aria-label="Trouver ma batterie">
            <VehicleSelector variant="inline" headingLevel={2} />
            <div className="card">
              <h2 style={{ fontSize: '1.05rem' }}>Autres conseils</h2>
              <ul style={{ margin: 0, paddingLeft: '1.1em', display: 'grid', gap: 8, fontSize: 'var(--fs-sm)' }}>
                {others.map((a) => (
                  <li key={a.slug}><Link to={`/conseils/${a.slug}/`}>{a.title}</Link></li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>

      <CtaBand />
    </>
  );
}
