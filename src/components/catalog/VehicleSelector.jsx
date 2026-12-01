import { useId, useState } from 'react';
import { Link } from 'react-router';
import Icon from '../ui/Icon.jsx';
import { BRANDS } from '../../data/brands.js';
import { vehiclesByBrand, yearsFor, formatYears } from '../../data/vehicles.js';
import { matchVehicle } from '../../lib/catalog.js';
import { trackEvent } from '../../lib/leads.js';

export const quoteQuery = ({ brand, vehicle, year, product }) => {
  const p = new URLSearchParams();
  if (brand) p.set('marque', brand);
  if (vehicle) p.set('vehicule', vehicle);
  if (year) p.set('annee', year);
  if (product) p.set('produit', product);
  const s = p.toString();
  return s ? `?${s}` : '';
};

/**
 * Sélecteur guidé en 3 étapes : marque → modèle → année.
 * N'affirme jamais une compatibilité : il oriente vers la fiche correspondante
 * ou vers une demande de devis.
 */
export default function VehicleSelector({ defaultBrand = '', variant = 'hero', headingLevel = 2 }) {
  const id = useId();
  const H = `h${headingLevel}`;
  const [brand, setBrand] = useState(defaultBrand);
  const [vehicleId, setVehicleId] = useState('');
  const [year, setYear] = useState('');

  const vehicles = brand ? vehiclesByBrand(brand) : [];
  const { vehicle, product } = matchVehicle(vehicleId, year);
  const years = vehicle ? yearsFor(vehicle) : [];
  const done = Boolean(vehicle && year);

  const onBrand = (e) => {
    setBrand(e.target.value);
    setVehicleId('');
    setYear('');
  };
  const onVehicle = (e) => {
    setVehicleId(e.target.value);
    setYear('');
  };
  const onYear = (e) => {
    setYear(e.target.value);
    if (e.target.value) trackEvent('vehicle_selected', { vehicle: vehicleId, year: e.target.value });
  };

  return (
    <div className={`selector${variant === 'inline' ? ' selector--inline' : ''}`} id={variant === 'hero' ? 'selecteur' : undefined}>
      <H className="selector__title">
        <Icon name="car" /> Trouver ma batterie
      </H>
      <p className="selector__sub">Trois choix suffisent pour accéder à la bonne fiche.</p>

      <div className="selector__steps">
        <div className={`selector__step${brand ? ' is-done' : ''}`}>
          <span className="selector__num" aria-hidden="true">{brand ? <Icon name="check" size={14} strokeWidth={3} /> : 1}</span>
          <label className="visually-hidden" htmlFor={`${id}-brand`}>Marque du véhicule</label>
          <select id={`${id}-brand`} className="select" value={brand} onChange={onBrand}>
            <option value="">Marque du véhicule</option>
            {BRANDS.map((b) => (
              <option key={b.slug} value={b.slug}>{b.name}</option>
            ))}
          </select>
        </div>

        <div className={`selector__step${vehicleId ? ' is-done' : ''}`}>
          <span className="selector__num" aria-hidden="true">{vehicleId ? <Icon name="check" size={14} strokeWidth={3} /> : 2}</span>
          <label className="visually-hidden" htmlFor={`${id}-model`}>Modèle</label>
          <select id={`${id}-model`} className="select" value={vehicleId} onChange={onVehicle} disabled={!brand}>
            <option value="">{brand ? 'Modèle' : 'Choisissez d’abord la marque'}</option>
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name} ({formatYears(v.years)})
              </option>
            ))}
          </select>
        </div>

        <div className={`selector__step${year ? ' is-done' : ''}`}>
          <span className="selector__num" aria-hidden="true">{year ? <Icon name="check" size={14} strokeWidth={3} /> : 3}</span>
          <label className="visually-hidden" htmlFor={`${id}-year`}>Année</label>
          <select id={`${id}-year`} className="select" value={year} onChange={onYear} disabled={!vehicle}>
            <option value="">{vehicle ? 'Année de mise en circulation' : 'Puis le modèle'}</option>
            {years.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
      </div>

      {done && (
        <div className="selector__result" aria-live="polite">
          {product ? (
            <>
              <h3>{product.name}</h3>
              <p>
                Fiche correspondant à votre {vehicle.name} de {year}. La compatibilité exacte est confirmée sur la référence de votre batterie avant
                toute commande.
              </p>
              <div className="selector__actions">
                <Link className="btn btn--primary btn--sm" to={product.path}>
                  Voir la fiche <Icon name="arrowRight" size={16} />
                </Link>
                <Link className="btn btn--secondary btn--sm" to={`/devis/${quoteQuery({ brand, vehicle: vehicleId, year, product: product.slug })}`}>
                  Demander un devis
                </Link>
              </div>
            </>
          ) : (
            <>
              <h3>Pas encore de fiche pour ce véhicule</h3>
              <p>Décrivez-nous votre {vehicle.name} : nous recherchons la batterie adaptée et revenons vers vous avec une proposition.</p>
              <div className="selector__actions">
                <Link className="btn btn--primary btn--sm" to={`/devis/${quoteQuery({ brand, vehicle: vehicleId, year })}`}>
                  Demander un devis <Icon name="arrowRight" size={16} />
                </Link>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
