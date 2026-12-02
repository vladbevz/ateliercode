import {
  BarChart3,
  CalendarCheck,
  Gauge,
  Hammer,
  Languages,
  LayoutGrid,
  MapPin,
  Megaphone,
  PenLine,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import ServicePage from '../../components/site/ServicePage';
import type { Capability } from '../../components/site/CapabilityGrid';
import { pageMetadata } from '../../lib/site';

const description =
  'Agence web à Nîmes. Création de sites vitrines, catalogues et boutiques en ligne en Next.js, optimisés pour le référencement local. Artisans, commerçants, PME du Gard.';

export const metadata = pageMetadata({
  title: 'Création de sites web à Nîmes — vitrine, e-commerce, sur mesure',
  description,
  path: '/services/sites-web-ecommerce',
});

const CAPABILITIES: Capability[] = [
  {
    icon: Hammer,
    title: 'Sites vitrines pour artisans et prestataires',
    text: 'Présenter votre activité, vos réalisations et vos zones d’intervention, avec un formulaire de contact qui arrive directement dans votre boîte mail.',
    tags: ['Pages services', 'Galerie de réalisations', 'Formulaire de contact'],
    photo: '/images/vague-2/web-sites-vitrines.png',
  },
  {
    icon: Megaphone,
    title: 'Landing pages de campagne',
    text: 'Une page pensée pour une seule action (devis, inscription, appel), rapide à charger et mesurable, pour vos campagnes Google Ads ou réseaux sociaux.',
    tags: ['Un objectif par page', 'Suivi des conversions', 'Chargement rapide'],
    photo: '/images/vague-2/web-landing-pages.png',
  },
  {
    icon: LayoutGrid,
    title: 'Catalogues produits et sites institutionnels',
    text: 'Des catalogues faciles à parcourir et à mettre à jour, avec filtres, recherche et fiches détaillées pour chaque produit ou service.',
    tags: ['Filtres', 'Fiches produits', 'Recherche'],
    photo: '/images/vague-2/web-catalogues.png',
  },
  {
    icon: ShoppingBag,
    title: 'Boutiques e-commerce',
    text: 'Paiement sécurisé, gestion des commandes, des stocks et des livraisons, dans une boutique rapide qui vous appartient, sans commission de plateforme sur vos ventes.',
    tags: ['Paiement Stripe', 'Commandes', 'Livraisons'],
    photo: '/images/vague-2/web-boutiques.png',
  },
  {
    icon: Languages,
    title: 'Sites multilingues',
    text: 'Des versions traduites avec des adresses dédiées et les balises qui permettent à Google de servir la bonne langue au bon visiteur.',
    tags: ['hreflang', 'Traductions', 'SEO international'],
    photo: '/images/caps/web-multilingue.png',
  },
  {
    icon: RefreshCw,
    title: 'Refontes de sites existants',
    text: 'On reprend votre site actuel, on garde ce qui fonctionne et le référencement déjà acquis, avec des redirections propres pour ne rien perdre.',
    tags: ['Redirections 301', 'Migration du contenu', 'Audit préalable'],
    photo: '/images/vague-2/web-refontes.png',
  },
  {
    icon: Gauge,
    title: 'SEO technique et performances',
    text: 'Vitesse de chargement, Core Web Vitals, balisage, données structurées : un site rapide et lisible par Google, sur mobile comme sur ordinateur.',
    tags: ['Core Web Vitals', 'Schema.org', 'Sitemap'],
    photo: '/images/caps/web-seo-technique.png',
  },
  {
    icon: MapPin,
    title: 'SEO local et Google Business Profile',
    text: 'Être trouvé quand on cherche votre métier près de chez vous : fiche Google optimisée, pages par ville, cohérence de vos informations sur les annuaires.',
    tags: ['Google Business Profile', 'Pages locales', 'Avis clients'],
    photo: '/images/vague-2/web-seo-local.png',
  },
  {
    icon: PenLine,
    title: 'Blog et contenus modifiables',
    text: 'Un espace d’administration simple pour publier vos actualités, articles et réalisations vous-même, sans toucher au code.',
    tags: ['CMS Sanity', 'Articles', 'Autonomie'],
    photo: '/images/caps/web-blog-cms.png',
  },
  {
    icon: CalendarCheck,
    title: 'Prise de rendez-vous en ligne',
    text: 'Vos clients réservent un créneau directement depuis votre site, reçoivent une confirmation et un rappel, et le rendez-vous arrive dans votre agenda.',
    tags: ['Réservation', 'Rappels', 'Synchronisation agenda'],
    photo: '/images/vague-2/web-reservation.png',
  },
  {
    icon: ShieldCheck,
    title: 'Hébergement, maintenance et sécurité',
    text: 'Hébergement rapide, certificat HTTPS, mises à jour, sauvegardes et petites modifications : votre site reste en ligne et à jour sans que vous ayez à y penser.',
    tags: ['HTTPS', 'Mises à jour', 'Sauvegardes'],
    photo: '/images/caps/web-maintenance.png',
  },
  {
    icon: BarChart3,
    title: 'Mesure d’audience et des conversions',
    text: 'Google Analytics et Search Console configurés, demandes de contact et appels suivis : vous savez d’où viennent vos clients et ce qui fonctionne.',
    tags: ['Google Analytics', 'Search Console', 'Suivi des demandes'],
    photo: '/images/caps/web-mesure-audience.png',
  },
];

export default function SitesWebEcommercePage() {
  return (
    <ServicePage
      slug="sites-web-ecommerce"
      h1="Création de sites web à Nîmes et dans le Gard"
      schemaDescription={description}
      intro={
        <p>
          Un site web conçu pour convertir les visiteurs en clients. On développe en Next.js, ce qui garantit des performances élevées, un bon référencement naturel et une maintenance simplifiée.
        </p>
      }
      listTitle="Ce qu’on propose"
      listIntro="Du site vitrine à la boutique en ligne, chaque projet est développé sur mesure en Next.js, avec le référencement pensé dès le départ."
      capabilities={CAPABILITIES}
      approachTitle="Notre approche"
      approach={
        <p>
          Chaque site est développé sur mesure. Pas de template WordPress ou de constructeur no-code. Le code est propre, le site est rapide, et vous n’êtes pas dépendant d’un abonnement ou d’un plugin tiers pour faire fonctionner vos pages.
        </p>
      }
      extra={
        <dl className="mt-12 grid overflow-hidden rounded-lg border border-gray-200 bg-white sm:grid-cols-2 divide-y divide-gray-200 sm:divide-y-0 sm:divide-x">
          <div className="p-6">
            <dt className="text-[15px] text-gray-600">Site vitrine</dt>
            <dd className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-gray-900">dès 790 €</dd>
          </div>
          <div className="p-6">
            <dt className="text-[15px] text-gray-600">Boutique e-commerce</dt>
            <dd className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-gray-900">dès 1 290 €</dd>
          </div>
        </dl>
      }
      cta={{ label: 'Demander un devis', href: '/contact' }}
      ctaBannerTitle="Un site à créer ou à refaire ?"
    />
  );
}
