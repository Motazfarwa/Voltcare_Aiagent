/**
 * Configuration de l'entreprise.
 *
 * RÈGLE : toute information commerciale non confirmée vaut `null`.
 * L'interface affiche alors un repère « À compléter » au lieu d'une valeur inventée.
 * Remplacez les `null` par les vraies informations une fois validées.
 */

const envUrl = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.VITE_SITE_URL : '';

export const SITE = {
  name: 'Voltéo',
  // Domaine À CONFIRMER : remplacez via la variable d'environnement VITE_SITE_URL.
  url: (envUrl || 'https://www.volteo.fr').replace(/\/$/, ''),
  tagline: 'Batteries hybrides, partout en France',
  locale: 'fr_FR',

  contact: {
    phone: null, // ex. '+33 1 23 45 67 89'
    phoneDisplay: null, // ex. '01 23 45 67 89'
    email: null,
    address: null, // { street, postalCode, city }
    hours: null, // ex. 'Du lundi au vendredi, 9h–18h'
  },

  // Conditions commerciales – toutes à confirmer.
  commerce: {
    delivery: null, // conditions de livraison (transport de batteries haute tension : transporteur ADR requis)
    pickup: null, // retrait sur place : adresse et modalités
    payment: null, // moyens de paiement acceptés
    exchange: null, // règles de l'échange standard (consigne, état de l'ancienne batterie…)
    fitting: null, // pose : atelier propre, partenaires, ou non proposé
  },

  // Mentions légales – à compléter et à faire valider.
  legal: {
    companyName: null,
    legalForm: null,
    capital: null,
    siret: null,
    rcs: null,
    vat: null,
    headOffice: null,
    publicationDirector: null,
    host: null, // { name, address, phone }
    mediator: null, // médiateur de la consommation
  },

  social: {
    // Laisser vide tant que les comptes n'existent pas.
  },
};

/** Libellé affiché pour une donnée manquante. */
export const PENDING = 'À compléter';
