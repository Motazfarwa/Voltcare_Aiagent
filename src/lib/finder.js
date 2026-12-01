import { BATTERIES, MAKERS, chemKey } from '../data/fleet.js';

/** Accès au catalogue. À remplacer plus tard par des appels API (mêmes signatures). */

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9+]+/g, ' ').trim();

export const ORDERS = [
  { v: 'marque', label: 'Marque' },
  { v: 'recent', label: 'Plus récents' },
  { v: 'tension', label: 'Tension (haute → basse)' },
];

const volts = (b) => parseFloat((b.pack.volts || '0').replace(',', '.'));

export function findBatteries({ q = '', maker = '', chem = '', order = 'marque' } = {}) {
  const words = norm(q).split(' ').filter(Boolean);
  let out = BATTERIES.filter((b) => {
    if (maker && b.maker !== maker) return false;
    if (chem && !chemKey(b.pack.chem)[chem]) return false;
    if (!words.length) return true;
    const hay = norm(`${b.makerName} ${b.model} ${b.gen} ${b.pack.chem} ${b.pack.volts || ''} ${b.years.join(' ')}`);
    return words.every((w) => hay.includes(w));
  });
  if (order === 'recent') out = [...out].sort((a, b) => b.years[1] - a.years[1]);
  if (order === 'tension') out = [...out].sort((a, b) => volts(b) - volts(a));
  return out;
}

/** Correspondance véhicule → fiche, sans jamais affirmer de compatibilité définitive. */
export function lookup(makerSlug, modelSlug, year) {
  const maker = MAKERS.find((m) => m.slug === makerSlug);
  const model = maker?.models.find((m) => m.slug === modelSlug);
  if (!maker || !model) return null;
  const y = Number(year);
  const inRange = !y || (y >= model.years[0] && y <= model.years[1]);
  const battery = inRange && model.pack ? BATTERIES.find((b) => b.maker === makerSlug && b.modelSlug === modelSlug) : null;
  return { maker, model, battery };
}

export const quoteHref = (params = {}) => {
  const p = new URLSearchParams(Object.entries(params).filter(([, v]) => v));
  const s = p.toString();
  return `/devis/${s ? `?${s}` : ''}`;
};
