import { VEHICLES } from './vehicles.js';

/**
 * Fiches batteries.
 *
 * Données techniques : valeurs d'origine constructeur généralement publiées,
 * fournies à titre INDICATIF (`specsVerified: false`). À vérifier sur la référence
 * de la pièce avant toute mise en vente.
 *
 * Offres : prix, garantie et disponibilité valent `null` tant qu'ils ne sont pas
 * fixés par l'entreprise. L'interface affiche alors « À compléter ».
 *
 * Structure pensée pour être remplacée plus tard par une API (voir src/lib/catalog.js).
 */

const pendingOffers = () => [
  { condition: 'reconditionnee', label: 'Reconditionnée', price: null, warranty: null, availability: null },
  { condition: 'neuve', label: 'Neuve', price: null, warranty: null, availability: null },
];

const RAW = [
  // Toyota
  { slug: 'prius-2', brand: 'toyota', model: 'Prius 2', chemistry: 'NiMH', voltage: '201,6 V', capacity: '6,5 Ah', modules: '28 modules' },
  { slug: 'prius-3', brand: 'toyota', model: 'Prius 3', chemistry: 'NiMH', voltage: '201,6 V', capacity: '6,5 Ah', modules: '28 modules' },
  { slug: 'prius-4', brand: 'toyota', model: 'Prius 4', chemistry: 'NiMH ou Li-ion selon version', voltage: null, capacity: null, modules: null },
  { slug: 'prius-plus', brand: 'toyota', model: 'Prius+', chemistry: 'Li-ion', voltage: null, capacity: null, modules: null },
  { slug: 'auris-1', brand: 'toyota', model: 'Auris 1 Hybrid', chemistry: 'NiMH', voltage: '201,6 V', capacity: '6,5 Ah', modules: '28 modules' },
  { slug: 'auris-2', brand: 'toyota', model: 'Auris 2 Hybrid', chemistry: 'NiMH', voltage: '201,6 V', capacity: '6,5 Ah', modules: '28 modules' },
  { slug: 'yaris-3', brand: 'toyota', model: 'Yaris 3 Hybrid', chemistry: 'NiMH', voltage: '144 V', capacity: '6,5 Ah', modules: '20 modules' },
  { slug: 'c-hr', brand: 'toyota', model: 'C-HR Hybrid', chemistry: 'NiMH', voltage: '201,6 V', capacity: '6,5 Ah', modules: '28 modules' },
  { slug: 'rav4-4', brand: 'toyota', model: 'RAV4 Hybrid (4e génération)', chemistry: 'NiMH', voltage: '244,8 V', capacity: '6,5 Ah', modules: '34 modules' },
  // Lexus
  { slug: 'ct-200h', brand: 'lexus', model: 'CT 200h', chemistry: 'NiMH', voltage: '201,6 V', capacity: '6,5 Ah', modules: '28 modules' },
  { slug: 'is-300h', brand: 'lexus', model: 'IS 300h', chemistry: 'NiMH', voltage: '230,4 V', capacity: '6,5 Ah', modules: null },
  { slug: 'gs-300h', brand: 'lexus', model: 'GS 300h', chemistry: 'NiMH', voltage: '230,4 V', capacity: '6,5 Ah', modules: null },
  { slug: 'nx-300h', brand: 'lexus', model: 'NX 300h', chemistry: 'NiMH', voltage: '244,8 V', capacity: '6,5 Ah', modules: '34 modules' },
  { slug: 'rx-450h', brand: 'lexus', model: 'RX 450h (3e génération)', chemistry: 'NiMH', voltage: '288 V', capacity: '6,5 Ah', modules: '40 modules' },
  // Honda
  { slug: 'insight-2', brand: 'honda', model: 'Insight 2', chemistry: 'NiMH', voltage: '100,8 V', capacity: '5,75 Ah', modules: null },
  { slug: 'cr-z', brand: 'honda', model: 'CR-Z', chemistry: 'NiMH puis Li-ion selon année', voltage: null, capacity: null, modules: null },
  { slug: 'jazz-hybrid', brand: 'honda', model: 'Jazz Hybrid', chemistry: 'NiMH', voltage: '100,8 V', capacity: '5,75 Ah', modules: null },
  // Peugeot
  { slug: '3008-hybrid4', brand: 'peugeot', model: '3008 HYbrid4', chemistry: 'NiMH', voltage: '200 V', capacity: null, modules: null },
  { slug: '508-hybrid4', brand: 'peugeot', model: '508 et 508 RXH HYbrid4', chemistry: 'NiMH', voltage: '200 V', capacity: null, modules: null },
  // Citroën / DS
  { slug: 'ds5-hybrid4', brand: 'citroen', model: 'DS5 Hybrid4', chemistry: 'NiMH', voltage: '200 V', capacity: null, modules: null },
  { slug: 'ds-5-hybrid4', brand: 'ds', model: 'DS 5 Hybrid4', chemistry: 'NiMH', voltage: '200 V', capacity: null, modules: null },
  // Porsche
  { slug: 'cayenne-s-hybrid', brand: 'porsche', model: 'Cayenne S Hybrid', chemistry: 'NiMH', voltage: '288 V', capacity: null, modules: null },
  { slug: 'panamera-s-hybrid', brand: 'porsche', model: 'Panamera S Hybrid', chemistry: 'NiMH', voltage: '288 V', capacity: null, modules: null },
];

const BRAND_NAMES = {
  toyota: 'Toyota', lexus: 'Lexus', honda: 'Honda', peugeot: 'Peugeot', citroen: 'Citroën', ds: 'DS', porsche: 'Porsche',
};

export const CHEMISTRY_TYPES = [
  { value: 'nimh', label: 'NiMH (nickel-hydrure métallique)' },
  { value: 'li-ion', label: 'Li-ion (lithium-ion)' },
];

const chemistryKeys = (chemistry) => {
  const c = chemistry.toLowerCase();
  const keys = [];
  if (c.includes('nimh')) keys.push('nimh');
  if (c.includes('li-ion')) keys.push('li-ion');
  return keys;
};

export const PRODUCTS = RAW.map((p) => {
  const vehicles = VEHICLES.filter((v) => v.product === p.slug);
  const fromYear = Math.min(...vehicles.map((v) => v.years[0]));
  const toYear = Math.max(...vehicles.map((v) => v.years[1]));
  const brandName = BRAND_NAMES[p.brand];
  return {
    id: `${p.brand}-${p.slug}`,
    slug: p.slug,
    brand: p.brand,
    brandName,
    model: p.model,
    name: `Batterie hybride ${brandName} ${p.model}`,
    path: `/batterie-hybride/${p.brand}/${p.slug}/`,
    years: [fromYear, toYear],
    chemistry: p.chemistry,
    chemistryKeys: chemistryKeys(p.chemistry),
    specs: [
      { label: 'Chimie', value: p.chemistry },
      { label: 'Tension nominale', value: p.voltage },
      { label: 'Capacité', value: p.capacity },
      { label: 'Composition', value: p.modules },
      { label: 'Référence constructeur', value: null },
      { label: 'Poids', value: null },
    ],
    specsVerified: false,
    compatibility: {
      verified: false,
      vehicles: vehicles.map((v) => ({ id: v.id, label: `${brandName} ${v.name}`, generation: v.generation, years: v.years })),
    },
    offers: pendingOffers(),
    images: [], // Photos réelles à fournir. En attendant : illustration générée (BatteryVisual).
  };
});

export const getProduct = (brand, slug) => PRODUCTS.find((p) => p.brand === brand && p.slug === slug) || null;
export const productsByBrand = (brand) => PRODUCTS.filter((p) => p.brand === brand);
export const productBySlug = (slug) => PRODUCTS.find((p) => p.slug === slug) || null;
