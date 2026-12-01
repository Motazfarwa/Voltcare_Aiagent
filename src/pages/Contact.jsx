import { Link } from 'react-router';
import Meta from '../seo/Meta.jsx';
import { ldTrail } from '../seo/ld.js';
import PageHead from '../components/ui/PageHead.jsx';
import { Val } from '../components/ui/Tbd.jsx';
import ContactForm from '../components/forms/ContactForm.jsx';
import { COMPANY } from '../data/company.js';

const TRAIL = [['Accueil', '/'], ['Contact', '/contact/']];

export default function Contact() {
  const c = COMPANY.contact;
  return (
    <>
      <Meta
        title="Contacter HYBRVOLT"
        description="Une question technique, une compatibilité de batterie hybride, le suivi d’une demande ? Écrivez à HYBRVOLT."
        path="/contact/"
        schema={[ldTrail(TRAIL)]}
      />
      <PageHead trail={TRAIL} title="Contact" intro={<>Pour un prix ou une intervention, le <Link to="/devis/">formulaire de devis</Link> est plus rapide : il réunit toutes les informations utiles.</>} />
      <div className="wrap contact">
        <section aria-labelledby="cf-h">
          <h2 id="cf-h" style={{ fontSize: '1.9rem' }}>Écrire à HYBRVOLT</h2>
          <ContactForm />
        </section>
        <aside aria-labelledby="co-h">
          <h2 id="co-h" style={{ fontSize: '1.5rem' }}>Coordonnées</h2>
          <dl className="coords">
            <div><dt>Téléphone</dt><dd>{c.phone ? <a href={`tel:${c.phone}`} data-track="call_click">{c.phoneLabel || c.phone}</a> : <Val v={null} />}</dd></div>
            <div><dt>E-mail</dt><dd>{c.email ? <a href={`mailto:${c.email}`}>{c.email}</a> : <Val v={null} />}</dd></div>
            <div><dt>Atelier</dt><dd><Val v={c.workshop && `${c.workshop.street}, ${c.workshop.postalCode} ${c.workshop.city}`} /></dd></div>
            <div><dt>Horaires</dt><dd><Val v={c.hours} /></dd></div>
            <div><dt>Zone</dt><dd>{COMPANY.area}</dd></div>
          </dl>
        </aside>
      </div>
    </>
  );
}
