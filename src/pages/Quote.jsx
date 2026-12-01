import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import Meta from '../seo/Meta.jsx';
import { ldTrail } from '../seo/ld.js';
import PageHead from '../components/ui/PageHead.jsx';
import QuoteWizard from '../components/forms/QuoteWizard.jsx';

const TRAIL = [['Accueil', '/'], ['Demande de devis', '/devis/']];

export default function Quote() {
  const [params] = useSearchParams();
  const [preset, setPreset] = useState(null);
  // Paramètres appliqués après le montage (cohérence avec le HTML pré-rendu).
  useEffect(() => setPreset(Object.fromEntries(params.entries())), [params]);

  return (
    <>
      <Meta
        title="Devis batterie hybride : achat, réparation, remplacement"
        description="Demandez votre devis HYBRVOLT en 4 étapes : besoin, véhicule, coordonnées, récapitulatif. Achat de batterie hybride, réparation, remplacement avec installation."
        path="/devis/"
        schema={[ldTrail(TRAIL)]}
      />
      <PageHead trail={TRAIL} kicker="4 étapes · environ 2 minutes" title="Votre demande de devis" />

      <section className="wrap wizard" style={{ paddingBlock: '32px clamp(48px, 7vw, 96px)' }}>
        <QuoteWizard preset={preset} />
        <aside style={{ display: 'grid', gap: 16 }}>
          <div className="aside-box">
            <h3>Ensuite</h3>
            <ol>
              <li>Nous vérifions la référence de votre pack.</li>
              <li>Nous vous proposons la solution adaptée : réparation, pack neuf ou reconditionné.</li>
              <li>Vous recevez une proposition détaillée : pièce, pose, délais.</li>
            </ol>
          </div>
          <div className="aside-box">
            <h3>Le VIN, c’est quoi ?</h3>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--muted)' }}>Le numéro d’identification du véhicule : 17 caractères en case <strong>E</strong> de la carte grise. Il nous permet d’identifier le pack d’origine.</p>
          </div>
        </aside>
      </section>
    </>
  );
}
