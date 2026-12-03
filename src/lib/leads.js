import { getBrand } from '../data/brands.js';
import { VEHICLES } from '../data/vehicles.js';

/**
 * Envoi des formulaires vers l'API FastAPI (backend/).
 *
 * - VITE_API_URL renseigné (ex. http://localhost:8000) → POST {VITE_API_URL}/api/leads,
 *   renvoie { delivered: true, reference }.
 * - VITE_API_URL vide → MODE DÉMONSTRATION : rien n'est transmis, { delivered: false }.
 */
const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export async function submitLead(type, values) {
  if (!API_URL) {
    await new Promise((r) => setTimeout(r, 400));
    trackEvent('generate_lead', { form_type: type, demo: true });
    return { delivered: false };
  }

  try {
    const res = await fetch(`${API_URL}/api/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(toPayload(type, values)),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return { delivered: false, error: data.error || 'Envoi impossible pour le moment.' };
    trackEvent('generate_lead', { form_type: type });
    return { delivered: true, reference: data.reference };
  } catch {
    return { delivered: false, error: 'Serveur injoignable. Réessayez ou appelez-nous.' };
  }
}

/** Convertit les valeurs des formulaires du site au format attendu par POST /api/leads. */
function toPayload(type, v) {
  if (type === 'contact') {
    return {
      type: 'contact',
      name: v.name,
      email: v.email,
      phone: v.phone,
      vehicle: v.vehicle,
      request_type: v.subject,
      message: v.message,
      wants_callback: Boolean(v.phone),
    };
  }

  // Devis : libellé véhicule au format du CRM (« Marque Modèle · année »).
  const brandName = getBrand(v.brand)?.name || '';
  const model = VEHICLES.find((x) => x.id === v.vehicle)?.name || v.modelOther || '';
  const vehicle = [[brandName, model].filter(Boolean).join(' '), v.year].filter(Boolean).join(' · ');
  return {
    type: 'quote',
    name: v.name,
    email: v.email,
    phone: v.phone,
    city: v.postcode,
    vehicle,
    request_type: v.request,
    message: v.message,
    wants_callback: true,
    details: {
      'Code postal': v.postcode,
      Immatriculation: v.plate,
      VIN: v.vin,
      'Produit consulté': v.product,
    },
  };
}

/**
 * Préparation Google Tag Manager / GA4 / Google Ads.
 * Les événements sont poussés dans window.dataLayer. Tant qu'aucun conteneur GTM
 * n'est configuré (VITE_GTM_ID vide), rien n'est envoyé à Google.
 */
export function trackEvent(event, params = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
