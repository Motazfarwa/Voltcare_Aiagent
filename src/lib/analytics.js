/**
 * Chargement de Google Tag Manager (GA4, Google Ads, conversions).
 *
 * - Ne fait RIEN tant que VITE_GTM_ID n'est pas renseigné (aucun identifiant fictif).
 * - Applique le Consent Mode v2 avec tout refusé par défaut : un bandeau de consentement
 *   (CMP certifiée CNIL/Google) devra appeler gtag('consent', 'update', …) après accord.
 *
 * Événements déjà poussés dans dataLayer par le site :
 *   generate_lead   { form_type: 'quote' | 'contact' }  → conversion « Demande de devis / contact »
 *   vehicle_selected{ vehicle, year }                    → micro-conversion
 *   phone_click     (liens [data-track="phone_click"])   → conversion « Appel »
 */
export function initAnalytics() {
  const id = import.meta.env.VITE_GTM_ID;
  if (!id || typeof window === 'undefined') return;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments); // eslint-disable-line prefer-rest-params
  }
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    wait_for_update: 500,
  });
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);

  document.addEventListener('click', (e) => {
    const el = e.target.closest?.('[data-track]');
    if (el) window.dataLayer.push({ event: el.getAttribute('data-track'), link_url: el.getAttribute('href') });
  });
}
