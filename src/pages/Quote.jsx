import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import Seo from '../seo/Seo.jsx';
import { breadcrumbSchema } from '../seo/schema.js';
import Breadcrumbs from '../components/ui/Breadcrumbs.jsx';
import Icon from '../components/ui/Icon.jsx';
import QuoteForm from '../components/forms/QuoteForm.jsx';

const CRUMBS = [
  { label: 'Accueil', to: '/' },
  { label: 'Demande de devis', to: '/devis/' },
];

export default function Quote() {
  const [params] = useSearchParams();
  const [prefill, setPrefill] = useState(null);

  // Pré-remplissage appliqué après le montage (cohérence avec le HTML pré-rendu).
  useEffect(() => {
    setPrefill(Object.fromEntries(params.entries()));
  }, [params]);

  return (
    <>
      <Seo
        title="Devis batterie hybride en ligne"
        description="Demandez un devis pour la batterie hybride de votre véhicule : marque, modèle, année et immatriculation. Compatibilité vérifiée avant toute commande."
        path="/devis/"
        jsonLd={[breadcrumbSchema(CRUMBS)]}
      />

      <div className="container page-hero">
        <Breadcrumbs items={CRUMBS} />
        <h1>Demande de devis batterie hybride</h1>
        <p className="lead">Deux minutes suffisent. Plus votre description est précise, plus notre réponse sera rapide et juste.</p>
      </div>

      <section className="container" style={{ paddingBottom: 'clamp(48px, 7vw, 96px)' }}>
        <div className="contact-layout">
          <div className="card">
            <QuoteForm prefill={prefill} />
          </div>
          <aside className="contact-aside">
            <div className="card">
              <h2 style={{ fontSize: '1.05rem' }}>Ce qui se passe ensuite</h2>
              {[
                ['document', 'Nous étudions votre demande', 'Votre véhicule et les symptômes décrits.'],
                ['search', 'Nous vérifions la compatibilité', 'À partir de l’immatriculation ou du VIN.'],
                ['euro', 'Vous recevez une proposition', 'Options, prix, garantie et modalités.'],
              ].map(([icon, t, d]) => (
                <div className="contact-line" key={t}>
                  <span className="icon-chip"><Icon name={icon} /></span>
                  <div><strong>{t}</strong><span style={{ fontSize: 'var(--fs-sm)', color: 'var(--muted)' }}>{d}</span></div>
                </div>
              ))}
            </div>
            <div className="card">
              <h2 style={{ fontSize: '1.05rem' }}>Où trouver ces informations ?</h2>
              <p style={{ margin: 0, fontSize: 'var(--fs-sm)', color: 'var(--muted)' }}>
                Sur la carte grise : l’immatriculation figure en case <strong>A</strong>, le numéro VIN (17 caractères) en case <strong>E</strong>.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
