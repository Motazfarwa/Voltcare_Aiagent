import { Link } from 'react-router';
import Logo from '../ui/Logo.jsx';
import { Pending } from '../ui/Pending.jsx';
import { BRANDS } from '../../data/brands.js';
import { SITE } from '../../data/site.js';

export default function Footer() {
  const { phone, phoneDisplay, email, address } = SITE.contact;
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Logo inverted />
            <p>Batteries de traction pour véhicules hybrides, avec vérification de compatibilité avant chaque commande. Partout en France.</p>
          </div>

          <div>
            <p className="site-footer__title">Batteries par marque</p>
            <ul>
              {BRANDS.map((b) => (
                <li key={b.slug}>
                  <Link to={`/batterie-hybride/${b.slug}/`}>Batterie hybride {b.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="site-footer__title">Voltéo</p>
            <ul>
              <li><Link to="/batterie-hybride/">Catalogue</Link></li>
              <li><Link to="/services/">Nos services</Link></li>
              <li><Link to="/devis/">Demande de devis</Link></li>
              <li><Link to="/conseils/">Conseils</Link></li>
              <li><Link to="/faq/">Questions fréquentes</Link></li>
              <li><Link to="/a-propos/">À propos</Link></li>
            </ul>
          </div>

          <div>
            <p className="site-footer__title">Contact</p>
            <ul>
              <li>{phone ? <a href={`tel:${phone}`}>{phoneDisplay || phone}</a> : <Pending>Téléphone à compléter</Pending>}</li>
              <li>{email ? <a href={`mailto:${email}`}>{email}</a> : <Pending>E-mail à compléter</Pending>}</li>
              <li>{address ? `${address.street}, ${address.postalCode} ${address.city}` : <Pending>Adresse à compléter</Pending>}</li>
              <li><Link to="/contact/">Formulaire de contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} {SITE.name}. Les marques citées appartiennent à leurs propriétaires et servent uniquement à identifier les véhicules compatibles.</span>
          <span>
            <Link to="/mentions-legales/">Mentions légales</Link> · <Link to="/politique-de-confidentialite/">Confidentialité</Link> · <Link to="/cgv/">CGV</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
