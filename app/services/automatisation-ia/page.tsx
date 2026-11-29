import { BellRing, Bot, FileText, FileStack, Plug, Workflow } from 'lucide-react';
import ServicePage from '../../components/site/ServicePage';
import { pageMetadata } from '../../lib/site';

const description =
  'AtelierCode automatise vos processus métier et intègre des agents IA pour les entreprises en Occitanie. Qualification de leads, traitement de documents, intégrations. Audit gratuit.';

export const metadata = pageMetadata({
  title: 'Automatisation et agents IA pour entreprises — AtelierCode Nîmes',
  description,
  path: '/services/automatisation-ia',
});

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
      capabilities={[
        {
          icon: Workflow,
          title: 'Automatisation de workflows',
          text: 'On cartographie les tâches répétitives et on les enchaîne automatiquement entre vos outils : n8n ou Zapier quand c’est suffisant, du développement sur mesure quand ça ne l’est pas.',
          tags: ['n8n', 'Zapier', 'Scripts sur mesure'],
        },
        {
          icon: Bot,
          title: 'Agents IA : qualification, réponse, routage',
          text: 'Un agent lit les demandes entrantes (formulaire, email), les qualifie, répond aux questions simples et transmet le reste à la bonne personne, avec le contexte.',
          tags: ['Tri des demandes', 'Réponses types', 'Relais vers un humain'],
        },
        {
          icon: FileText,
          title: 'Traitement de documents',
          text: 'Factures, bons de livraison, devis, CV : les informations utiles sont extraites automatiquement et rangées au bon endroit dans vos outils.',
          tags: ['Lecture de PDF', 'Extraction de données', 'Classement'],
        },
        {
          icon: Plug,
          title: 'Intégrations entre logiciels',
          text: 'Votre CRM, votre outil de facturation et votre site parlent enfin entre eux : les données circulent sans copier-coller ni double saisie.',
          tags: ['API', 'Synchronisation', 'Webhooks'],
        },
        {
          icon: BellRing,
          title: 'Notifications et alertes automatisées',
          text: 'Un devis signé, un stock bas, un paiement en retard : la bonne personne est prévenue au bon moment, sur le bon canal.',
          tags: ['Email', 'SMS', 'Slack ou Teams'],
        },
        {
          icon: FileStack,
          title: 'Génération de documents',
          text: 'Devis, contrats, rapports : générés à partir de vos données, au bon format, prêts à envoyer ou à signer.',
          tags: ['PDF', 'Modèles', 'Envoi automatique'],
        },
      ]}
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
