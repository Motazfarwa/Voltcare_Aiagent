import { Link } from 'react-router';
import Seo from '../seo/Seo.jsx';
import { breadcrumbSchema } from '../seo/schema.js';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import Icon from '../components/ui/Icon.jsx';
import { Value } from '../components/ui/Pending.jsx';
import ContactForm from '../components/forms/ContactForm.jsx';
import { SITE } from '../data/site.js';

const CRUMBS = [
  { label: 'Accueil', to: '/' },
  { label: 'Contact', to: '/contact/' },
];

export default function Contact() {
  const { phone, phoneDisplay, email, address, hours } = SITE.contact;
  return (
    <>
      <Seo
        title="Contacter Voltéo"
        description="Une question sur une batterie hybride, une compatibilité ou une commande ? Contactez Voltéo par formulaire. Réponse personnalisée."
        path="/contact/"
        jsonLd={[breadcrumbSchema(CRUMBS)]}
      />

      <div className="container page-hero">
        <Breadcrumbs items={CRUMBS} />
        <h1>Nous contacter</h1>
        <p className="lead">
          Pour une demande de prix, utilisez plutôt le <Link to="/devis/">formulaire de devis</Link> : il rassemble toutes les informations utiles sur
          votre véhicule.
        </p>
      </div>

      <section className="container" style={{ paddingBottom: 'clamp(48px, 7vw, 96px)' }}>
        <div className="contact-layout">
          <div className="card">
            <h2 style={{ fontSize: 'var(--fs-xl)' }}>Écrivez-nous</h2>
            <ContactForm />
          </div>
          <aside className="contact-aside">
            <div className="card">
              <h2 style={{ fontSize: '1.05rem' }}>Coordonnées</h2>
              <div className="contact-line">
                <span className="icon-chip"><Icon name="phone" /></span>
                <div><strong>Téléphone</strong>{phone ? <a href={`tel:${phone}`} data-track="phone_click">{phoneDisplay || phone}</a> : <Value value={null} />}</div>
              </div>
              <div className="contact-line">
                <span className="icon-chip"><Icon name="mail" /></span>
                <div><strong>E-mail</strong>{email ? <a href={`mailto:${email}`}>{email}</a> : <Value value={null} />}</div>
              </div>
              <div className="contact-line">
                <span className="icon-chip"><Icon name="pin" /></span>
                <div><strong>Adresse</strong><Value value={address && `${address.street}, ${address.postalCode} ${address.city}`} /></div>
              </div>
              <div className="contact-line">
                <span className="icon-chip"><Icon name="clock" /></span>
                <div><strong>Horaires</strong><Value value={hours} /></div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
