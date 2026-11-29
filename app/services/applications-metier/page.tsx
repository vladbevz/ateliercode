import { BarChart3, CalendarCheck, ClipboardList, MapPin, Package, UserRound } from 'lucide-react';
import ServicePage from '../../components/site/ServicePage';
import { pageMetadata } from '../../lib/site';

const description =
  'AtelierCode développe des applications et outils de gestion sur mesure pour les entreprises à Nîmes et en Occitanie. Tableau de bord, suivi de flotte, portail client. Audit gratuit.';

export const metadata = pageMetadata({
  title: 'Applications métier sur mesure — AtelierCode Nîmes',
  description,
  path: '/services/applications-metier',
});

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
      listIntro="Six types d’outils qu’on développe le plus souvent. Chacun est construit autour de vos données et de vos habitudes de travail."
      capabilities={[
        {
          icon: BarChart3,
          title: 'Tableaux de bord et reporting en temps réel',
          text: 'On rassemble vos chiffres (ventes, production, interventions, trésorerie) dans un tableau de bord unique, mis à jour automatiquement. Fini les exports Excel recollés à la main chaque lundi.',
          tags: ['Indicateurs clés', 'Exports PDF et Excel', 'Accès par rôle'],
        },
        {
          icon: MapPin,
          title: 'Suivi de flotte et d’équipes terrain',
          text: 'Tournées, positions, temps passé, comptes rendus d’intervention : vos équipes saisissent depuis leur téléphone, vous suivez en direct depuis le bureau.',
          tags: ['Application mobile', 'Géolocalisation', 'Rapports d’intervention'],
        },
        {
          icon: CalendarCheck,
          title: 'Réservation et disponibilités',
          text: 'Agenda partagé, créneaux réservables en ligne, rappels automatiques et gestion des annulations, sans double réservation.',
          tags: ['Calendrier', 'Rappels email et SMS', 'Paiement en ligne'],
        },
        {
          icon: UserRound,
          title: 'Portails clients',
          text: 'Un espace sécurisé où vos clients retrouvent devis, factures, documents et avancement de leur dossier, sans avoir à vous appeler.',
          tags: ['Connexion sécurisée', 'Documents partagés', 'Suivi de dossier'],
        },
        {
          icon: Package,
          title: 'Gestion de commandes et de stocks',
          text: 'Entrées, sorties, seuils d’alerte, bons de commande : un outil qui suit votre logistique réelle au lieu de vous imposer celle d’un logiciel standard.',
          tags: ['Alertes de stock', 'Bons de commande', 'Historique complet'],
        },
        {
          icon: ClipboardList,
          title: 'Formulaires métier connectés',
          text: 'Check-lists, fiches de contrôle, demandes internes : chaque formulaire alimente directement votre base de données, sans ressaisie ni papier perdu.',
          tags: ['Validation des saisies', 'Signature', 'Base PostgreSQL'],
        },
      ]}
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
