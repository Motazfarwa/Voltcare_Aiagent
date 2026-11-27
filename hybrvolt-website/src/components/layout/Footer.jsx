import { Link } from 'react-router';
import Logo from '../ui/Logo.jsx';
import { Val } from '../ui/Tbd.jsx';
import { MAKERS } from '../../data/fleet.js';
import { COMPANY } from '../../data/company.js';

export default function Footer() {
  const c = COMPANY.contact;
  return (
    <footer className="foot">
      <div className="stripe" aria-hidden="true" />
      <div className="wrap foot__top">
        <div className="foot__brand">
          <Logo dark />
          <p>Vente, réparation, reconditionnement et remplacement de batteries de véhicules hybrides, partout en France.</p>
        </div>
        <div>
          <h4>Batteries</h4>
          <ul>
            {MAKERS.map((m) => (
              <li key={m.slug}><Link to={`/batteries-hybrides/${m.slug}/`}>Batterie hybride {m.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            <li><Link to="/reparation-batterie-hybride/">Réparation de batterie hybride</Link></li>
            <li><Link to="/remplacement-batterie-hybride/">Remplacement et installation</Link></li>
            <li><Link to="/diagnostic-batterie-hybride/">Diagnostic</Link></li>
            <li><Link to="/trouver-ma-batterie/">Trouver ma batterie</Link></li>
            <li><Link to="/devis/">Demande de devis</Link></li>
            <li><Link to="/guides/">Guides techniques</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>{c.phone ? <a href={`tel:${c.phone}`}>{c.phoneLabel || c.phone}</a> : <Val v={null}>Téléphone à renseigner</Val>}</li>
            <li>{c.email ? <a href={`mailto:${c.email}`}>{c.email}</a> : <Val v={null}>E-mail à renseigner</Val>}</li>
            <li><Val v={c.workshop && `${c.workshop.street}, ${c.workshop.postalCode} ${c.workshop.city}`}>Atelier à renseigner</Val></li>
            <li><Link to="/contact/">Nous écrire</Link></li>
            <li><Link to="/a-propos/">À propos</Link></li>
            <li><Link to="/faq/">FAQ</Link></li>
          </ul>
        </div>
      </div>
      <div className="wrap foot__bottom">
        <span>© {new Date().getFullYear()} HYBRVOLT · Les marques automobiles citées appartiennent à leurs propriétaires et servent uniquement à identifier les véhicules.</span>
        <span>
          <Link to="/mentions-legales/">Mentions légales</Link> · <Link to="/confidentialite/">Confidentialité</Link> · <Link to="/cgv/">CGV</Link>
        </span>
      </div>
    </footer>
  );
}
