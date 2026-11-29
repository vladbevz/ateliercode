import { Gauge, Languages, LayoutGrid, RefreshCw, ShoppingBag, Store } from 'lucide-react';
import ServicePage from '../../components/site/ServicePage';
import { pageMetadata } from '../../lib/site';

const description =
  'Agence web à Nîmes. Création de sites vitrines, catalogues et boutiques en ligne en Next.js, optimisés pour le référencement local. Artisans, commerçants, PME du Gard.';

export const metadata = pageMetadata({
  title: 'Création de sites web à Nîmes — vitrine, e-commerce, sur mesure',
  description,
  path: '/services/sites-web-ecommerce',
});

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
      capabilities={[
        {
          icon: Store,
          title: 'Sites vitrines pour artisans et prestataires',
          text: 'Présenter votre activité, vos réalisations et vos zones d’intervention, avec un formulaire de contact qui arrive directement dans votre boîte mail.',
          tags: ['Pages services', 'Formulaire de contact', 'Google Business Profile'],
        },
        {
          icon: LayoutGrid,
          title: 'Catalogues produits et sites institutionnels',
          text: 'Des catalogues faciles à parcourir et à mettre à jour, avec filtres, recherche et fiches détaillées pour chaque produit ou service.',
          tags: ['Filtres', 'Fiches produits', 'Recherche'],
        },
        {
          icon: ShoppingBag,
          title: 'Boutiques e-commerce',
          text: 'Paiement sécurisé, gestion des commandes, des stocks et des livraisons, dans une boutique rapide qui vous appartient.',
          tags: ['Paiement Stripe', 'Commandes', 'Livraisons'],
        },
        {
          icon: Languages,
          title: 'Sites multilingues',
          text: 'Des versions traduites avec des adresses dédiées et les balises qui permettent à Google de servir la bonne langue au bon visiteur.',
          tags: ['hreflang', 'Traductions', 'SEO international'],
        },
        {
          icon: RefreshCw,
          title: 'Refontes de sites existants',
          text: 'On reprend votre site actuel, on garde ce qui fonctionne et le référencement déjà acquis, avec des redirections propres pour ne rien perdre.',
          tags: ['Redirections 301', 'Migration du contenu', 'Audit préalable'],
        },
        {
          icon: Gauge,
          title: 'Optimisation SEO et performances',
          text: 'Vitesse de chargement, balisage, données structurées, SEO local : un site rapide, lisible par Google et visible sur les recherches près de chez vous.',
          tags: ['Core Web Vitals', 'Schema.org', 'SEO local'],
        },
      ]}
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
            <dd className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-gray-900">dès 799 €</dd>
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
