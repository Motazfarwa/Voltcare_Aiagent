import Meta from '../../seo/Meta.jsx';
import { ldTrail } from '../../seo/ld.js';
import PageHead from '../../components/ui/PageHead.jsx';
import { Callout, Val } from '../../components/ui/Tbd.jsx';

/** Gabarit commun aux pages légales HYBRVOLT. */
export default function LegalPage({ title, metaTitle, description, path, children }) {
  const trail = [['Accueil', '/'], [title, path]];
  return (
    <>
      <Meta title={metaTitle || title} description={description} path={path} schema={[ldTrail(trail)]} />
      <PageHead trail={trail} title={title} />
      <div className="wrap legal">
        <Callout tone="tbd">
          <p>Modèle à compléter avec les informations de HYBRVOLT et à faire valider par un professionnel du droit avant publication.</p>
        </Callout>
        {children}
      </div>
    </>
  );
}

export function Facts({ rows }) {
  return (
    <dl className="coords" style={{ marginBottom: '1.2em' }}>
      {rows.map(([k, v]) => (
        <div key={k}><dt>{k}</dt><dd><Val v={v} /></dd></div>
      ))}
    </dl>
  );
}
