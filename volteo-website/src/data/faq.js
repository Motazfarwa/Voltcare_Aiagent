/**
 * FAQ. `pending: true` = la réponse dépend d'une décision commerciale non encore prise :
 * l'interface l'affiche avec un repère « Information à confirmer ».
 * Les autres réponses sont d'ordre général et ne décrivent pas d'engagement commercial.
 */
export const FAQ = [
  {
    id: 'reference',
    category: 'Compatibilité',
    q: 'Comment savoir quelle batterie correspond à ma voiture ?',
    a: "La marque, le modèle et l'année ne suffisent pas toujours : une même génération peut utiliser des batteries différentes. Le plus fiable est la référence inscrite sur l'étiquette de la batterie, complétée par le numéro VIN de la carte grise (case E). Indiquez-les dans votre demande de devis : la compatibilité est vérifiée avant toute commande.",
  },
  {
    id: 'signes',
    category: 'Diagnostic',
    q: 'Quels sont les signes d’une batterie hybride fatiguée ?',
    a: "Les plus fréquents : un voyant ou un message d'alerte du système hybride, une consommation de carburant en hausse, un moteur thermique qui démarre plus souvent, une jauge de charge qui monte ou descend très vite, ou une baisse de puissance à l'accélération. Ces symptômes peuvent avoir d'autres causes : un diagnostic permet de les confirmer.",
  },
  {
    id: 'neuve-reconditionnee',
    category: 'Produits',
    q: 'Quelle différence entre une batterie neuve et une batterie reconditionnée ?',
    a: "Une batterie neuve est composée uniquement de modules neufs. Une batterie reconditionnée est une batterie d'origine contrôlée, dont les modules faibles ont été remplacés et l'ensemble rééquilibré. Le reconditionné coûte généralement moins cher ; le neuf offre en principe une durée de vie plus longue. Les conditions exactes de chaque offre Voltéo sont précisées sur les fiches produits.",
  },
  {
    id: 'pose',
    category: 'Pose',
    q: 'Puis-je remplacer moi-même la batterie hybride ?',
    a: "Ce n'est pas recommandé. Une batterie de traction fonctionne à plusieurs centaines de volts : son remplacement doit être réalisé par un professionnel habilité aux interventions sur véhicules électriques et hybrides, avec les équipements de protection adaptés.",
  },
  {
    id: 'garantie',
    category: 'Garantie',
    pending: true,
    q: 'Quelle garantie accompagne les batteries Voltéo ?',
    a: 'La durée et les conditions de garantie de chaque type de batterie seront indiquées ici et sur chaque fiche produit. Information à confirmer.',
  },
  {
    id: 'livraison',
    category: 'Livraison',
    pending: true,
    q: 'Livrez-vous partout en France ?',
    a: 'Les modalités de livraison et de retrait (zones, délais, transporteur, frais) seront précisées ici. Les batteries haute tension sont des marchandises réglementées : leur transport suit des règles spécifiques. Information à confirmer.',
  },
  {
    id: 'echange',
    category: 'Échange standard',
    pending: true,
    q: 'Dois-je rendre mon ancienne batterie ?',
    a: "Les conditions de reprise de l'ancienne batterie (échange standard, consigne éventuelle, état exigé) seront précisées ici. Information à confirmer.",
  },
  {
    id: 'paiement',
    category: 'Paiement',
    pending: true,
    q: 'Quels moyens de paiement acceptez-vous ?',
    a: 'Les moyens de paiement acceptés seront listés ici dès leur mise en place. Information à confirmer.',
  },
  {
    id: 'devis',
    category: 'Devis',
    q: 'Comment obtenir un devis ?',
    a: "Remplissez le formulaire de demande de devis en indiquant votre véhicule (marque, modèle, année) et, si possible, la référence de votre batterie. Plus les informations sont précises, plus la réponse est rapide et fiable.",
  },
];

export const faqById = (ids) => ids.map((id) => FAQ.find((f) => f.id === id)).filter(Boolean);
