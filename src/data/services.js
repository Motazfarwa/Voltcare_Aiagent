/**
 * Services HYBRVOLT (confirmés par l'entreprise : vente, réparation/reconditionnement,
 * remplacement/pose, aide à la compatibilité, devis et assistance).
 * Les modalités pratiques (tarifs, délais, zones) restent à renseigner dans company.js.
 */
export const SERVICES = [
  {
    key: 'reparation',
    slug: '/reparation-batterie-hybride/',
    short: 'Réparer',
    title: 'Réparation et reconditionnement',
    pitch: 'Votre batterie d’origine est testée module par module, les éléments faibles remplacés, puis l’ensemble rééquilibré.',
    icon: 'wrench',
  },
  {
    key: 'remplacement',
    slug: '/remplacement-batterie-hybride/',
    short: 'Remplacer',
    title: 'Remplacement et installation',
    pitch: 'Dépose de l’ancienne batterie et pose de la nouvelle par un technicien habilité haute tension, puis contrôle du système.',
    icon: 'swap',
  },
  {
    key: 'vente',
    slug: '/batteries-hybrides/',
    short: 'Acheter',
    title: 'Vente de batteries hybrides',
    pitch: 'Packs neufs ou reconditionnés pour les principales hybrides du marché, avec vérification de compatibilité.',
    icon: 'cart',
  },
  {
    key: 'compatibilite',
    slug: '/trouver-ma-batterie/',
    short: 'Identifier',
    title: 'Aide à la compatibilité',
    pitch: 'Marque, modèle, année, VIN ou référence : nous identifions le pack exact avant toute commande.',
    icon: 'target',
  },
  {
    key: 'assistance',
    slug: '/devis/',
    short: 'Conseiller',
    title: 'Devis et assistance technique',
    pitch: 'Un symptôme, un code défaut, un doute ? Décrivez la situation et recevez une réponse argumentée.',
    icon: 'chat',
  },
];

export const REPAIR_STEPS = [
  { t: 'Diagnostic d’entrée', d: 'Lecture des codes défaut et mesure des tensions de chaque bloc pour confirmer que la batterie est en cause.' },
  { t: 'Démontage sécurisé', d: 'Mise hors tension selon la procédure haute tension, ouverture du pack et contrôle visuel des connexions.' },
  { t: 'Test des modules', d: 'Chaque module est mesuré sous charge pour repérer ceux dont la capacité ou la résistance interne dérive.' },
  { t: 'Remplacement ciblé', d: 'Les modules faibles sont remplacés par des modules de caractéristiques équivalentes.' },
  { t: 'Rééquilibrage', d: 'Cycles de charge et de décharge pour aligner l’ensemble des modules sur un même niveau.' },
  { t: 'Contrôle final', d: 'Remontage, effacement des codes, vérification du fonctionnement et essai routier.' },
];

export const INSTALL_STEPS = [
  { t: 'Identification du pack', d: 'Vérification de la référence d’origine à partir du VIN ou de l’étiquette de la batterie.' },
  { t: 'Choix de la solution', d: 'Batterie neuve, reconditionnée ou réparation de la vôtre, selon l’âge du véhicule et votre budget.' },
  { t: 'Intervention habilitée', d: 'Consignation du circuit haute tension, dépose de l’ancien pack et pose du nouveau.' },
  { t: 'Mise en service', d: 'Effacement des codes, contrôle du système hybride et essai routier.' },
  { t: 'Ancienne batterie', d: 'Reprise et orientation vers une filière de recyclage agréée, selon les conditions convenues.' },
];
