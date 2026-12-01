/**
 * Informations HYBRVOLT.
 * Règle : toute donnée non confirmée vaut `null` → l'interface affiche « À renseigner ».
 */
const envUrl = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.VITE_SITE_URL : '';

export const COMPANY = {
  name: 'HYBRVOLT',
  url: (envUrl || 'https://www.hybrvolt.fr').replace(/\/$/, ''), // domaine À CONFIRMER
  baseline: 'Batteries hybrides : vente, réparation, remplacement',
  area: 'France métropolitaine',

  contact: {
    phone: null, // format international, ex. '+33…'
    phoneLabel: null,
    email: null,
    workshop: null, // { street, postalCode, city } – atelier de réparation
    hours: null,
  },

  // Conditions commerciales et opérationnelles – à définir par l'entreprise.
  terms: {
    shipping: null, // livraison des batteries (transport réglementé)
    repairLogistics: null, // comment la batterie du client rejoint l'atelier (dépôt, enlèvement…)
    installation: null, // zones et modalités de pose (atelier, mobile, partenaires)
    payment: null,
    coreReturn: null, // reprise / consigne de l'ancienne batterie
    repairLeadTime: null,
  },

  legal: {
    companyName: null,
    legalForm: null,
    capital: null,
    siren: null,
    rcs: null,
    vat: null,
    headOffice: null,
    director: null,
    host: null, // { name, address, phone }
    mediator: null,
  },
};

export const TBD = 'À renseigner';
