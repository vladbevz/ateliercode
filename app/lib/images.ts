import type { StaticImageData } from 'next/image';

import founder from '../../public/images/image.webp';
import aiKey from '../../public/images/site/ai-key.webp';
import analysisLaptop from '../../public/images/site/analysis-laptop.webp';
import analyticsCloseup from '../../public/images/site/analytics-closeup.webp';
import dashboardLaptop from '../../public/images/site/dashboard-laptop.webp';
import devWorkspace from '../../public/images/site/dev-workspace.webp';
import nimesArenes from '../../public/images/site/nimes-arenes.webp';
import mobileApp from '../../public/images/site/mobile-app.webp';
import phoneLaptop from '../../public/images/site/phone-laptop.webp';
import searchConsole from '../../public/images/site/search-console.webp';
import teamMeeting from '../../public/images/site/team-meeting.webp';
import uxWall from '../../public/images/site/ux-wall.webp';
import websiteLaptop from '../../public/images/site/website-laptop.webp';

export type SitePhoto = {
  /** Import statique (avec flou de chargement) ou chemin public. */
  src: StaticImageData | string;
  alt: string;
  /** object-position quand le cadrage coupe la photo. */
  position?: string;
};

/** Photos Unsplash (licence Unsplash), redimensionnées par scripts/optimize-images.mjs. */
export const PHOTOS = {
  founder: { src: founder, alt: 'Vladyslav Bevz, fondateur d’AtelierCode', position: '50% 25%' },
  aiKey: { src: aiKey, alt: 'Touche « AI » rétroéclairée sur un clavier sombre', position: '45% 55%' },
  analysisLaptop: { src: analysisLaptop, alt: 'Personne analysant des statistiques de trafic sur un ordinateur portable', position: '60% 50%' },
  analyticsCloseup: { src: analyticsCloseup, alt: 'Gros plan sur un tableau de bord d’audience en temps réel' },
  dashboardLaptop: { src: dashboardLaptop, alt: 'Ordinateur portable affichant un tableau de bord avec graphiques', position: '30% 50%' },
  devWorkspace: { src: devWorkspace, alt: 'Poste de travail avec code source, site web, tablette et smartphone', position: '50% 0%' },
  nimesArenes: { src: nimesArenes, alt: 'Façade des Arènes de Nîmes, amphithéâtre romain' },
  mobileApp: { src: mobileApp, alt: 'Smartphone sur un socle affichant une application de données en direct' },
  phoneLaptop: { src: phoneLaptop, alt: 'Personne consultant une application mobile devant un ordinateur portable', position: '55% 50%' },
  searchConsole: { src: searchConsole, alt: 'Courbes de clics et d’impressions dans Google Search Console', position: '20% 50%' },
  teamMeeting: { src: teamMeeting, alt: 'Deux personnes échangeant autour d’ordinateurs portables', position: '60% 50%' },
  uxWall: { src: uxWall, alt: 'Mur de maquettes et de schémas de conception centrée utilisateur', position: '30% 40%' },
  websiteLaptop: { src: websiteLaptop, alt: 'Ordinateur portable affichant un site web épuré', position: '50% 70%' },
} satisfies Record<string, SitePhoto>;
