export const CONSENT_KEY = 'cookie_consent';

type EventName = 'generate_lead' | 'click_phone' | 'click_whatsapp' | 'click_email' | 'audit_express';

type AnalyticsWindow = Window & {
  gtag?: (command: 'event', name: string, params?: Record<string, string>) => void;
  clarity?: (command: 'event', name: string) => void;
};

/**
 * Envoie un événement à GA4 et Clarity, uniquement si les cookies ont été acceptés.
 * Ne jamais y passer de données personnelles (nom, email, téléphone, message, URL saisie).
 */
export function track(name: EventName, params?: Record<string, string>) {
  try {
    if (localStorage.getItem(CONSENT_KEY) !== 'accepted') return;
    const w = window as AnalyticsWindow;
    w.gtag?.('event', name, params);
    w.clarity?.('event', name);
  } catch {
    // La mesure ne doit jamais bloquer une action du visiteur.
  }
}

/** Événement correspondant à un lien de contact, ou null pour les autres liens. */
export function contactEvent(href: string): EventName | null {
  if (href.startsWith('tel:')) return 'click_phone';
  if (href.startsWith('mailto:')) return 'click_email';
  if (href.startsWith('https://wa.me/')) return 'click_whatsapp';
  return null;
}
