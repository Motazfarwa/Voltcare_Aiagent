/**
 * Auto-évaluation des symptômes (page d'accueil et /diagnostic/).
 * Il s'agit d'une orientation, pas d'un diagnostic : la page le précise.
 * `weight` : poids indicatif du signe vers un problème de batterie de traction.
 */
export const SYMPTOMS = [
  { id: 'voyant', label: 'Voyant ou message « vérifier le système hybride »', weight: 3 },
  { id: 'conso', label: 'Consommation de carburant en hausse', weight: 1 },
  { id: 'thermique', label: 'Moteur thermique qui démarre très souvent', weight: 2 },
  { id: 'jauge', label: 'Jauge de charge qui monte et descend très vite', weight: 2 },
  { id: 'puissance', label: 'Perte de puissance à l’accélération', weight: 2 },
  { id: 'ventilo', label: 'Ventilateur de batterie bruyant ou permanent', weight: 1 },
];

export function assess(selected) {
  const score = SYMPTOMS.filter((s) => selected.includes(s.id)).reduce((n, s) => n + s.weight, 0);
  if (!selected.length) return null;
  if (score >= 5)
    return {
      level: 'high',
      title: 'Plusieurs signes concordants',
      text: "Ces symptômes réunis évoquent souvent une batterie de traction fatiguée. Un diagnostic permettra de choisir entre réparation et remplacement. Évitez de laisser la situation s'aggraver.",
      cta: 'Demander un diagnostic',
      need: 'diagnostic',
    };
  if (score >= 3)
    return {
      level: 'mid',
      title: 'À surveiller de près',
      text: "Ces signes peuvent venir de la batterie, mais aussi d'un capteur, de la ventilation ou de la batterie 12 V. Un contrôle lèvera le doute.",
      cta: 'Faire contrôler ma batterie',
      need: 'diagnostic',
    };
  return {
    level: 'low',
    title: 'Signe isolé',
    text: "Un symptôme seul n'indique pas forcément une batterie défaillante. Vérifiez que la grille d'aération de la batterie n'est pas obstruée et notez l'évolution.",
    cta: 'Poser une question',
    need: 'question',
  };
}
