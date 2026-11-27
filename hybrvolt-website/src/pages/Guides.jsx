import { Link } from 'react-router';
import Meta from '../seo/Meta.jsx';
import { ldTrail } from '../seo/ld.js';
import PageHead from '../components/ui/PageHead.jsx';
import QuoteStrip from '../components/ui/QuoteStrip.jsx';
import { GUIDES } from '../data/guides.js';

const TRAIL = [['Accueil', '/'], ['Guides', '/guides/']];

export default function Guides() {
  return (
    <>
      <Meta
        title="Guides batterie hybride : réparation, diagnostic, entretien"
        description="Guides techniques HYBRVOLT : réparer ou remplacer une batterie hybride, reconditionnement, voyant du système hybride, entretien, NiMH ou lithium-ion."
        path="/guides/"
        schema={[ldTrail(TRAIL)]}
      />
      <PageHead trail={TRAIL} kicker={`${GUIDES.length} guides techniques`} title="Guides batterie hybride" intro="Des explications d’atelier, sans jargon inutile, pour comprendre votre batterie et décider en connaissance de cause." />
      <section className="wrap" style={{ paddingBlock: '24px clamp(48px, 7vw, 96px)' }}>
        <div className="guide-index">
          {GUIDES.map((g) => (
            <article className="guide-item" key={g.slug}>
              <span className="guide-item__tag">{g.tag}</span>
              <div>
                <h2><Link to={`/guides/${g.slug}/`}>{g.title}</Link></h2>
                <p>{g.excerpt}</p>
              </div>
              <span className="guide-item__time">{g.minutes} min</span>
            </article>
          ))}
        </div>
      </section>
      <QuoteStrip />
    </>
  );
}
