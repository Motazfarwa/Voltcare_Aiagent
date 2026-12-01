/**
 * FAQ HYBRVOLT. `tbd: true` = réponse dépendant d'une décision commerciale non encore prise.
 * Ces réponses ne sont pas publiées en données structurées.
 */
export const FAQ = [
  {
    id: 'reparer-ou-remplacer',
    topic: 'Réparation',
    q: 'Vaut-il mieux réparer ou remplacer ma batterie hybride ?',
    a: "Cela dépend de l'état réel des modules. Lorsque seuls quelques modules ont décroché, un reconditionnement peut redonner de la capacité à votre batterie d'origine. Si la dégradation est générale, ou si le boîtier et la connectique sont abîmés, le remplacement est plus pertinent. Le diagnostic permet de trancher.",
  },
  {
    id: 'reconditionnement',
    topic: 'Réparation',
    q: 'En quoi consiste le reconditionnement d’une batterie ?',
    a: "La batterie est ouverte en sécurité, chaque module est testé, les modules faibles sont remplacés, puis l'ensemble est rééquilibré pour que tous les blocs travaillent au même niveau. Le pack est ensuite remonté et contrôlé sur le véhicule.",
  },
  {
    id: 'identifier',
    topic: 'Compatibilité',
    q: 'Comment identifier la batterie de mon véhicule ?',
    a: "Le plus fiable est la référence inscrite sur l'étiquette du pack, complétée par le numéro VIN (case E de la carte grise). Le modèle et l'année ne suffisent pas toujours : certaines générations ont connu plusieurs références.",
  },
  {
    id: 'symptomes',
    topic: 'Diagnostic',
    q: 'Quels symptômes doivent m’alerter ?',
    a: "Un message d'alerte du système hybride, une consommation qui augmente, un moteur thermique qui tourne plus souvent, une jauge de charge très instable ou une perte de puissance. D'autres pannes peuvent produire ces signes : seul un diagnostic les confirme.",
  },
  {
    id: 'habilitation',
    topic: 'Installation',
    q: 'Qui peut installer une batterie hybride ?',
    a: "Uniquement un technicien habilité aux interventions sur véhicules électriques et hybrides : le pack fonctionne à plusieurs centaines de volts et l'intervention suit une procédure de consignation stricte.",
  },
  {
    id: 'zones',
    topic: 'Installation',
    tbd: true,
    q: 'Intervenez-vous partout en France ?',
    a: "La vente en ligne vise toute la France. Les modalités d'installation et de réparation (atelier, interventions sur place, partenaires, zones couvertes) seront précisées ici.",
  },
  {
    id: 'garantie',
    topic: 'Garantie',
    tbd: true,
    q: 'Quelle garantie pour une batterie neuve, reconditionnée ou réparée ?',
    a: 'Les durées et conditions de garantie de chaque solution seront publiées ici et sur chaque fiche batterie.',
  },
  {
    id: 'delais',
    topic: 'Délais',
    tbd: true,
    q: 'Combien de temps dure une réparation ?',
    a: "Les délais d'immobilisation et d'atelier seront indiqués ici dès qu'ils seront fixés.",
  },
  {
    id: 'livraison',
    topic: 'Livraison',
    tbd: true,
    q: 'Comment la batterie est-elle livrée ?',
    a: 'Le transport des batteries haute tension est réglementé. Les modalités, délais et frais de livraison seront précisés ici.',
  },
  {
    id: 'paiement',
    topic: 'Paiement',
    tbd: true,
    q: 'Quels moyens de paiement sont acceptés ?',
    a: 'Les moyens de paiement seront listés ici dès leur mise en place.',
  },
];

export const faqPick = (...ids) => ids.map((id) => FAQ.find((f) => f.id === id)).filter(Boolean);
