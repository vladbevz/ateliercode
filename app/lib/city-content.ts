import { Building2, MapPin, Navigation, Phone, Search } from 'lucide-react';
import type { CityContent } from '../components/site/CityPage';
import { avecA, avecDe, villes, type VilleData } from './villes-data';

const zone = (v: VilleData) => ({
  name: v.nom,
  dept: `${v.departement} (${v.codePostal.slice(0, 2)})`,
  href: `/agence-web/${v.slug}`,
});

const NIMES_ZONE = { name: 'Nîmes', dept: 'Gard (30)', href: '/agence-web/nimes' };

export const NIMES_CONTENT: CityContent = {
  nom: 'Nîmes',
  avecA: 'à Nîmes',
  avecDe: 'de Nîmes',
  heroIntro:
    'La création de site internet à Nîmes ne devrait pas être compliquée. Les petites entreprises méritent un site web aussi performant que les grandes. Dès 790 €, livré en 7 à 15 jours, sans compromis sur la qualité.',
  localPoints: [
    {
      icon: MapPin,
      title: 'Réunion en présentiel',
      desc: 'On peut se voir à Nîmes pour le brief, la présentation du site ou les révisions. Pas de visio obligatoire.',
    },
    {
      icon: Phone,
      title: 'Vous parlez au développeur',
      desc: 'Pas de commercial entre vous et nous. Chaque échange est direct, rapide, sans perte d’information.',
    },
    {
      icon: Search,
      title: 'Connaissance du marché local',
      desc: 'Les quartiers, les mots-clés locaux et les habitudes des consommateurs gardois : votre référencement est ciblé.',
    },
  ],
  contenu: [
    'Nîmes, préfecture du Gard et ville d’environ 150 000 habitants, conjugue un centre historique romain parmi les plus visités de France (les Arènes, la Maison Carrée) et un tissu économique fait avant tout de commerces de proximité, d’artisans et de professions libérales. Cette double identité, touristique et locale, crée deux besoins numériques différents : être visible auprès des visiteurs de passage, et être trouvé par les habitants qui cherchent un professionnel près de chez eux.',
    'Le centre-ville historique concentre une forte densité de commerçants et d’indépendants, souvent en concurrence directe avec les zones commerciales périphériques et avec les grandes enseignes déjà bien installées en ligne. Un site bien référencé sur les recherches locales (« plombier Nîmes », « restaurant centre-ville Nîmes ») fait souvent la différence entre un client qui appelle et un client qui passe au résultat suivant sur Google.',
    'AtelierCode est basé à Nîmes même, pas seulement dans le nom du domaine. Les rendez-vous se font en présentiel dans le centre-ville ou à distance selon ce qui vous arrange, avec une connaissance directe des quartiers, des zones commerciales et des habitudes de recherche des Nîmois.',
  ],
  contenuLink: { pre: 'La preuve par l’exemple ?', label: 'Découvrez nos réalisations à Nîmes et dans le Gard', href: '/realisations' },
  zoneTitle: 'Nîmes et tout le Gard',
  zoneText: 'Basés à Nîmes, on intervient dans tout le Gard et l’Occitanie, en présentiel ou à distance selon vos préférences.',
  zones: [NIMES_ZONE, ...villes.map(zone)],
};

export function villeContent(ville: VilleData): CityContent {
  return {
    nom: ville.nom,
    avecA: avecA(ville),
    avecDe: avecDe(ville),
    heroIntro:
      'Les petites entreprises méritent un site web aussi performant que les grandes. Dès 790 €, livré en 7 à 15 jours, sans compromis sur la qualité.',
    localPoints: [
      {
        icon: Navigation,
        title: `À ${ville.distanceKm} km de Nîmes`,
        desc: `${ville.dureeTrajet} : déplacement possible ${avecA(ville)} pour le brief ou la présentation du site, ou tout à distance si c’est plus simple pour vous.`,
      },
      { icon: Search, title: 'Connaissance du marché local', desc: ville.contexteLocal },
      {
        icon: Building2,
        title: 'Vous parlez au développeur',
        desc: 'Pas de commercial entre vous et nous. Chaque échange est direct, rapide, sans perte d’information.',
      },
    ],
    contenu: ville.contenuUnique,
    contenuLink: { pre: 'Vous êtes plutôt côté Nîmes ?', label: 'Découvrez notre page dédiée à l’agence web à Nîmes', href: '/agence-web/nimes' },
    zoneTitle: `Basés à Nîmes, actifs ${avecA(ville)}`,
    zoneText: `${ville.nom} se trouve à ${ville.distanceKm} km de Nîmes (${ville.dureeTrajet}). On intervient aussi dans le reste du Gard et l’Occitanie, en présentiel ou à distance.`,
    zones: [NIMES_ZONE, ...villes.filter((v) => v.slug !== ville.slug).map(zone)],
  };
}
