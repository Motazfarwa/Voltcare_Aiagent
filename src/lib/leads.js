/**
 * Envoi des demandes.
 * MODE DÉMONSTRATION : aucun backend n'est branché, rien n'est transmis ({ sent: false }).
 * L'interface l'annonce clairement. Pour brancher une API : remplacer le corps par un fetch().
 */
export async function sendRequest(kind, data) {
  void data;
  await new Promise((r) => setTimeout(r, 450));
  pushEvent('generate_lead', { lead_type: kind, demo: true });
  return { sent: false };
}

/** Événements pour Google Tag Manager (aucun envoi tant que VITE_GTM_ID est vide). */
export function pushEvent(event, params = {}) {
  if (typeof window === 'undefined') return;
  (window.dataLayer = window.dataLayer || []).push({ event, ...params });
}
