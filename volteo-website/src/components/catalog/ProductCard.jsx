import { Link } from 'react-router';
import BatteryVisual from './BatteryVisual.jsx';
import { Pending } from '../ui/Pending.jsx';
import { formatYears } from '../../data/vehicles.js';
import { formatPrice } from '../../lib/catalog.js';

export default function ProductCard({ product, headingLevel = 3 }) {
  const H = `h${headingLevel}`;
  const prices = product.offers.map((o) => o.price).filter((p) => typeof p === 'number');
  const voltage = product.specs.find((s) => s.label === 'Tension nominale')?.value;

  return (
    <article className="card product-card">
      <div className="product-card__media" aria-hidden="true">
        <BatteryVisual product={product} compact />
      </div>
      <div className="product-card__body">
        <span className="product-card__brand">{product.brandName}</span>
        <H className="product-card__title">
          <Link to={product.path}>{product.name}</Link>
        </H>
        <div className="product-card__tags">
          <span className="badge tnum">{formatYears(product.years)}</span>
          <span className="badge badge--chem">{product.chemistry}</span>
          {voltage && <span className="badge tnum">{voltage}</span>}
        </div>
        <div className="product-card__price">
          {prices.length ? (
            <span>
              À partir de <strong className="tnum">{formatPrice(Math.min(...prices))}</strong>
            </span>
          ) : (
            <>
              <span>Prix</span>
              <Pending>À compléter</Pending>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
