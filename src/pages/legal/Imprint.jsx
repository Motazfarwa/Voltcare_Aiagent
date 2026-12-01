import { Link } from 'react-router';
import LegalPage, { Facts } from './LegalPage.jsx';
import { COMPANY } from '../../data/company.js';

export default function Imprint() {
  const l = COMPANY.legal;
  const c = COMPANY.contact;
  return (
    <LegalPage title="Mentions légales" description="Mentions légales du site HYBRVOLT : éditeur, directeur de la publication, hébergement, propriété intellectuelle." path="/mentions-legales/">
      <h2>Éditeur</h2>
      <p>Informations publiées en application de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie numérique.</p>
      <Facts
        rows={[
          ['Raison sociale', l.companyName],
          ['Forme juridique et capital', l.legalForm && l.capital ? `${l.legalForm} au capital de ${l.capital}` : null],
          ['Siège social', l.headOffice],
          ['SIREN', l.siren],
          ['Immatriculation RCS', l.rcs],
          ['TVA intracommunautaire', l.vat],
          ['Téléphone', c.phoneLabel || c.phone],
          ['E-mail', c.email],
        ]}
      />
      <h2>Directeur de la publication</h2>
      <Facts rows={[['Nom et qualité', l.director]]} />
      <h2>Hébergement</h2>
      <Facts rows={[['Hébergeur', l.host?.name], ['Adresse', l.host?.address], ['Téléphone', l.host?.phone]]} />
      <h2>Propriété intellectuelle</h2>
      <p>La marque HYBRVOLT, son logo, les textes, schémas et la structure de ce site sont protégés. Toute reproduction sans autorisation écrite préalable est interdite.</p>
      <h2>Marques de constructeurs</h2>
      <p>
        Toyota, Lexus, Honda, Peugeot, Citroën, DS et Porsche sont des marques de leurs propriétaires respectifs, citées uniquement pour identifier les véhicules
        concernés. HYBRVOLT n’est ni affilié à ces constructeurs ni agréé par eux, sauf mention contraire.
      </p>
      <h2>Données personnelles</h2>
      <p>Voir la <Link to="/confidentialite/">politique de confidentialité</Link>.</p>
    </LegalPage>
  );
}
