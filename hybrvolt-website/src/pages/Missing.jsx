import { Link } from 'react-router';
import Meta from '../seo/Meta.jsx';

export default function Missing() {
  return (
    <>
      <Meta title="Page introuvable" description="Cette page n’existe pas ou a été déplacée." path="/404/" noindex />
      <section className="wrap lost">
        <span className="kicker lost__code">Erreur 404 · circuit ouvert</span>
        <h1>Page introuvable</h1>
        <p className="intro">Le lien est peut-être ancien. Repartez du catalogue ou de la recherche par véhicule.</p>
        <div className="hero__actions">
          <Link className="btn btn--signal" to="/batteries-hybrides/">Catalogue</Link>
          <Link className="btn btn--line" to="/trouver-ma-batterie/">Trouver ma batterie</Link>
          <Link className="btn btn--line" to="/">Accueil</Link>
        </div>
      </section>
    </>
  );
}
