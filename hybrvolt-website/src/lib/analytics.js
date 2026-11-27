/**
 * Google Tag Manager – chargé uniquement si VITE_GTM_ID est renseigné (aucun identifiant fictif).
 * Consent Mode v2 initialisé à « refusé » : une CMP conforme CNIL devra mettre à jour le consentement.
 * Événements poussés par le site : generate_lead, vehicle_found, symptom_check, call_click.
 */
export function startAnalytics() {
  const id = import.meta.env.VITE_GTM_ID;
  if (!id || typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments); // eslint-disable-line prefer-rest-params
  }
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}
