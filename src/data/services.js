/**
 * Services. `confirmed: false` = structure prête, offre non encore validée par l'entreprise.
 * L'interface affiche un repère « Service à confirmer » tant que la valeur reste false.
 */
export const SERVICES = [
  {
    slug: 'vente-batteries-hybrides',
    title: 'Vente de batteries hybrides',
    icon: 'battery',
    confirmed: false,
    summary: 'Batteries de traction pour les principales marques hybrides, avec vérification de compatibilité avant commande.',
    details: [
      'Identification de la batterie à partir de votre véhicule et de sa référence',
      'Choix entre plusieurs états selon disponibilité (neuve, reconditionnée)',
      'Informations techniques claires sur chaque fiche',
    ],
  },
  {
    slug: 'echange-standard',
    title: 'Échange standard',
    icon: 'swap',
    confirmed: false,
    summary: "Remise de votre ancienne batterie lors de l'achat d'une batterie de remplacement, selon des conditions à définir.",
    details: ['Conditions de reprise à préciser', 'État et référence de l’ancienne batterie à vérifier', 'Consigne éventuelle à préciser'],
  },
  {
    slug: 'diagnostic-batterie-hybride',
    title: 'Diagnostic de batterie hybride',
    icon: 'pulse',
    confirmed: false,
    summary: "Contrôle de l'état de la batterie pour confirmer qu'un remplacement est nécessaire avant d'engager une dépense.",
    details: ['Lecture des codes défaut du système hybride', 'Analyse de l’équilibre des modules', 'Recommandation écrite'],
  },
  {
    slug: 'remplacement-batterie-hybride',
    title: 'Remplacement et pose',
    icon: 'wrench',
    confirmed: false,
    summary: 'Pose de la batterie par un professionnel habilité haute tension (atelier ou réseau partenaire, à définir).',
    details: ['Intervention par un technicien habilité', 'Contrôle du système après remplacement', 'Modalités et zones à préciser'],
  },
  {
    slug: 'devis-batterie-hybride',
    title: 'Devis personnalisé',
    icon: 'document',
    confirmed: true,
    summary: 'Vous ne trouvez pas votre modèle ou vous avez un doute ? Décrivez votre véhicule et recevez une proposition adaptée.',
    details: ['Formulaire simple en 2 minutes', 'Référence de batterie facultative', 'Réponse personnalisée'],
  },
  {
    slug: 'assistance-technique',
    title: 'Assistance technique',
    icon: 'help',
    confirmed: false,
    summary: 'Conseils pour identifier votre batterie, comprendre un symptôme ou préparer une intervention.',
    details: ['Aide à la lecture de la référence', 'Orientation selon les symptômes', 'Canaux de contact à préciser'],
  },
];
