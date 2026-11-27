import { Link } from 'react-router';
import Glyph from './Glyph.jsx';
import { COMPANY } from '../../data/company.js';

/** Bandeau de conversion orange (devis + appel), en bas de la plupart des pages. */
export default function QuoteStrip({ title = 'Un pack à réparer ou à remplacer ?', text = 'Décrivez le véhicule et le symptôme : nous identifions la batterie et la solution adaptée avant tout engagement.', href = '/devis/' }) {
  const { phone, phoneLabel } = COMPANY.contact;
  return (
    <section className="quote-strip" aria-labelledby="qs-title">
      <div className="wrap">
        <div>
          <h2 id="qs-title">{title}</h2>
          <p>{text}</p>
        </div>
        <div className="quote-strip__actions">
          <Link className="btn btn--dark" to={href}>
            Lancer ma demande <Glyph name="arrow" size={18} />
          </Link>
          {phone ? (
            <a className="btn btn--line" href={`tel:${phone}`} data-track="call_click">
              <Glyph name="phone" size={18} /> {phoneLabel || phone}
            </a>
          ) : (
            <Link className="btn btn--line" to="/contact/">
              <Glyph name="mail" size={18} /> Écrire
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
