import LegalPage, { Facts } from './LegalPage.jsx';
import { COMPANY } from '../../data/company.js';

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Politique de confidentialité"
      description="Données collectées par HYBRVOLT, finalités, durées de conservation, cookies et droits RGPD."
      path="/confidentialite/"
    >
      <h2>Responsable du traitement</h2>
      <Facts rows={[['Société', COMPANY.legal.companyName], ['Contact données personnelles', COMPANY.contact.email]]} />

      <h2>Données traitées</h2>
      <ul>
        <li>Identité et coordonnées : nom, téléphone, e-mail, code postal.</li>
        <li>Véhicule : marque, modèle, année, kilométrage, numéro VIN, référence de batterie, symptômes décrits.</li>
        <li>Contenu de vos messages.</li>
        <li>Données de navigation et de mesure d’audience, uniquement avec votre consentement.</li>
      </ul>

      <h2>Finalités et bases légales</h2>
      <ul>
        <li>Étudier vos demandes de devis, de réparation ou d’installation : mesures précontractuelles.</li>
        <li>Exécuter les commandes et interventions, assurer le suivi après-vente : exécution du contrat.</li>
        <li>Respecter les obligations comptables et fiscales : obligation légale.</li>
        <li>Mesure d’audience et publicité en ligne : consentement.</li>
      </ul>

      <h2>Durées de conservation</h2>
      <Facts rows={[['Demandes sans suite', null], ['Clients', null], ['Pièces comptables', null]]} />

      <h2>Destinataires</h2>
      <p>Personnel habilité de HYBRVOLT et, le cas échéant, sous-traitants techniques (hébergement, messagerie) et partenaires d’installation intervenant pour votre demande. Liste à compléter. Aucune donnée n’est vendue.</p>

      <h2>Cookies</h2>
      <p>Les traceurs de mesure d’audience et de publicité ne sont déposés qu’après votre accord, recueilli par un bandeau de consentement. Vous pouvez retirer votre accord à tout moment.</p>

      <h2>Vos droits</h2>
      <p>Accès, rectification, effacement, limitation, opposition et portabilité : écrivez-nous à l’adresse ci-dessus. Vous pouvez également saisir la CNIL (www.cnil.fr).</p>
    </LegalPage>
  );
}
