import Seo from '../../seo/Seo.jsx';
import { breadcrumbSchema } from '../../seo/schema.js';
import Breadcrumbs from '../../components/ui/Breadcrumbs.jsx';
import { Notice, Value } from '../../components/ui/Pending.jsx';

/** Gabarit commun aux pages légales. */
export default function LegalLayout({ title, seoTitle, description, path, children }) {
  const crumbs = [
    { label: 'Accueil', to: '/' },
    { label: title, to: path },
  ];
  return (
    <>
      <Seo title={seoTitle || title} description={description} path={path} jsonLd={[breadcrumbSchema(crumbs)]} />
      <div className="container page-hero">
        <Breadcrumbs items={crumbs} />
        <h1>{title}</h1>
      </div>
      <div className="container" style={{ paddingBottom: 'clamp(48px, 7vw, 96px)' }}>
        <div className="legal">
          <Notice>
            <p>
              Modèle de document à compléter avec les informations de l’entreprise et à faire valider par un professionnel du droit avant mise en ligne.
            </p>
          </Notice>
          {children}
        </div>
      </div>
    </>
  );
}

export function InfoList({ items }) {
  return (
    <dl>
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd><Value value={value} /></dd>
        </div>
      ))}
    </dl>
  );
}
