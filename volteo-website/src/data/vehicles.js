/**
 * Véhicules hybrides utilisés par le sélecteur.
 *
 * `years` : période de commercialisation en Europe (indicative, à vérifier).
 * `product` : slug de la fiche batterie associée, ou `null` si aucune fiche n'existe.
 *   → Sans fiche, le sélecteur propose une demande de devis au lieu d'inventer une compatibilité.
 *
 * IMPORTANT : l'association véhicule ↔ batterie n'est PAS une compatibilité vérifiée.
 * Elle doit être confirmée (référence constructeur) avant toute vente.
 */
export const VEHICLES = [
  // Toyota
  { id: 'toyota-prius-2', brand: 'toyota', name: 'Prius 2', generation: 'NHW20', years: [2003, 2009], product: 'prius-2' },
  { id: 'toyota-prius-3', brand: 'toyota', name: 'Prius 3', generation: 'ZVW30', years: [2009, 2015], product: 'prius-3' },
  { id: 'toyota-prius-4', brand: 'toyota', name: 'Prius 4', generation: 'XW50', years: [2016, 2022], product: 'prius-4' },
  { id: 'toyota-prius-plus', brand: 'toyota', name: 'Prius+', generation: 'ZVW40', years: [2012, 2021], product: 'prius-plus' },
  { id: 'toyota-auris-1', brand: 'toyota', name: 'Auris 1 Hybrid', generation: 'E150', years: [2010, 2012], product: 'auris-1' },
  { id: 'toyota-auris-2', brand: 'toyota', name: 'Auris 2 Hybrid', generation: 'E180', years: [2013, 2018], product: 'auris-2' },
  { id: 'toyota-yaris-3', brand: 'toyota', name: 'Yaris 3 Hybrid', generation: 'XP130', years: [2012, 2020], product: 'yaris-3' },
  { id: 'toyota-chr', brand: 'toyota', name: 'C-HR Hybrid', generation: 'AX10', years: [2016, 2023], product: 'c-hr' },
  { id: 'toyota-rav4-4', brand: 'toyota', name: 'RAV4 Hybrid (4e génération)', generation: 'XA40', years: [2016, 2018], product: 'rav4-4' },
  { id: 'toyota-rav4-5', brand: 'toyota', name: 'RAV4 Hybrid (5e génération)', generation: 'XA50', years: [2019, 2025], product: null },
  { id: 'toyota-corolla-12', brand: 'toyota', name: 'Corolla Hybrid', generation: 'E210', years: [2019, 2025], product: null },
  { id: 'toyota-camry-8', brand: 'toyota', name: 'Camry Hybrid', generation: 'XV70', years: [2019, 2024], product: null },

  // Lexus
  { id: 'lexus-ct200h', brand: 'lexus', name: 'CT 200h', generation: 'ZWA10', years: [2011, 2022], product: 'ct-200h' },
  { id: 'lexus-is300h', brand: 'lexus', name: 'IS 300h', generation: 'XE30', years: [2013, 2020], product: 'is-300h' },
  { id: 'lexus-gs300h', brand: 'lexus', name: 'GS 300h', generation: 'L10', years: [2013, 2018], product: 'gs-300h' },
  { id: 'lexus-nx300h', brand: 'lexus', name: 'NX 300h', generation: 'AZ10', years: [2014, 2021], product: 'nx-300h' },
  { id: 'lexus-rx400h', brand: 'lexus', name: 'RX 400h', generation: 'XU30', years: [2005, 2009], product: null },
  { id: 'lexus-rx450h-3', brand: 'lexus', name: 'RX 450h (3e génération)', generation: 'AL10', years: [2009, 2015], product: 'rx-450h' },

  // Honda
  { id: 'honda-insight-2', brand: 'honda', name: 'Insight 2', generation: 'ZE2', years: [2009, 2014], product: 'insight-2' },
  { id: 'honda-crz', brand: 'honda', name: 'CR-Z', generation: 'ZF1/ZF2', years: [2010, 2016], product: 'cr-z' },
  { id: 'honda-jazz-hybrid', brand: 'honda', name: 'Jazz Hybrid', generation: 'GP1', years: [2011, 2015], product: 'jazz-hybrid' },
  { id: 'honda-civic-hybrid', brand: 'honda', name: 'Civic Hybrid', generation: 'FD3', years: [2006, 2010], product: null },

  // Peugeot
  { id: 'peugeot-3008-hybrid4', brand: 'peugeot', name: '3008 HYbrid4', generation: 'T84', years: [2011, 2016], product: '3008-hybrid4' },
  { id: 'peugeot-508-hybrid4', brand: 'peugeot', name: '508 HYbrid4', generation: 'W2', years: [2012, 2015], product: '508-hybrid4' },
  { id: 'peugeot-508-rxh', brand: 'peugeot', name: '508 RXH HYbrid4', generation: 'W8', years: [2012, 2018], product: '508-hybrid4' },

  // Citroën / DS
  { id: 'citroen-ds5-hybrid4', brand: 'citroen', name: 'DS5 Hybrid4', generation: 'KF', years: [2012, 2015], product: 'ds5-hybrid4' },
  { id: 'ds-ds5-hybrid4', brand: 'ds', name: 'DS 5 Hybrid4', generation: 'KF', years: [2015, 2018], product: 'ds-5-hybrid4' },

  // Porsche
  { id: 'porsche-cayenne-s-hybrid', brand: 'porsche', name: 'Cayenne S Hybrid', generation: '958', years: [2010, 2014], product: 'cayenne-s-hybrid' },
  { id: 'porsche-panamera-s-hybrid', brand: 'porsche', name: 'Panamera S Hybrid', generation: '970', years: [2011, 2013], product: 'panamera-s-hybrid' },
];

export const vehiclesByBrand = (brand) => VEHICLES.filter((v) => v.brand === brand);

export const yearsFor = (vehicle) => {
  const [from, to] = vehicle.years;
  const out = [];
  for (let y = to; y >= from; y -= 1) out.push(y);
  return out;
};

export const formatYears = ([from, to]) => `${from}–${to}`;
