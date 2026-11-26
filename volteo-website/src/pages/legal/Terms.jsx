import LegalLayout, { InfoList } from './LegalLayout.jsx';
import { SITE } from '../../data/site.js';

export default function Terms() {
  const c = SITE.commerce;
  return (
    <LegalLayout
      title="Conditions générales de vente"
      seoTitle="Conditions générales de vente (CGV)"
      description="Conditions générales de vente Voltéo : commande, prix, paiement, livraison, rétractation, garanties."
      path="/cgv/"
    >
      <h2>1. Objet</h2>
      <p>
        Les présentes conditions régissent les ventes de batteries hybrides et services associés conclues entre {SITE.name} et ses clients via le site
        ou à la suite d’un devis.
      </p>

      <h2>2. Vendeur</h2>
      <InfoList
        items={[
          ['Dénomination', SITE.legal.companyName],
          ['SIRET', SITE.legal.siret],
          ['Siège social', SITE.legal.headOffice],
        ]}
      />

      <h2>3. Produits et compatibilité</h2>
      <p>
        Les caractéristiques des produits sont présentées sur chaque fiche. La compatibilité avec le véhicule du client est confirmée avant la commande, à
        partir de la référence de la batterie d’origine ou du numéro VIN communiqué par le client.
      </p>

      <h2>4. Prix</h2>
      <p>Les prix sont indiqués en euros toutes taxes comprises. Conditions de consigne et de reprise de l’ancienne batterie :</p>
      <InfoList items={[['Reprise / consigne', c.exchange]]} />

      <h2>5. Commande et paiement</h2>
      <InfoList items={[['Moyens de paiement', c.payment]]} />

      <h2>6. Livraison et retrait</h2>
      <InfoList
        items={[
          ['Livraison', c.delivery],
          ['Retrait', c.pickup],
        ]}
      />

      <h2>7. Droit de rétractation</h2>
      <p>
        Le consommateur dispose en principe d’un délai de quatorze jours pour exercer son droit de rétractation, conformément aux articles L221-18 et
        suivants du Code de la consommation. Modalités pratiques (retour du produit, frais) à compléter.
      </p>

      <h2>8. Garanties</h2>
      <p>
        Les produits bénéficient de la garantie légale de conformité (articles L217-3 et suivants du Code de la consommation) et de la garantie des vices
        cachés (articles 1641 et suivants du Code civil). Garanties commerciales propres à chaque type de batterie :
      </p>
      <InfoList
        items={[
          ['Batterie reconditionnée', null],
          ['Batterie neuve', null],
        ]}
      />

      <h2>9. Pose</h2>
      <InfoList items={[['Conditions de pose', c.fitting]]} />

      <h2>10. Médiation et litiges</h2>
      <p>En cas de litige, le consommateur peut recourir gratuitement à un médiateur de la consommation :</p>
      <InfoList items={[['Médiateur', SITE.legal.mediator]]} />
    </LegalLayout>
  );
}
