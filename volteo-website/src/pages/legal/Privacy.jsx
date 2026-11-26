import LegalLayout, { InfoList } from './LegalLayout.jsx';
import { SITE } from '../../data/site.js';

export default function Privacy() {
  return (
    <LegalLayout
      title="Politique de confidentialité"
      description="Comment Voltéo collecte, utilise et protège vos données personnelles, conformément au RGPD."
      path="/politique-de-confidentialite/"
    >
      <h2>Responsable du traitement</h2>
      <InfoList
        items={[
          ['Responsable', SITE.legal.companyName],
          ['Contact données personnelles', SITE.contact.email],
        ]}
      />

      <h2>Données collectées</h2>
      <p>Via les formulaires de contact et de devis, nous pouvons collecter :</p>
      <ul>
        <li>identité et coordonnées : nom, prénom, téléphone, e-mail, code postal ;</li>
        <li>informations sur le véhicule : marque, modèle, année, numéro VIN, référence de batterie ;</li>
        <li>le contenu de votre message ;</li>
        <li>des données de navigation, uniquement si vous y consentez (mesure d’audience, publicité).</li>
      </ul>

      <h2>Finalités et bases légales</h2>
      <ul>
        <li>Répondre à vos demandes de contact et de devis : mesures précontractuelles prises à votre demande.</li>
        <li>Gérer les commandes et le service après-vente : exécution du contrat.</li>
        <li>Respecter nos obligations comptables et fiscales : obligation légale.</li>
        <li>Mesurer l’audience et la performance publicitaire : consentement.</li>
      </ul>

      <h2>Durées de conservation</h2>
      <p>Durées à définir et à compléter, par exemple : prospects sans suite, relation client, pièces comptables.</p>

      <h2>Destinataires</h2>
      <p>
        Les données sont destinées aux seules personnes habilitées de {SITE.name} et, le cas échéant, à ses sous-traitants techniques (hébergement,
        envoi d’e-mails), liste à compléter. Aucune donnée n’est vendue.
      </p>

      <h2>Cookies</h2>
      <p>
        Les outils de mesure d’audience et de publicité (par exemple Google Analytics ou Google Ads) ne sont activés qu’après votre consentement, recueilli
        via un bandeau dédié. Vous pouvez modifier votre choix à tout moment.
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité de vos données. Pour les exercer,
        contactez-nous à l’adresse indiquée ci-dessus. Vous pouvez également introduire une réclamation auprès de la CNIL (www.cnil.fr).
      </p>
    </LegalLayout>
  );
}
