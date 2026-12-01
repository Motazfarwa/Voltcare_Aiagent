import { Link, useParams } from 'react-router';
import Meta from '../seo/Meta.jsx';
import { ldTrail, ldArticle } from '../seo/ld.js';
import Trail from '../components/ui/Trail.jsx';
import Glyph from '../components/ui/Glyph.jsx';
import { Callout } from '../components/ui/Tbd.jsx';
import QuoteStrip from '../components/ui/QuoteStrip.jsx';
import { GUIDES, getGuide } from '../data/guides.js';
import { getMaker } from '../data/fleet.js';
import Missing from './Missing.jsx';

const dateFr = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

function Block({ b: [kind, content] }) {
  if (kind === 'h2') return <h2>{content}</h2>;
  if (kind === 'list') return <ul>{content.map((li) => <li key={li}>{li}</li>)}</ul>;
  if (kind === 'alert') return <div style={{ margin: '1.5em 0' }}><Callout tone="signal" icon="alert"><p>{content}</p></Callout></div>;
  return <p>{content}</p>;
}

export default function GuidePage() {
  const { slug } = useParams();
  const g = getGuide(slug);
  if (!g) return <Missing />;
  const trail = [['Accueil', '/'], ['Guides', '/guides/'], [g.title, `/guides/${slug}/`]];
  const more = GUIDES.filter((x) => x.slug !== slug).slice(0, 3);

  return (
    <>
      <Meta title={g.title} description={g.excerpt} path={`/guides/${slug}/`} type="article" schema={[ldTrail(trail), ldArticle(g)]} />
      <header className="page-head">
        <div className="wrap">
          <Trail items={trail} />
          <span className="kicker" style={{ marginTop: 26 }}>{g.tag} · {g.minutes} min de lecture</span>
          <h1 style={{ marginTop: 0, maxWidth: '22ch', fontSize: 'clamp(2.2rem, 1.4rem + 3vw, 3.8rem)' }}>{g.title}</h1>
          <p className="mono" style={{ fontSize: '0.8rem', color: 'var(--muted)', margin: 0 }}>Publié le <time dateTime={g.date}>{dateFr(g.date)}</time></p>
        </div>
      </header>

      <div className="wrap article">
        <article className="article__body">
          <p className="intro" style={{ color: 'var(--text)' }}>{g.excerpt}</p>
          {g.body.map((b, i) => <Block key={i} b={b} />)}
          <h2>Batteries par constructeur</h2>
          <ul>
            {g.makers.map((m) => <li key={m}><Link to={`/batteries-hybrides/${m}/`}>Batterie hybride {getMaker(m)?.name}</Link></li>)}
          </ul>
        </article>
        <aside className="article__side" aria-label="Pour aller plus loin">
          <div className="aside-box" style={{ background: 'var(--graphite)', color: 'var(--on-dark)', borderColor: 'var(--graphite)' }}>
            <h2 style={{ color: '#fff', fontSize: '1.4rem' }}>Besoin d’un avis ?</h2>
            <p style={{ color: 'var(--on-dark-muted)', fontSize: '0.92rem' }}>Décrivez votre véhicule et vos symptômes : nous vous orientons vers la bonne solution.</p>
            <Link className="btn btn--signal btn--full" to="/devis/">Demander un devis</Link>
          </div>
          <div className="aside-box">
            <h2 style={{ fontSize: '1.2rem' }}>Autres guides</h2>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {more.map((x) => <li key={x.slug}><Link to={`/guides/${x.slug}/`}>{x.title}</Link></li>)}
            </ul>
          </div>
          <Link className="arrow-link" to="/trouver-ma-batterie/">Trouver ma batterie <Glyph name="arrow" size={16} /></Link>
        </aside>
      </div>
      <QuoteStrip />
    </>
  );
}
