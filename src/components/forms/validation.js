/** Règles de validation partagées par les formulaires (messages en français). */

const PHONE_FR = /^(?:(?:\+|00)33[\s.-]?|0)[1-9](?:[\s.-]?\d{2}){4}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const VIN = /^[A-HJ-NPR-Z0-9]{17}$/i;
const POSTCODE = /^(?:0[1-9]|[1-8]\d|9[0-8])\d{3}$/;
// Immatriculation française : format SIV (AB-123-CD, depuis 2009) ou ancien format FNI (123 ABC 75).
// Tirets et espaces facultatifs. Lettres I, O et U exclues du format SIV.
const PLATE_SIV = /^[A-HJ-NP-TV-Z]{2}[-\s]?\d{3}[-\s]?[A-HJ-NP-TV-Z]{2}$/i;
const PLATE_FNI = /^\d{1,4}[-\s]?[A-Z]{1,3}[-\s]?(?:\d{2}|2A|2B|97\d)$/i;

export const rules = {
  required: (msg = 'Ce champ est obligatoire.') => (v) => (String(v ?? '').trim() ? null : msg),
  minLength: (n, msg) => (v) => (String(v ?? '').trim().length >= n ? null : msg || `Au moins ${n} caractères.`),
  email: () => (v) => (!v || EMAIL.test(v.trim()) ? null : 'Adresse e-mail invalide (ex. : nom@domaine.fr).'),
  phoneFr: () => (v) => (!v || PHONE_FR.test(v.trim()) ? null : 'Numéro invalide (ex. : 06 12 34 56 78).'),
  vin: () => (v) => (!v || VIN.test(v.trim().replace(/\s/g, '')) ? null : 'Le VIN compte 17 caractères (lettres I, O et Q exclues).'),
  postcode: () => (v) => (!v || POSTCODE.test(v.trim()) ? null : 'Code postal à 5 chiffres.'),
  plateFr: () => (v) => {
    const s = String(v ?? '').trim();
    return !s || PLATE_SIV.test(s) || PLATE_FNI.test(s) ? null : 'Format attendu : AB-123-CD (ou 123 ABC 75 pour les anciennes plaques).';
  },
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
