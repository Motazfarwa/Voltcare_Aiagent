/**
 * Marques couvertes. Les noms de marques appartiennent à leurs propriétaires
 * et ne servent qu'à identifier les véhicules compatibles.
 */
export const BRANDS = [
  {
    slug: 'toyota',
    name: 'Toyota',
    intro:
      "Toyota a popularisé la motorisation hybride en Europe. Prius, Auris, Yaris, C-HR, RAV4 ou Corolla : chaque génération utilise une batterie de traction spécifique, qu'il faut identifier avec précision avant tout remplacement.",
  },
  {
    slug: 'lexus',
    name: 'Lexus',
    intro:
      "Les Lexus hybrides (CT, IS, GS, NX, RX) reprennent la technologie hybride du groupe Toyota avec des packs adaptés à chaque modèle. La tension et le format varient fortement d'une gamme à l'autre.",
  },
  {
    slug: 'honda',
    name: 'Honda',
    intro:
      "Honda a équipé l'Insight, la CR-Z, la Jazz et la Civic d'un système hybride léger. Ces véhicules utilisent des batteries de plus faible tension, dont la chimie a parfois changé en cours de production.",
  },
  {
    slug: 'peugeot',
    name: 'Peugeot',
    intro:
      "Les Peugeot HYbrid4 (3008, 508, 508 RXH) associent un moteur diesel et un moteur électrique à l'arrière. Leur batterie de traction est logée sous le plancher du coffre.",
  },
  {
    slug: 'citroen',
    name: 'Citroën',
    intro:
      'Citroën a commercialisé la DS5 Hybrid4 avant la création de la marque DS. Elle partage la technologie HYbrid4 du groupe avec les Peugeot hybrides diesel.',
  },
  {
    slug: 'ds',
    name: 'DS',
    intro:
      'La DS 5 Hybrid4, vendue sous la marque DS, reprend la chaîne de traction HYbrid4 diesel-électrique du groupe PSA.',
  },
  {
    slug: 'porsche',
    name: 'Porsche',
    intro:
      'Porsche a proposé des versions S Hybrid du Cayenne et de la Panamera. Leur batterie haute tension, de forte puissance, demande une intervention par un professionnel habilité.',
  },
];

export const getBrand = (slug) => BRANDS.find((b) => b.slug === slug) || null;
