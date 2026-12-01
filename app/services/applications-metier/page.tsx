import {
  BarChart3,
  CalendarCheck,
  CalendarClock,
  ClipboardList,
  FileSpreadsheet,
  FolderOpen,
  MapPin,
  Package,
  Receipt,
  Smartphone,
  UserRound,
  Users,
} from 'lucide-react';
import ServicePage from '../../components/site/ServicePage';
import type { Capability } from '../../components/site/CapabilityGrid';
import { pageMetadata } from '../../lib/site';

const description =
  'AtelierCode développe des applications et outils de gestion sur mesure pour les entreprises à Nîmes et en Occitanie. Tableau de bord, suivi de flotte, portail client. Audit gratuit.';

export const metadata = pageMetadata({
  title: 'Applications métier sur mesure — AtelierCode Nîmes',
  description,
  path: '/services/applications-metier',
});

const CAPABILITIES: Capability[] = [
  {
    icon: BarChart3,
    title: 'Tableaux de bord et reporting en temps réel',
    text: 'On rassemble vos chiffres (ventes, production, interventions, trésorerie) dans un tableau de bord unique, mis à jour automatiquement. Fini les exports Excel recollés à la main chaque lundi.',
    tags: ['Indicateurs clés', 'Exports PDF et Excel', 'Accès par rôle'],
    photo: '/images/caps/app-tableaux-de-bord.png',
  },
  {
    icon: MapPin,
    title: 'Suivi de flotte et d’équipes terrain',
    text: 'Tournées, positions, temps passé, comptes rendus d’intervention : vos équipes saisissent depuis leur téléphone, vous suivez en direct depuis le bureau.',
    tags: ['Géolocalisation', 'Rapports d’intervention', 'Photos et signatures'],
    photo: '/images/vague-2/app-suivi-flotte.png',
  },
  {
    icon: CalendarCheck,
    title: 'Réservation et disponibilités',
    text: 'Agenda partagé, créneaux réservables en ligne, rappels automatiques et gestion des annulations, sans double réservation.',
    tags: ['Calendrier partagé', 'Rappels email et SMS', 'Acompte en ligne'],
    photo: '/images/caps/app-reservation.png',
  },
  {
    icon: UserRound,
    title: 'Portails clients',
    text: 'Un espace sécurisé où vos clients retrouvent devis, factures, documents et avancement de leur dossier, sans avoir à vous appeler.',
    tags: ['Connexion sécurisée', 'Documents partagés', 'Suivi de dossier'],
    photo: '/images/caps/app-portails-clients.png',
  },
  {
    icon: Package,
    title: 'Gestion de commandes et de stocks',
    text: 'Entrées, sorties, inventaires, seuils d’alerte, bons de commande : un outil qui suit votre logistique réelle, avec lecture de codes-barres si besoin.',
    tags: ['Alertes de stock', 'Codes-barres', 'Bons de commande'],
    photo: '/images/caps/app-commandes-stocks.png',
  },
  {
    icon: ClipboardList,
    title: 'Formulaires et contrôles terrain',
    text: 'Check-lists, fiches de contrôle, états des lieux, demandes internes : chaque formulaire alimente directement votre base de données, même hors connexion.',
    tags: ['Mode hors ligne', 'Signature', 'PDF automatique'],
    photo: '/images/caps/app-formulaires-terrain.png',
  },
  {
    icon: Users,
    title: 'CRM sur mesure',
    text: 'Prospects, clients, historique des échanges, relances : un CRM qui suit votre cycle de vente à vous, sans les cinquante menus inutiles d’un logiciel généraliste.',
    tags: ['Pipeline de vente', 'Relances', 'Historique client'],
    photo: '/images/caps/app-crm.png',
  },
  {
    icon: Receipt,
    title: 'Devis et facturation',
    text: 'Création de devis en quelques clics à partir de votre catalogue, transformation en facture, suivi des paiements et des impayés.',
    tags: ['Devis PDF', 'Suivi des paiements', 'Export comptable'],
    photo: '/images/caps/app-devis-facturation.png',
  },
  {
    icon: CalendarClock,
    title: 'Planning et gestion d’équipes',
    text: 'Plannings, affectations, congés, heures travaillées : chacun voit son planning à jour, vous gardez la vue d’ensemble.',
    tags: ['Planning partagé', 'Congés', 'Feuilles de temps'],
    photo: '/images/caps/app-planning.png',
  },
  {
    icon: Smartphone,
    title: 'Applications mobiles installables',
    text: 'Des applications web qui s’installent sur le téléphone comme une app classique, sans passer par les stores, et fonctionnent sur iPhone comme sur Android.',
    tags: ['iPhone et Android', 'Installation directe', 'Notifications'],
    photo: '/images/vague-2/app-applications-mobiles.png',
  },
  {
    icon: FolderOpen,
    title: 'Intranet et gestion documentaire',
    text: 'Procédures, documents, annonces internes : un espace unique où l’équipe trouve la bonne version du bon fichier, avec des droits d’accès par rôle.',
    tags: ['Recherche', 'Droits d’accès', 'Versions'],
    photo: '/images/caps/app-intranet.png',
  },
  {
    icon: FileSpreadsheet,
    title: 'Remplacement de vos fichiers Excel',
    text: 'Vos tableurs partagés deviennent une vraie application : données reprises sans perte, saisies contrôlées, plusieurs personnes en même temps sans écraser le travail des autres.',
    tags: ['Reprise des données', 'Multi-utilisateur', 'Historique'],
    photo: '/images/caps/app-remplacement-excel.png',
  },
];

export default function ApplicationsMetierPage() {
  return (
    <ServicePage
      slug="applications-metier"
      h1="Applications et outils métier sur mesure"
      schemaDescription={description}
      intro={
        <p>
          Un outil interne adapté à votre activité, c’est souvent ce qui fait gagner du temps là où le tableur ne suffit plus. On développe des applications sur mesure pour les équipes qui ont des besoins spécifiques : gestion, suivi, coordination, reporting.
        </p>
      }
      listTitle="Ce qu’on peut construire"
      listIntro="Les outils qu’on développe pour les entreprises du Gard et d’Occitanie. Chacun est construit autour de vos données et de vos habitudes de travail."
      capabilities={CAPABILITIES}
      approachTitle="Comment ça se passe"
      approach={
        <p>
          Chaque projet commence par un audit de vos processus actuels. On identifie ce qui ralentit l’équipe, ce qui se fait encore à la main, ce qui peut être simplifié. On définit ensuite l’outil qui correspond, pas plus, pas moins, et on construit.
        </p>
      }
      cta={{ label: 'Parler de votre projet', href: '/contact' }}
      ctaBannerTitle="Un outil interne en tête ?"
    />
  );
}
