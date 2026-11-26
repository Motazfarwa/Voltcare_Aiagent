/**
 * Envoi des formulaires.
 *
 * MODE DÉMONSTRATION : aucun backend n'est branché. La fonction ne transmet rien
 * et renvoie { delivered: false }. L'interface l'indique clairement à l'utilisateur.
 *
 * Pour brancher un backend : remplacer le corps de submitLead par un fetch() vers l'API,
 * et renvoyer { delivered: true, reference } en cas de succès.
 */
export async function submitLead(type, payload) {
  void payload;
  await new Promise((r) => setTimeout(r, 400));
  trackEvent('generate_lead', { form_type: type, demo: true });
  return { delivered: false };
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
