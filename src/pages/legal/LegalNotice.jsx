import LegalLayout, { InfoList } from './LegalLayout.jsx';
import { SITE } from '../../data/site.js';

export default function LegalNotice() {
  const l = SITE.legal;
  const c = SITE.contact;
  return (
    <LegalLayout
      title="Mentions légales"
      description="Mentions légales du site Voltéo : éditeur, directeur de la publication, hébergeur, propriété intellectuelle."
      path="/mentions-legales/"
    >
      <h2>Éditeur du site</h2>
      <p>Conformément à l’article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie numérique (LCEN) :</p>
      <InfoList
        items={[
          ['Dénomination sociale', l.companyName],
          ['Forme juridique', l.legalForm],
          ['Capital social', l.capital],
          ['Siège social', l.headOffice],
          ['SIRET', l.siret],
          ['RCS', l.rcs],
          ['N° TVA intracommunautaire', l.vat],
          ['Téléphone', c.phoneDisplay || c.phone],
          ['E-mail', c.email],
        ]}
      />

      <h2>Directeur de la publication</h2>
      <InfoList items={[['Nom et qualité', l.publicationDirector]]} />

      <h2>Hébergement</h2>
      <InfoList
        items={[
          ['Hébergeur', l.host?.name],
          ['Adresse', l.host?.address],
          ['Téléphone', l.host?.phone],
        ]}
      />

      <h2>Propriété intellectuelle</h2>
      <p>
        L’ensemble des éléments du site (textes, illustrations, logo, charte graphique, structure) est la propriété de {SITE.name} ou de ses partenaires.
        Toute reproduction ou représentation, totale ou partielle, sans autorisation préalable écrite est interdite.
      </p>

      <h2>Marques citées</h2>
      <p>
        Les marques automobiles mentionnées (Toyota, Lexus, Honda, Peugeot, Citroën, DS, Porsche…) appartiennent à leurs propriétaires respectifs. Elles
        sont citées uniquement pour identifier les véhicules concernés. {SITE.name} n’est ni affilié ni agréé par ces constructeurs, sauf mention
        contraire.
      </p>

      <h2>Données personnelles</h2>
      <p>
        Le traitement des données collectées sur ce site est décrit dans la <a href="/politique-de-confidentialite/">politique de confidentialité</a>.
      </p>
    </LegalLayout>
  );
}
