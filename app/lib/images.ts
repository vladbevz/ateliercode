import type { StaticImageData } from 'next/image';

import founder from '../../public/images/image.webp';
import nimesArenes from '../../public/images/site/nimes-arenes.webp';
import teamMeeting from '../../public/images/site/team-meeting.webp';

// Visuels produit (maquettes d'interface sur fond #F5F5F5), série v2.
import h1 from '../../public/images/caps/v2/H1.png';
import h2 from '../../public/images/caps/v2/H2.png';
import h3 from '../../public/images/caps/v2/H3.png';
import h4 from '../../public/images/caps/v2/H4.png';
import h5 from '../../public/images/caps/v2/H5.png';
import h6 from '../../public/images/caps/v2/H6.png';
import s1 from '../../public/images/caps/v2/S1.png';
import s2 from '../../public/images/caps/v2/S2.png';
import s3 from '../../public/images/caps/v2/S3.png';
import s4 from '../../public/images/caps/v2/S4.png';
import s5 from '../../public/images/caps/v2/S5.png';
import s6 from '../../public/images/caps/v2/S6.png';
import s7 from '../../public/images/caps/v2/S7.png';
import s8 from '../../public/images/caps/v2/S8.png';
import s9 from '../../public/images/caps/v2/S9.png';
import a1 from '../../public/images/caps/v2/A1.png';
import a2 from '../../public/images/caps/v2/A2.png';

export type SitePhoto = {
  /** Import statique (avec flou de chargement) ou chemin public. */
  src: StaticImageData | string;
  alt: string;
  /** object-position quand le cadrage coupe la photo. */
  position?: string;
  /**
   * Maquette d'interface sur fond uni #F5F5F5 : affichée en entier
   * (object-contain) sur un fond identique, jamais recadrée.
   */
  ui?: boolean;
  /**
   * Photo présentée comme les visuels produit : carte centrée, plus petite,
   * sur le même fond #F5F5F5 (au lieu de remplir tout le cadre).
   */
  framed?: boolean;
};

export const PHOTOS = {
  // Photos réelles
  founder: { src: founder, alt: 'Vladyslav Bevz, fondateur d’AtelierCode', position: '50% 25%', framed: true },
  nimesArenes: { src: nimesArenes, alt: 'Façade des Arènes de Nîmes, amphithéâtre romain' },
  teamMeeting: { src: teamMeeting, alt: 'Deux personnes échangeant autour d’ordinateurs portables', position: '60% 50%' },

  // Accueil — hero (rotation) et tuiles services
  heroSites: { src: h1, ui: true, alt: 'Site vitrine d’artisan affiché sur ordinateur portable et smartphone' },
  heroApps: { src: h2, ui: true, alt: 'Tableau de bord de gestion sur ordinateur portable et smartphone' },
  heroAuto: { src: h3, ui: true, alt: 'Flux d’automatisation et notifications sur ordinateur et smartphone' },
  tileApps: { src: h4, ui: true, alt: 'Application de suivi des interventions du jour sur tablette' },
  tileAuto: { src: h5, ui: true, alt: 'Demandes entrantes triées et notifications automatiques sur smartphone' },
  tileSites: { src: h6, ui: true, alt: 'Boutique en ligne d’un chocolatier sur écran et smartphone' },

  // Pages services — en-tête et collage (grande + détail)
  appsHeader: { src: s1, ui: true, alt: 'Suivi de flotte : carte des véhicules et liste des tournées' },
  appsMain: { src: s2, ui: true, alt: 'Rapports d’intervention sur ordinateur et formulaire terrain sur smartphone' },
  appsDetail: { src: s3, ui: true, alt: 'Chiffre d’affaires sur douze mois en hausse' },
  autoHeader: { src: s4, ui: true, alt: 'Boîte de réception triée par l’IA et assistant conversationnel' },
  autoMain: { src: s5, ui: true, alt: 'Facture analysée avec les données extraites automatiquement' },
  autoDetail: { src: s6, ui: true, alt: 'Notifications automatiques sur l’écran de verrouillage' },
  sitesHeader: { src: s7, ui: true, alt: 'Site de menuiserie affiché sur ordinateur, tablette et smartphone' },
  sitesMain: { src: s8, ui: true, alt: 'Maquettes filaires et page web terminée' },
  sitesDetail: { src: s9, ui: true, alt: 'Courbes de clics et d’impressions en hausse' },

  // Audit
  auditReport: { src: a1, ui: true, alt: 'Rapport d’audit SEO avec scores et plan d’action' },
  auditPrint: { src: a2, ui: true, alt: 'Rapport d’audit SEO imprimé et version en ligne' },
} satisfies Record<string, SitePhoto>;
