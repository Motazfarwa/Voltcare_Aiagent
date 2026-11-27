import Meta from '../seo/Meta.jsx';
import { ldTrail, ldFaq } from '../seo/ld.js';
import PageHead from '../components/ui/PageHead.jsx';
import QA from '../components/ui/QA.jsx';
import QuoteStrip from '../components/ui/QuoteStrip.jsx';
import { FAQ } from '../data/faq.js';

const TRAIL = [['Accueil', '/'], ['FAQ', '/faq/']];

export default function Faq() {
  const topics = [...new Set(FAQ.map((f) => f.topic))];
  return (
    <>
      <Meta
        title="FAQ batterie hybride : réparation, compatibilité, installation"
        description="Réparer ou remplacer une batterie hybride, reconditionnement, identification du pack, installation habilitée, garantie : les réponses de HYBRVOLT."
        path="/faq/"
        schema={[ldTrail(TRAIL), ldFaq(FAQ)]}
      />
      <PageHead trail={TRAIL} kicker={`${FAQ.length} questions`} title="Questions fréquentes" />
      <section className="wrap" style={{ maxWidth: 1000, paddingBlock: '32px clamp(48px, 7vw, 96px)' }}>
        <nav className="chips" aria-label="Thèmes" style={{ marginTop: 0 }}>
          {topics.map((t) => <a key={t} className="chip" href={`#${t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')}`} style={{ textDecoration: 'none' }}>{t}</a>)}
        </nav>
        {topics.map((t) => (
          <div key={t} id={t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')} style={{ marginTop: 36 }}>
            <h2 style={{ fontSize: '1.8rem' }}>{t}</h2>
            <QA items={FAQ.filter((f) => f.topic === t)} />
          </div>
        ))}
      </section>
      <QuoteStrip title="Votre question n’y est pas ?" />
    </>
  );
}
