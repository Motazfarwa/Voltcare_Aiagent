import { Link } from 'react-router';
import Seo from '../seo/Seo.jsx';
import { breadcrumbSchema } from '../seo/schema.js';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import Icon from '../components/ui/Icon.jsx';
import { Pending } from '../components/ui/Pending.jsx';
import CtaBand from '../components/ui/CtaBand.jsx';
import { SERVICES } from '../data/services.js';

const CRUMBS = [
  { label: 'Accueil', to: '/' },
  { label: 'Services', to: '/services/' },
];

export default function Services() {
  return (
    <>
      <Seo
        title="Remplacement de batterie hybride, diagnostic et devis"
        description="Vente de batteries hybrides, échange standard, diagnostic, remplacement par un professionnel habilité et devis personnalisé : découvrez les services Voltéo."
        path="/services/"
        jsonLd={[breadcrumbSchema(CRUMBS)]}
      />

      <div className="container page-hero">
        <Breadcrumbs items={CRUMBS} />
        <h1>Nos services autour de la batterie hybride</h1>
        <p className="lead">De l’identification de la pièce jusqu’à sa pose, voici comment Voltéo vous accompagne. Certains services sont en cours de mise en place.</p>
      </div>

      <section className="container" style={{ paddingBottom: 'clamp(48px, 7vw, 96px)' }}>
        <div className="grid grid--3">
          {SERVICES.map((s) => (
            <article className="card service-card" key={s.slug} id={s.slug}>
              <div className="service-card__head">
                <span className="icon-chip"><Icon name={s.icon} size={22} /></span>
                {!s.confirmed && <Pending>Service à confirmer</Pending>}
              </div>
              <h2>{s.title}</h2>
              <p>{s.summary}</p>
              <ul>
                {s.details.map((d) => (
                  <li key={d}><Icon name="check" size={14} /> {d}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="card" style={{ marginTop: 32, padding: 'clamp(22px, 3vw, 32px)' }}>
          <h2 style={{ fontSize: 'var(--fs-xl)' }}>Pourquoi un professionnel habilité ?</h2>
          <p style={{ color: 'var(--muted)', maxWidth: '75ch' }}>
            Une batterie de traction fonctionne à plusieurs centaines de volts. Son remplacement impose de mettre le circuit haute tension hors service
            selon une procédure stricte, avec un équipement de protection adapté. C’est une intervention réservée aux techniciens formés et habilités.
          </p>
          <Link className="link-arrow" to="/conseils/remplacement-batterie-hybride-etapes/">
            Les étapes d’un remplacement <Icon name="arrowRight" size={16} />
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
