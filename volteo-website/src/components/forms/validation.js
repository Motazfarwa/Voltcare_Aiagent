/** Règles de validation partagées par les formulaires (messages en français). */

const PHONE_FR = /^(?:(?:\+|00)33[\s.-]?|0)[1-9](?:[\s.-]?\d{2}){4}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const VIN = /^[A-HJ-NPR-Z0-9]{17}$/i;
const POSTCODE = /^(?:0[1-9]|[1-8]\d|9[0-8])\d{3}$/;

export const rules = {
  required: (msg = 'Ce champ est obligatoire.') => (v) => (String(v ?? '').trim() ? null : msg),
  minLength: (n, msg) => (v) => (String(v ?? '').trim().length >= n ? null : msg || `Au moins ${n} caractères.`),
  email: () => (v) => (!v || EMAIL.test(v.trim()) ? null : 'Adresse e-mail invalide (ex. : nom@domaine.fr).'),
  phoneFr: () => (v) => (!v || PHONE_FR.test(v.trim()) ? null : 'Numéro invalide (ex. : 06 12 34 56 78).'),
  vin: () => (v) => (!v || VIN.test(v.trim().replace(/\s/g, '')) ? null : 'Le VIN compte 17 caractères (lettres I, O et Q exclues).'),
  postcode: () => (v) => (!v || POSTCODE.test(v.trim()) ? null : 'Code postal à 5 chiffres.'),
  year: () => (v) => {
    if (!v) return null;
    const y = Number(v);
    const max = new Date().getFullYear() + 1;
    return Number.isInteger(y) && y >= 1997 && y <= max ? null : `Année entre 1997 et ${max}.`;
  },
  checked: (msg) => (v) => (v ? null : msg),
};

/** Valide un objet de valeurs selon un schéma { champ: [règle, …] }. */
export function validate(values, schema) {
  const errors = {};
  for (const [field, checks] of Object.entries(schema)) {
    for (const check of checks) {
      const err = check(values[field], values);
      if (err) {
        errors[field] = err;
        break;
      }
    }
  }
  return errors;
}
