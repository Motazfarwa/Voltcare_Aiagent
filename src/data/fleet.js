/**
 * Parc couvert, organisé par constructeur.
 *
 * Chaque modèle : génération, période de commercialisation (indicative), et `pack` = caractéristiques
 * d'origine constructeur publiées, à titre INDICATIF (à vérifier sur la référence de la pièce).
 * `pack: null` = aucune fiche batterie : le site propose une étude sur devis.
 *
 * Les noms de marques appartiennent à leurs propriétaires et servent uniquement à identifier les véhicules.
 */
export const MAKERS = [
  {
    slug: 'toyota',
    name: 'Toyota',
    blurb: "Le plus grand parc hybride de France. Chaque génération de Prius, Auris, Yaris, C-HR ou RAV4 a son propre pack, à identifier avant toute intervention.",
    models: [
      { slug: 'prius-2', name: 'Prius 2', gen: 'NHW20', years: [2003, 2009], pack: { chem: 'NiMH', volts: '201,6 V', ah: '6,5 Ah', modules: 28 } },
      { slug: 'prius-3', name: 'Prius 3', gen: 'ZVW30', years: [2009, 2015], pack: { chem: 'NiMH', volts: '201,6 V', ah: '6,5 Ah', modules: 28 } },
      { slug: 'prius-4', name: 'Prius 4', gen: 'XW50', years: [2016, 2022], pack: { chem: 'NiMH ou Li-ion selon version', volts: null, ah: null, modules: null } },
      { slug: 'prius-plus', name: 'Prius+', gen: 'ZVW40', years: [2012, 2021], pack: { chem: 'Li-ion', volts: null, ah: null, modules: null } },
      { slug: 'auris-hybrid-1', name: 'Auris Hybrid (1re gén.)', gen: 'E150', years: [2010, 2012], pack: { chem: 'NiMH', volts: '201,6 V', ah: '6,5 Ah', modules: 28 } },
      { slug: 'auris-hybrid-2', name: 'Auris Hybrid (2e gén.)', gen: 'E180', years: [2013, 2018], pack: { chem: 'NiMH', volts: '201,6 V', ah: '6,5 Ah', modules: 28 } },
      { slug: 'yaris-hybrid-3', name: 'Yaris Hybrid (3e gén.)', gen: 'XP130', years: [2012, 2020], pack: { chem: 'NiMH', volts: '144 V', ah: '6,5 Ah', modules: 20 } },
      { slug: 'c-hr', name: 'C-HR Hybrid', gen: 'AX10', years: [2016, 2023], pack: { chem: 'NiMH', volts: '201,6 V', ah: '6,5 Ah', modules: 28 } },
      { slug: 'rav4-hybrid-4', name: 'RAV4 Hybrid (4e gén.)', gen: 'XA40', years: [2016, 2018], pack: { chem: 'NiMH', volts: '244,8 V', ah: '6,5 Ah', modules: 34 } },
      { slug: 'corolla-hybrid', name: 'Corolla Hybrid', gen: 'E210', years: [2019, 2025], pack: null },
      { slug: 'rav4-hybrid-5', name: 'RAV4 Hybrid (5e gén.)', gen: 'XA50', years: [2019, 2025], pack: null },
    ],
  },
  {
    slug: 'lexus',
    name: 'Lexus',
    blurb: 'Des hybrides premium aux packs plus puissants : de la compacte CT au SUV RX, tension et format varient fortement.',
    models: [
      { slug: 'ct-200h', name: 'CT 200h', gen: 'ZWA10', years: [2011, 2022], pack: { chem: 'NiMH', volts: '201,6 V', ah: '6,5 Ah', modules: 28 } },
      { slug: 'is-300h', name: 'IS 300h', gen: 'XE30', years: [2013, 2020], pack: { chem: 'NiMH', volts: '230,4 V', ah: '6,5 Ah', modules: null } },
      { slug: 'gs-300h', name: 'GS 300h', gen: 'L10', years: [2013, 2018], pack: { chem: 'NiMH', volts: '230,4 V', ah: '6,5 Ah', modules: null } },
      { slug: 'nx-300h', name: 'NX 300h', gen: 'AZ10', years: [2014, 2021], pack: { chem: 'NiMH', volts: '244,8 V', ah: '6,5 Ah', modules: 34 } },
      { slug: 'rx-450h', name: 'RX 450h (3e gén.)', gen: 'AL10', years: [2009, 2015], pack: { chem: 'NiMH', volts: '288 V', ah: '6,5 Ah', modules: 40 } },
      { slug: 'rx-400h', name: 'RX 400h', gen: 'XU30', years: [2005, 2009], pack: null },
    ],
  },
  {
    slug: 'honda',
    name: 'Honda',
    blurb: "Hybridation légère IMA : packs de plus faible tension, parfois avec un changement de chimie en cours de production.",
    models: [
      { slug: 'insight-2', name: 'Insight (2e gén.)', gen: 'ZE2', years: [2009, 2014], pack: { chem: 'NiMH', volts: '100,8 V', ah: '5,75 Ah', modules: null } },
      { slug: 'cr-z', name: 'CR-Z', gen: 'ZF1/ZF2', years: [2010, 2016], pack: { chem: 'NiMH puis Li-ion selon année', volts: null, ah: null, modules: null } },
      { slug: 'jazz-hybrid', name: 'Jazz Hybrid', gen: 'GP1', years: [2011, 2015], pack: { chem: 'NiMH', volts: '100,8 V', ah: '5,75 Ah', modules: null } },
      { slug: 'civic-hybrid', name: 'Civic Hybrid', gen: 'FD3', years: [2006, 2010], pack: null },
    ],
  },
  {
    slug: 'peugeot',
    name: 'Peugeot',
    blurb: 'Les HYbrid4 diesel-électriques : batterie logée sous le plancher du coffre, moteur électrique sur l’essieu arrière.',
    models: [
      { slug: '3008-hybrid4', name: '3008 HYbrid4', gen: 'T84', years: [2011, 2016], pack: { chem: 'NiMH', volts: '200 V', ah: null, modules: null } },
      { slug: '508-hybrid4', name: '508 / 508 RXH HYbrid4', gen: 'W2 / W8', years: [2012, 2018], pack: { chem: 'NiMH', volts: '200 V', ah: null, modules: null } },
    ],
  },
  {
    slug: 'citroen-ds',
    name: 'Citroën / DS',
    blurb: 'DS5 Hybrid4 : vendue sous la marque Citroën puis DS, avec la chaîne de traction HYbrid4 du groupe.',
    models: [
      { slug: 'ds5-hybrid4', name: 'DS5 / DS 5 Hybrid4', gen: 'KF', years: [2012, 2018], pack: { chem: 'NiMH', volts: '200 V', ah: null, modules: null } },
    ],
  },
  {
    slug: 'porsche',
    name: 'Porsche',
    blurb: 'Cayenne et Panamera S Hybrid : packs haute puissance, à confier exclusivement à des techniciens habilités.',
    models: [
      { slug: 'cayenne-s-hybrid', name: 'Cayenne S Hybrid', gen: '958', years: [2010, 2014], pack: { chem: 'NiMH', volts: '288 V', ah: null, modules: null } },
      { slug: 'panamera-s-hybrid', name: 'Panamera S Hybrid', gen: '970', years: [2011, 2013], pack: { chem: 'NiMH', volts: '288 V', ah: null, modules: null } },
    ],
  },
];

/** Liste à plat des batteries (modèles avec fiche). */
export const BATTERIES = MAKERS.flatMap((m) =>
  m.models
    .filter((md) => md.pack)
    .map((md) => ({
      id: `${m.slug}/${md.slug}`,
      maker: m.slug,
      makerName: m.name,
      model: md.name,
      modelSlug: md.slug,
      gen: md.gen,
      years: md.years,
      pack: md.pack,
      title: `Batterie hybride ${m.name} ${md.name}`,
      url: `/batteries-hybrides/${m.slug}/${md.slug}/`,
      // Offres : rien n'est fixé tant que l'entreprise ne l'a pas validé.
      offers: {
        neuve: { price: null, warranty: null, stock: null },
        reconditionnee: { price: null, warranty: null, stock: null },
        reparation: { price: null, warranty: null, leadTime: null },
        pose: { price: null },
      },
      specsChecked: false,
      photos: [],
    })),
);

export const getMaker = (slug) => MAKERS.find((m) => m.slug === slug) || null;
export const getBattery = (maker, model) => BATTERIES.find((b) => b.maker === maker && b.modelSlug === model) || null;
export const chemKey = (chem) => {
  const c = chem.toLowerCase();
  return { nimh: c.includes('nimh'), liion: c.includes('li-ion') };
};
export const span = ([a, b]) => `${a}–${b}`;
export const yearList = ([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => b - i);
