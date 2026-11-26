import { Link } from 'react-router';
import Icon from './Icon.jsx';
import { SITE } from '../../data/site.js';

/** Bloc de conversion (devis / contact), réutilisé en bas de la plupart des pages. */
export default function CtaBand({
  title = 'Un doute sur votre batterie ?',
  text = 'Décrivez votre véhicule : nous vérifions la référence compatible avant toute commande.',
  vehicleQuery = '',
}) {
  const { phone, phoneDisplay } = SITE.contact;
  return (
    <section className="section--tight" aria-labelledby="cta-band-title">
      <div className="container">
        <div className="cta-band">
          <div>
            <span className="eyebrow">Une question ?</span>
            <h2 id="cta-band-title">{title}</h2>
            <p>{text}</p>
            <div className="cta-band__actions">
              <Link className="btn btn--volt" to={`/devis/${vehicleQuery}`}>
                Demander un devis <Icon name="arrowRight" size={18} />
              </Link>
              {phone ? (
                <a className="btn btn--ghost-light" href={`tel:${phone}`} data-track="phone_click">
                  <Icon name="phone" size={18} /> {phoneDisplay || phone}
                </a>
              ) : (
                <Link className="btn btn--ghost-light" to="/contact/">
                  <Icon name="mail" size={18} /> Nous écrire
                </Link>
              )}
            </div>
          </div>
          <ul className="cta-band__list">
            <li><Icon name="car" /> Marque, modèle et année du véhicule</li>
            <li><Icon name="document" /> Numéro VIN (case E de la carte grise)</li>
            <li><Icon name="battery" /> Référence de la batterie, si vous l’avez</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
