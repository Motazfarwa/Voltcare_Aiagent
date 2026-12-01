import { Link } from 'react-router';
import Seo from '../seo/Seo.jsx';

export default function NotFound() {
  return (
    <>
      <Seo title="Page introuvable" description="La page demandée n’existe pas ou a été déplacée." path="/404/" noindex />
      <div className="container not-found">
        <span className="eyebrow">Erreur 404</span>
        <h1>Cette page est introuvable</h1>
        <p className="lead">Elle a peut-être été déplacée. Retrouvez votre batterie depuis le catalogue ou l’accueil.</p>
        <div className="not-found__actions">
          <Link className="btn btn--primary" to="/batterie-hybride/">Voir le catalogue</Link>
          <Link className="btn btn--secondary" to="/">Retour à l’accueil</Link>
        </div>
      </div>
    </>
  );
}
