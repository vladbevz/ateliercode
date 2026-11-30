import {
  BellRing,
  Bot,
  BookOpen,
  ChartLine,
  FileStack,
  FileText,
  Mail,
  MessagesSquare,
  Plug,
  RefreshCcw,
  ShoppingCart,
  Workflow,
} from 'lucide-react';
import ServicePage from '../../components/site/ServicePage';
import type { Capability } from '../../components/site/CapabilityGrid';
import { pageMetadata } from '../../lib/site';

const description =
  'AtelierCode automatise vos processus métier et intègre des agents IA pour les entreprises en Occitanie. Qualification de leads, traitement de documents, intégrations. Audit gratuit.';

export const metadata = pageMetadata({
  title: 'Automatisation et agents IA pour entreprises — AtelierCode Nîmes',
  description,
  path: '/services/automatisation-ia',
});

const CAPABILITIES: Capability[] = [
  {
    icon: Workflow,
    title: 'Automatisation de workflows',
    text: 'On cartographie les tâches qui reviennent chaque semaine et on les enchaîne automatiquement entre vos outils : n8n ou Zapier quand c’est suffisant, du développement sur mesure quand ça ne l’est pas.',
    tags: ['n8n', 'Zapier', 'Scripts sur mesure'],
    photo: '/images/caps/auto-workflows.png',
  },
  {
    icon: Bot,
    title: 'Agents IA : qualification et routage',
    text: 'Un agent lit les demandes entrantes (formulaire, email), les qualifie, répond aux questions simples et transmet le reste à la bonne personne, avec le contexte.',
    tags: ['Tri des demandes', 'Réponses types', 'Relais vers un humain'],
    photo: '/images/caps/auto-agents-ia.png',
  },
  {
    icon: MessagesSquare,
    title: 'Assistant conversationnel pour votre site',
    text: 'Un assistant qui répond aux visiteurs à partir de vos propres contenus (services, tarifs, horaires), propose un rendez-vous et vous transmet les demandes qualifiées.',
    tags: ['Basé sur vos contenus', 'Prise de rendez-vous', 'Disponible 24 h/24'],
    photo: '/images/caps/auto-assistant-site.png',
  },
  {
    icon: FileText,
    title: 'Traitement de documents',
    text: 'Factures, bons de livraison, devis, CV : les informations utiles sont extraites automatiquement, vérifiées et rangées au bon endroit dans vos outils.',
    tags: ['Lecture de PDF et scans', 'Extraction de données', 'Classement'],
    photo: '/images/caps/auto-documents.png',
  },
  {
    icon: Plug,
    title: 'Intégrations entre logiciels',
    text: 'Votre CRM, votre outil de facturation et votre site parlent enfin entre eux : les données circulent sans copier-coller ni double saisie.',
    tags: ['API', 'Webhooks', 'Synchronisation'],
    photo: '/images/caps/auto-integrations.png',
  },
  {
    icon: BellRing,
    title: 'Notifications et alertes',
    text: 'Un devis signé, un stock bas, un paiement en retard : la bonne personne est prévenue au bon moment, sur le bon canal.',
    tags: ['Email', 'SMS', 'Slack ou Teams'],
    photo: '/images/caps/auto-notifications.png',
  },
  {
    icon: FileStack,
    title: 'Génération de documents',
    text: 'Devis, contrats, attestations, rapports : générés à partir de vos données, au bon format, prêts à envoyer ou à signer.',
    tags: ['PDF', 'Modèles personnalisés', 'Envoi automatique'],
    photo: '/images/caps/auto-generation.png',
  },
  {
    icon: RefreshCcw,
    title: 'Relances automatiques',
    text: 'Devis sans réponse, factures impayées, demandes d’avis après une intervention : les relances partent seules, au bon rythme, et s’arrêtent dès que le client répond.',
    tags: ['Devis', 'Impayés', 'Avis clients'],
    photo: '/images/caps/auto-relances.png',
  },
  {
    icon: ShoppingCart,
    title: 'Synchronisation boutique, stocks et compta',
    text: 'Commandes en ligne, niveaux de stock, factures et comptabilité restent alignés automatiquement, sans ressaisie entre la boutique et le back-office.',
    tags: ['Commandes', 'Stocks', 'Export comptable'],
    photo: '/images/caps/auto-sync-boutique.png',
  },
  {
    icon: ChartLine,
    title: 'Rapports automatiques',
    text: 'Chaque lundi, un récapitulatif clair (ventes, interventions, demandes reçues) arrive dans votre boîte mail, sans que personne ait à le préparer.',
    tags: ['Rapport hebdomadaire', 'Indicateurs', 'Envoi programmé'],
    photo: '/images/caps/auto-rapports.png',
  },
  {
    icon: BookOpen,
    title: 'Assistant IA interne',
    text: 'Vos procédures, fiches techniques et documents deviennent interrogeables en langage naturel : l’équipe trouve la réponse sans fouiller dix dossiers.',
    tags: ['Recherche dans vos documents', 'FAQ interne', 'Accès contrôlé'],
    photo: '/images/caps/auto-assistant-interne.png',
  },
  {
    icon: Mail,
    title: 'Emails et suivi commercial automatisés',
    text: 'Séquences de bienvenue, suivi des prospects, segmentation de vos contacts : les bons messages partent au bon moment, depuis votre CRM.',
    tags: ['Séquences email', 'Segmentation', 'CRM'],
    photo: '/images/caps/auto-emails.png',
  },
];

export default function AutomatisationIaPage() {
  return (
    <ServicePage
      slug="automatisation-ia"
      h1="Automatisation et agents IA pour votre activité"
      schemaDescription={description}
      intro={
        <p>
          Certaines tâches se répètent chaque semaine sans nécessiter d’intervention humaine. Qualification de prospects entrants, envoi de notifications, traitement de formulaires, génération de documents, synchronisation entre logiciels : ces flux peuvent tourner seuls.
        </p>
      }
      listTitle="Ce qu’on fait"
      listIntro="On part des tâches qui reviennent chaque semaine dans votre activité, puis on choisit l’outil le plus simple qui les fait tourner seules."
      capabilities={CAPABILITIES}
      approachTitle="Ce que ça change"
      approach={
        <p>
          Moins de temps passé sur des tâches répétitives. Des processus qui tournent même quand l’équipe est occupée ailleurs. Et des données disponibles sans avoir à les saisir à la main.
        </p>
      }
      cta={{ label: 'Voir si votre cas s’y prête', href: '/contact' }}
      ctaBannerTitle="Une tâche qui revient chaque semaine ?"
    />
  );
}
