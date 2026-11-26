import { Link } from 'react-router';
import { BRANDS } from '../../data/brands.js';
import { productsByBrand } from '../../data/products.js';
import { vehiclesByBrand } from '../../data/vehicles.js';

/** Grille de choix de marque : premier réflexe du client, comme sur le site de référence. */
export default function BrandGrid() {
  return (
    <div className="grid grid--4 brand-grid">
      {BRANDS.map((b) => {
        const fiches = productsByBrand(b.slug).length;
        const models = vehiclesByBrand(b.slug).length;
        return (
          <Link key={b.slug} to={`/batterie-hybride/${b.slug}/`} className="card brand-card">
            <span className="brand-card__mark" aria-hidden="true">{b.name.slice(0, 2).toUpperCase()}</span>
            <span className="brand-card__name">{b.name}</span>
            <span className="brand-card__meta">
              {fiches} fiche{fiches > 1 ? 's' : ''} batterie · {models} modèle{models > 1 ? 's' : ''}
            </span>
            <span className="brand-card__go">Voir les batteries {b.name} →</span>
          </Link>
        );
      })}
    </div>
  );
}
