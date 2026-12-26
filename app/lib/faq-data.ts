/**
 * Source unique de la FAQ : la page et le balisage FAQPage sont générés d'ici.
 * Les réponses acceptent les liens au format [libellé](/chemin).
 */
export type FaqItem = { q: string; a: string };
export type FaqGroup = { id: string; title: string; items: FaqItem[] };

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: 'tarifs',
    title: 'Tarifs et paiement',
    items: [
      {
        q: 'Combien coûte un site internet ?',
        a: 'Un site vitrine commence à 790 €, une boutique en ligne à 1 290 €. Le prix final dépend du nombre de pages, du volume de produits et des fonctionnalités. Il est fixé dans le devis, avant de commencer. Le détail est sur la page [Sites web et e-commerce](/services/sites-web-ecommerce).',
      },
      {
        q: 'Combien coûte une application métier ou une automatisation ?',
        a: 'C’est toujours sur devis, parce que deux projets ne se ressemblent pas. On échange sur votre besoin, puis vous recevez une estimation gratuite sous 24 heures.',
      },
      {
        q: 'Comment se passe le paiement ?',
        a: '50 % à la commande, 50 % à la livraison, par virement, carte bancaire ou PayPal. Vous recevez une facture détaillée. La TVA ne s’applique pas (micro-entreprise, article 293 B du CGI) : le prix du devis est le prix que vous payez.',
      },
      {
        q: 'Est-ce que je peux voir le résultat avant de m’engager ?',
        a: 'Oui, pour un site. On prépare une maquette gratuite, et vous décidez ensuite. Aucun paiement n’est demandé à ce stade.',
      },
    ],
  },
  {
    id: 'deroulement',
    title: 'Délais et déroulement',
    items: [
      {
        q: 'Combien de temps faut-il pour créer un site ?',
        a: '7 à 15 jours pour un site vitrine, 2 à 4 semaines pour une boutique en ligne. Pour une application, le délai dépend du périmètre et figure dans la proposition. Le plus souvent, ce qui rallonge un projet, ce sont les textes et les photos qui arrivent tard.',
      },
      {
        q: 'Que dois-je fournir pour commencer ?',
        a: 'Une description de votre activité, vos coordonnées, votre logo et vos photos si vous en avez. Un questionnaire de démarrage vous guide pour le reste.',
      },
      {
        q: 'Et si je ne sais pas quoi écrire ?',
        a: 'On rédige les textes avec vous, à partir de votre activité et de vos réponses au questionnaire. Vous relisez et vous validez.',
      },
      {
        q: 'Que se passe-t-il si le résultat ne me convient pas ?',
        a: 'Vous suivez l’avancement à chaque étape, donc les désaccords se règlent tôt. Deux séries de corrections sont incluses dans chaque forfait. Si quelque chose ne va toujours pas, on en parle directement.',
      },
      {
        q: 'Travaillez-vous en dehors de Nîmes ?',
        a: 'Oui, partout en France, par visio, téléphone, email ou WhatsApp. À Nîmes et dans les environs, on peut aussi se déplacer chez vous.',
      },
    ],
  },
  {
    id: 'sites-web',
    title: 'Sites web et e-commerce',
    items: [
      {
        q: 'Le référencement est-il inclus ?',
        a: 'Oui, les bases sont comprises dans chaque site : structure des pages, balises, sitemap, vitesse de chargement et référencement local. En revanche, personne ne peut garantir une position sur Google. Si vous avez déjà un site, l’[audit gratuit](/audit) montre ce qui le freine.',
      },
      {
        q: 'Travaillez-vous avec WordPress, Webflow ou Magento ?',
        a: 'Non. Les sites et les boutiques sont développés sur mesure en Next.js, sans thème, constructeur de pages ni plugins à maintenir. On explique ce choix dans l’article [Pourquoi WordPress ralentit votre site](/blog/pourquoi-wordpress-ralentit-votre-site).',
      },
      {
        q: 'Pouvez-vous refaire mon site actuel sans perdre mon référencement ?',
        a: 'C’est l’objectif de chaque refonte. On commence par un audit, on garde les contenus qui fonctionnent et on redirige les anciennes adresses vers les nouvelles. Des variations de position restent possibles pendant les semaines qui suivent.',
      },
      {
        q: 'Est-ce que je pourrai modifier mon site moi-même ?',
        a: 'Oui, si vous en avez besoin. On peut ajouter un espace d’administration pour publier vos textes, photos et articles sans toucher au code. Si vous modifiez votre site deux fois par an, il est souvent plus simple de nous envoyer les changements.',
      },
      {
        q: 'Prenez-vous une commission sur les ventes de ma boutique ?',
        a: 'Non. La boutique vous appartient et il n’y a pas de commission de plateforme. Seuls s’appliquent les frais de Stripe, le service de paiement, sur chaque transaction.',
      },
    ],
  },
  {
    id: 'applications',
    title: 'Applications métier',
    items: [
      {
        q: 'Quand une application vaut-elle mieux qu’un tableur ou un logiciel existant ?',
        a: 'Quand plusieurs personnes modifient le même fichier, que les données sont saisies deux fois ou que votre logiciel vous oblige à contourner ses limites. Si un outil du marché suffit, on vous le dit. Des exemples sont sur la page [Applications métier](/services/applications-metier).',
      },
      {
        q: 'Pouvez-vous reprendre nos données Excel ?',
        a: 'Oui. Les données de vos tableurs sont importées dans l’application, puis les saisies sont contrôlées. Plusieurs personnes peuvent travailler en même temps sans s’écraser.',
      },
      {
        q: 'L’application peut-elle se connecter à nos outils actuels ?',
        a: 'Oui, si ces outils proposent une API ou un export de données. CRM, facturation, paiement, agenda : on vérifie ce qui est possible avant de chiffrer.',
      },
      {
        q: 'Développez-vous des applications pour iPhone et Android ?',
        a: 'On développe des applications web qui s’installent sur le téléphone, sur iPhone comme sur Android, sans passer par les stores. On ne fait pas d’applications natives publiées sur l’App Store ou Google Play.',
      },
    ],
  },
  {
    id: 'automatisation-ia',
    title: 'Automatisation et IA',
    items: [
      {
        q: 'Quelles tâches peut-on automatiser ?',
        a: 'Celles qui reviennent souvent et suivent toujours les mêmes règles : relances de devis et de factures, saisie de documents, notifications, rapports hebdomadaires, transfert de données entre logiciels. La page [Automatisation et IA](/services/automatisation-ia) détaille chaque cas.',
      },
      {
        q: 'Faut-il changer nos logiciels ?',
        a: 'En général, non. On relie les outils que vous utilisez déjà, avec n8n ou Zapier quand cela suffit, et avec du développement sur mesure dans les autres cas.',
      },
      {
        q: 'Un agent IA peut-il se tromper ?',
        a: 'Oui. C’est pourquoi il traite les demandes simples et transmet le reste à une personne de votre équipe, avec le contexte. Quand une règle fixe suffit, on évite l’IA : c’est plus simple et plus fiable.',
      },
      {
        q: 'Par où commencer ?',
        a: 'Par une seule tâche, celle qui vous prend le plus de temps chaque semaine. L’[audit gratuit](/audit) sert à la repérer et à vérifier que l’automatiser vaut le coût.',
      },
    ],
  },
  {
    id: 'apres',
    title: 'Après la mise en ligne',
    items: [
      {
        q: 'Que comprend le suivi après la livraison ?',
        a: 'Pendant 30 jours, on corrige gratuitement les dysfonctionnements liés au développement. Ensuite, les mises à jour et les évolutions se décident avec vous, selon vos besoins.',
      },
      {
        q: 'L’hébergement et le nom de domaine sont-ils inclus ?',
        a: 'Oui, la première année, pour les sites. Ensuite, il reste à payer le renouvellement du nom de domaine, 10 à 15 € par an. Vous pouvez le gérer vous-même ou nous le confier.',
      },
    ],
  },
];

/** Texte brut pour le balisage : les liens deviennent leur libellé. */
export const plainAnswer = (a: string) => a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
