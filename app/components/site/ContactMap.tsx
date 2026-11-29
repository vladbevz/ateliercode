'use client';

import { useEffect, useState } from 'react';
import { MapPin } from 'lucide-react';

const MAP_SRC = 'https://www.google.com/maps?q=19+rue+M%C3%A9nard,+30000+N%C3%AEmes&z=16&hl=fr&output=embed';

/**
 * Carte Google Maps chargée seulement avec consentement : l'iframe dépose des
 * cookies Google. Elle s'affiche automatiquement si les cookies ont été
 * acceptés (bannière), sinon après un clic explicite du visiteur.
 */
export default function ContactMap() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem('cookie_consent') === 'accepted') setShow(true);
    } catch {
      /* stockage indisponible : on attend le clic */
    }
  }, []);

  if (show) {
    return (
      <iframe
        src={MAP_SRC}
        title="Carte : AtelierCode, 19 rue Ménard à Nîmes"
        className="contact-map block h-64 w-full"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }

  return (
    <div className="flex h-64 flex-col items-center justify-center gap-4 bg-gray-50 px-6 text-center">
      <MapPin className="h-6 w-6 text-gray-400" aria-hidden="true" />
      <p className="max-w-xs text-sm leading-relaxed text-gray-600">
        La carte est fournie par Google Maps, qui dépose des cookies.
      </p>
      <button
        type="button"
        onClick={() => setShow(true)}
        className="inline-flex h-10 items-center rounded-md border border-gray-300 bg-white px-4 text-sm font-medium text-gray-900 transition-colors hover:border-gray-900"
      >
        Afficher la carte
      </button>
    </div>
  );
}
