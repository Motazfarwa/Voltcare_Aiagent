import Seo from '../seo/Seo.jsx';
import { breadcrumbSchema, faqSchema } from '../seo/schema.js';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import FaqList from '../components/ui/FaqList.jsx';
import CtaBand from '../components/ui/CtaBand.jsx';
import { FAQ } from '../data/faq.js';

const CRUMBS = [
  { label: 'Accueil', to: '/' },
  { label: 'FAQ', to: '/faq/' },
];

export default function FaqPage() {
  const groups = FAQ.reduce((acc, f) => {
    (acc[f.category] ||= []).push(f);
    return acc;
  }, {});

  return (
    <>
      <Seo
        title="FAQ batterie hybride : compatibilité, prix, garantie, pose"
        description="Batterie hybride : trouver la bonne référence, reconnaître une batterie usée, choisir entre neuf et reconditionné, faire poser la batterie. Nos réponses."
        path="/faq/"
        jsonLd={[breadcrumbSchema(CRUMBS), faqSchema(FAQ)]}
      />

      <div className="container page-hero" style={{ maxWidth: 880 }}>
        <Breadcrumbs items={CRUMBS} />
        <h1>Questions fréquentes</h1>
        <p className="lead">Les réponses aux questions que l’on se pose avant de remplacer une batterie hybride.</p>
      </div>

      <section className="container" style={{ maxWidth: 880, paddingBottom: 'clamp(48px, 7vw, 96px)' }}>
        {Object.entries(groups).map(([cat, items]) => (
          <div key={cat} style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 'var(--fs-xl)' }}>{cat}</h2>
            <FaqList items={items} />
          </div>
        ))}
      </section>

      <CtaBand title="Vous n’avez pas trouvé votre réponse ?" />
    </>
  );
}
