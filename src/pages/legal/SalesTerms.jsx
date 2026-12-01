import LegalPage, { Facts } from './LegalPage.jsx';
import { COMPANY } from '../../data/company.js';

export default function SalesTerms() {
  const t = COMPANY.terms;
  return (
    <LegalPage
      title="Conditions générales de vente et de prestation"
      metaTitle="CGV : vente, réparation et installation"
      description="Conditions générales HYBRVOLT : vente de batteries hybrides, réparation, installation, prix, paiement, livraison, rétractation et garanties."
      path="/cgv/"
    >
      <h2>1. Champ d’application</h2>
      <p>Ces conditions s’appliquent à la vente de batteries hybrides et aux prestations de réparation, de diagnostic et d’installation réalisées par HYBRVOLT.</p>
      <Facts rows={[['Prestataire', COMPANY.legal.companyName], ['SIREN', COMPANY.legal.siren], ['Siège', COMPANY.legal.headOffice]]} />

      <h2>2. Identification de la pièce</h2>
      <p>Avant toute commande ou intervention, la compatibilité est vérifiée à partir du VIN ou de la référence de la batterie d’origine communiqués par le client.</p>

      <h2>3. Prix et devis</h2>
      <p>Les prix sont exprimés en euros TTC. Les réparations et installations font l’objet d’un devis préalable.</p>
      <Facts rows={[['Reprise / consigne de l’ancienne batterie', t.coreReturn]]} />

      <h2>4. Paiement</h2>
      <Facts rows={[['Moyens de paiement', t.payment]]} />

      <h2>5. Livraison, dépôt et installation</h2>
      <Facts rows={[['Livraison des batteries', t.shipping], ['Acheminement pour réparation', t.repairLogistics], ['Installation', t.installation], ['Délai de réparation', t.repairLeadTime]]} />

      <h2>6. Droit de rétractation</h2>
      <p>Pour les ventes à distance, le consommateur dispose en principe de quatorze jours (articles L221-18 et suivants du Code de la consommation). Exceptions et modalités de retour à préciser, notamment pour les prestations pleinement exécutées.</p>

      <h2>7. Garanties</h2>
      <p>S’appliquent la garantie légale de conformité (articles L217-3 et suivants du Code de la consommation) et la garantie des vices cachés (articles 1641 et suivants du Code civil). Garanties commerciales :</p>
      <Facts rows={[['Batterie neuve', null], ['Batterie reconditionnée', null], ['Réparation', null], ['Installation', null]]} />

      <h2>8. Médiation</h2>
      <Facts rows={[['Médiateur de la consommation', COMPANY.legal.mediator]]} />
    </LegalPage>
  );
}
