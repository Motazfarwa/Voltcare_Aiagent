import { Link, useParams } from 'react-router';
import Meta from '../seo/Meta.jsx';
import { ldTrail, ldFaq } from '../seo/ld.js';
import PageHead from '../components/ui/PageHead.jsx';
import Glyph from '../components/ui/Glyph.jsx';
import { Tbd } from '../components/ui/Tbd.jsx';
import QA from '../components/ui/QA.jsx';
import QuoteStrip from '../components/ui/QuoteStrip.jsx';
import FinderBar from '../components/catalog/FinderBar.jsx';
import { MAKERS, getMaker, span } from '../data/fleet.js';
import { GUIDES } from '../data/guides.js';
import { faqPick } from '../data/faq.js';
import { quoteHref } from '../lib/finder.js';
import Missing from './Missing.jsx';

export default function MakerPage() {
  const { maker: slug } = useParams();
  const maker = getMaker(slug);
  if (!maker) return <Missing />;

  const trail = [['Accueil', '/'], ['Batteries hybrides', '/batteries-hybrides/'], [maker.name, `/batteries-hybrides/${slug}/`]];
  const faqs = [
    {
      id: `${slug}-choix`,
      q: `Réparer ou remplacer la batterie de ma ${maker.name} hybride ?`,
      a: `Tout dépend de l'état des modules de votre pack. Un diagnostic mesure chaque bloc : si seuls quelques modules ont décroché, la réparation de votre batterie ${maker.name} d'origine peut suffire ; sinon, un remplacement est proposé.`,
    },
    ...faqPick('identifier', 'habilitation', 'garantie'),
  ];
  const guides = GUIDES.filter((g) => g.makers.includes(slug)).slice(0, 3);
  const names = maker.models.slice(0, 3).map((m) => m.name).join(', ');

  return (
    <>
      <Meta
        title={`Batterie hybride ${maker.name} : réparation et remplacement`}
        description={`Batterie hybride ${maker.name} (${names}) : réparation de votre pack, batterie neuve ou reconditionnée, installation. Devis HYBRVOLT.`}
        path={`/batteries-hybrides/${slug}/`}
        schema={[ldTrail(trail), ldFaq(faqs)]}
      />
      <PageHead trail={trail} kicker={`${maker.models.length} modèles hybrides`} title={`Batterie hybride ${maker.name}`} intro={maker.blurb} dark />
      <FinderBar title={`Votre ${maker.name}`} presetMaker={slug} key={slug} />

      <section className="band" aria-labelledby="models-h">
        <div className="wrap">
          <span className="kicker">Modèles et packs</span>
          <h2 id="models-h">Les batteries {maker.name}</h2>
          <div className="table-scroll" style={{ marginTop: 24 }}>
            <table className="spec-table">
              <caption className="sr-only">Modèles {maker.name} hybrides, caractéristiques du pack et solutions</caption>
              <thead>
                <tr>
                  <th scope="col">Modèle</th>
                  <th scope="col">Génération</th>
                  <th scope="col">Années</th>
                  <th scope="col">Pack</th>
                  <th scope="col">Tarifs</th>
                  <th scope="col"><span className="sr-only">Accès</span></th>
                </tr>
              </thead>
              <tbody>
                {maker.models.map((m) => (
                  <tr key={m.slug}>
                    <th scope="row" style={{ fontWeight: 600, color: 'var(--graphite)', fontFamily: 'var(--body)' }}>
                      {m.pack ? <Link to={`/batteries-hybrides/${slug}/${m.slug}/`}>{maker.name} {m.name}</Link> : `${maker.name} ${m.name}`}
                    </th>
                    <td>{m.gen}</td>
                    <td className="num">{span(m.years)}</td>
                    <td>{m.pack ? `${m.pack.chem}${m.pack.volts ? ` · ${m.pack.volts}` : ''}` : <Tbd>à identifier</Tbd>}</td>
                    <td><Tbd /></td>
                    <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                      {m.pack ? (
                        <Link className="arrow-link" to={`/batteries-hybrides/${slug}/${m.slug}/`}>Fiche <Glyph name="arrow" size={14} /></Link>
                      ) : (
                        <Link className="arrow-link" to={quoteHref({ marque: slug, modele: m.slug })}>Étude <Glyph name="arrow" size={14} /></Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="band band--steel" aria-labelledby="mk-faq">
        <div className="wrap" style={{ maxWidth: 960 }}>
          <h2 id="mk-faq">Batteries {maker.name} : vos questions</h2>
          <QA items={faqs} />
        </div>
      </section>

      {guides.length > 0 && (
        <section className="band band--tight" aria-labelledby="mk-guides">
          <div className="wrap">
            <h2 id="mk-guides">À lire</h2>
            <div className="guide-index">
              {guides.map((g) => (
                <article className="guide-item" key={g.slug}>
                  <span className="guide-item__tag">{g.tag}</span>
                  <div><h3><Link to={`/guides/${g.slug}/`}>{g.title}</Link></h3><p>{g.excerpt}</p></div>
                  <span className="guide-item__time">{g.minutes} min</span>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <nav className="wrap" aria-label="Autres constructeurs" style={{ paddingBottom: 48, display: 'flex', flexWrap: 'wrap', gap: '8px 18px', fontSize: '0.92rem' }}>
        <strong>Autres constructeurs :</strong>
        {MAKERS.filter((m) => m.slug !== slug).map((m) => <Link key={m.slug} to={`/batteries-hybrides/${m.slug}/`}>Batterie hybride {m.name}</Link>)}
      </nav>

      <QuoteStrip title={`Votre batterie ${maker.name} faiblit ?`} href={quoteHref({ marque: slug })} />
    </>
  );
}
