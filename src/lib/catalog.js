import { PRODUCTS } from '../data/products.js';
import { VEHICLES } from '../data/vehicles.js';

/**
 * Couche d'accès au catalogue.
 * Aujourd'hui : données statiques. Demain : remplacer ces fonctions par des appels API
 * (même signature) sans toucher aux composants.
 */

const normalize = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

export const SORTS = [
  { value: 'pertinence', label: 'Pertinence' },
  { value: 'nom', label: 'Nom (A → Z)' },
  { value: 'recent', label: 'Véhicules les plus récents' },
  { value: 'ancien', label: 'Véhicules les plus anciens' },
];

export function searchProducts({ q = '', brand = '', model = '', chemistry = '', sort = 'pertinence' } = {}) {
  const terms = normalize(q).split(' ').filter(Boolean);
  let list = PRODUCTS.filter((p) => {
    if (brand && p.brand !== brand) return false;
    if (model && p.slug !== model) return false;
    if (chemistry && !p.chemistryKeys.includes(chemistry)) return false;
    if (terms.length) {
      const hay = normalize(
        [p.name, p.brandName, p.model, p.chemistry, ...p.compatibility.vehicles.map((v) => `${v.label} ${v.generation}`)].join(' '),
      );
      return terms.every((t) => hay.includes(t));
    }
    return true;
  });

  if (sort === 'nom') list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'fr'));
  if (sort === 'recent') list = [...list].sort((a, b) => b.years[1] - a.years[1]);
  if (sort === 'ancien') list = [...list].sort((a, b) => a.years[0] - b.years[0]);
  return list;
}

/** Résultat du sélecteur de véhicule : fiche existante ou orientation vers un devis. */
export function matchVehicle(vehicleId, year) {
  const vehicle = VEHICLES.find((v) => v.id === vehicleId);
  if (!vehicle) return { vehicle: null, product: null };
  const y = Number(year);
  const inRange = !y || (y >= vehicle.years[0] && y <= vehicle.years[1]);
  const product = inRange && vehicle.product ? PRODUCTS.find((p) => p.slug === vehicle.product) : null;
  return { vehicle, product: product || null };
}

export const formatPrice = (value) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);
