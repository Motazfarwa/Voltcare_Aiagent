/** Validation des formulaires HYBRVOLT (messages en français). */
const RX = {
  tel: /^(?:(?:\+|00)33[\s.-]?|0)[1-9](?:[\s.-]?\d{2}){4}$/,
  mail: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  vin: /^[A-HJ-NPR-Z0-9]{17}$/i,
  cp: /^(?:0[1-9]|[1-8]\d|9[0-8])\d{3}$/,
};

export const need = (msg) => (v) => (String(v ?? '').trim() ? '' : msg);
export const min = (n, msg) => (v) => (!v || String(v).trim().length >= n ? '' : msg);
export const tel = (v) => (!v || RX.tel.test(v.trim()) ? '' : 'Numéro français invalide (ex. 06 12 34 56 78).');
export const mail = (v) => (!v || RX.mail.test(v.trim()) ? '' : 'Adresse e-mail invalide.');
export const vin = (v) => (!v || RX.vin.test(v.replace(/\s/g, '')) ? '' : 'Le VIN compte 17 caractères (sans I, O ni Q).');
export const cp = (v) => (!v || RX.cp.test(v.trim()) ? '' : 'Code postal à 5 chiffres.');
export const year = (v) => {
  if (!v) return '';
  const y = Number(v);
  const max = new Date().getFullYear() + 1;
  return Number.isInteger(y) && y >= 1997 && y <= max ? '' : `Année entre 1997 et ${max}.`;
};
export const km = (v) => (!v || /^\d{1,7}$/.test(String(v).replace(/\s/g, '')) ? '' : 'Kilométrage en chiffres uniquement.');
export const ticked = (msg) => (v) => (v ? '' : msg);

/** Applique un schéma { champ: [règles] } ; renvoie { champ: message }. */
export function check(values, schema) {
  const errs = {};
  for (const [k, fns] of Object.entries(schema)) {
    for (const fn of fns) {
      const m = fn(values[k], values);
      if (m) { errs[k] = m; break; }
    }
  }
  return errs;
}
