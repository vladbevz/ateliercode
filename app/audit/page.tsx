import Link from 'next/link';
import { Gauge, FileSearch, MapPin, MousePointerClick, Workflow, Check, Plus } from 'lucide-react';
import Audit from '../components/Audit';
import FormContact from '../components/site/FormContact';
import { Container, JsonLd, Prose, Section } from '../components/site/ui';
import { MotionItem, MotionList } from '../components/site/motion';
import RevealImage from '../components/site/RevealImage';
import { PHOTOS } from '../lib/images';
import { breadcrumbSchema, pageMetadata } from '../lib/site';

export const metadata = pageMetadata({
  title: 'Audit SEO gratuit à Nîmes et dans le Gard | AtelierCode',
  description:
    'Audit SEO gratuit de votre site à Nîmes et dans le Gard : performances, SEO local, contenu et processus internes. Rapport sous 48h, sans engagement.',
  path: '/audit',
});

const CHECKS = [
  {
    icon: Gauge,
    title: 'SEO technique',
    intro: 'Ce que Google doit pouvoir faire sans effort : trouver, lire et charger vos pages.',
    items: [
      'Indexation : robots.txt, sitemap, balises canonical',
      'Vitesse de chargement et Core Web Vitals (LCP, CLS, INP)',
      'Affichage et ergonomie sur mobile',
      'HTTPS, en-têtes de sécurité, certificat',
      'Pages en erreur 404 et chaînes de redirections',
      'Données structurées (Schema.org)',
    ],
  },
  {
    icon: FileSearch,
    title: 'Contenu et SEO on-page',
    intro: 'Ce que chaque page dit, et si elle le dit d’une façon que Google comprend.',
    items: [
      'Balises title et meta description',
      'Structure des titres H1, H2, H3',
      'Mots-clés et intention de recherche de vos clients',
      'Maillage interne entre vos pages',
      'Images : poids, format, texte alternatif',
      'Contenu dupliqué ou trop mince',
    ],
  },
  {
    icon: MapPin,
    title: 'SEO local',
    intro: 'Ce qui vous fait apparaître quand quelqu’un cherche votre métier près de chez lui.',
    items: [
      'Fiche Google Business Profile : catégories, horaires, photos',
      'Cohérence nom, adresse, téléphone sur les annuaires',
      'Avis clients : volume, fraîcheur, réponses',
      'Pages locales par ville ou zone d’intervention',
      'Présence sur Google Maps',
    ],
  },
  {
    icon: MousePointerClick,
    title: 'Expérience et conversion',
    intro: 'Ce qui se passe une fois le visiteur arrivé : trouve-t-il comment vous contacter ?',
    items: [
      'Parcours du visiteur jusqu’à la prise de contact',
      'Formulaires, boutons d’appel et de devis',
      'Accessibilité : contrastes, navigation au clavier',
      'Lisibilité et points de friction',
    ],
  },
  {
    icon: Workflow,
    title: 'Processus internes',
    optional: true,
    intro: 'Si vous le souhaitez, on regarde aussi l’envers du décor.',
    items: [
      'Comment les demandes sont reçues et traitées',
      'Les tâches qui se font encore à la main',
      'Les outils qui ne communiquent pas entre eux',
      'Ce qui pourrait être simplifié ou automatisé',
    ],
  },
];

const FAQ = [
  {
    q: 'L’audit est-il vraiment gratuit ?',
    a: 'Oui. L’audit complet est gratuit et ne vous engage à rien. Si des améliorations s’imposent, on vous fait une proposition, et c’est vous qui décidez.',
  },
  {
    q: 'Quelle différence entre l’audit express et l’audit complet ?',
    a: 'L’audit express est automatique : il mesure votre site en moins d’une minute (vitesse, SEO technique, sécurité, mobile). L’audit complet est réalisé par une personne : il couvre aussi le contenu, le SEO local et, si vous le souhaitez, vos processus internes, avec des recommandations classées par priorité.',
  },
  {
    q: 'Faut-il me donner des accès à mon site ?',
    a: 'Non. L’analyse repose sur ce qui est visible publiquement. Si vous avez Google Search Console ou Google Analytics, un accès en lecture permet d’aller plus loin, mais ce n’est pas nécessaire.',
  },
  {
    q: 'Combien de temps faut-il pour recevoir le rapport ?',
    a: 'Le rapport complet vous est envoyé sous 48 heures après votre demande.',
  },
];

export default function AuditPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: 'Accueil', path: '/' }, { name: 'Audit digital gratuit', path: '/audit' }]),
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          },
        ]}
      />

      {/* En-tête + audit express immédiatement */}
      <section aria-labelledby="audit-title" className="bg-white pt-8 pb-16 md:pt-12 md:pb-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-7">
              <h1
                id="audit-title"
                className="text-[2.5rem] leading-[1.05] sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] text-gray-900 text-balance"
              >
                Audit SEO et digital gratuit, à Nîmes et dans le Gard
              </h1>
              <Prose className="mt-8 md:text-xl">
                <p>
                  Avant de proposer quoi que ce soit, on regarde ce qui existe. En 48 heures, on analyse votre présence en ligne et vos outils actuels, et on vous remet un rapport sur ce qui fonctionne et ce qui peut être amélioré.
                </p>
              </Prose>
            </div>
            <dl className="grid grid-cols-3 border-t border-gray-200 pt-6 text-[15px] lg:col-span-5">
              <div>
                <dt className="text-gray-500">Délai</dt>
                <dd className="mt-1 font-medium text-gray-900">48 heures</dd>
              </div>
              <div>
                <dt className="text-gray-500">Prix</dt>
                <dd className="mt-1 font-medium text-gray-900">Gratuit</dd>
              </div>
              <div>
                <dt className="text-gray-500">Engagement</dt>
                <dd className="mt-1 font-medium text-gray-900">Aucun</dd>
              </div>
            </dl>
          </div>

          <div className="mt-12 rounded-xl border border-gray-200 bg-gray-50 p-6 sm:p-10 md:mt-16">
            <Audit />
            <p className="mt-6 text-[15px] text-gray-600">
              Pour une analyse complète par un humain, avec le SEO local et des recommandations classées :{' '}
              <a href="#demande" className="font-medium text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900">
                demander l’audit complet
              </a>
              .
            </p>
          </div>
        </Container>
      </section>

      {/* Qu'est-ce qu'un audit SEO */}
      <Section labelledBy="seo-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7">
            <h2 id="seo-title" className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-gray-900 text-balance">
              Qu’est-ce qu’un audit SEO ?
            </h2>
            <Prose className="mt-8">
              <p>
                Un audit SEO, c’est un bilan de santé de votre site vu par Google. Il répond à une question simple : pourquoi votre site apparaît, ou n’apparaît pas, quand vos clients cherchent ce que vous faites.
              </p>
              <p>
                On vérifie trois choses. Que Google peut accéder à vos pages et les charger vite. Que chaque page parle clairement de ce que vous proposez, avec les mots que vos clients utilisent. Et que votre entreprise est bien identifiée localement, sur Google Maps et dans les annuaires.
              </p>
              <p>
                Le résultat n’est pas une note sur 100 : c’est une liste de corrections, classées de la plus utile à la moins urgente, que vous pouvez faire vous-même ou nous confier.
              </p>
            </Prose>
          </div>
          <div className="lg:col-span-5">
            <RevealImage photo={PHOTOS.auditReport} parallax sizes="(min-width: 1024px) 440px, 90vw" className="aspect-4/3 lg:aspect-4/5" />
          </div>
        </div>
      </Section>

      {/* Audit local */}
      <Section labelledBy="local-title">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <h2 id="local-title" className="text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-gray-900 text-balance lg:col-span-5">
            Un audit SEO pour les entreprises de Nîmes et du Gard
          </h2>
          <Prose className="lg:col-span-7">
            <p>
              Un plombier à Nîmes n’a pas les mêmes concurrents qu’une boutique qui vend dans toute la France. L’audit complet part donc des recherches que font vos clients ici : votre métier, votre ville et les communes où vous intervenez.
            </p>
            <p>
              On compare votre site et votre fiche Google à ceux des entreprises qui apparaissent avant vous, puis on vous dit ce qui explique l’écart. À Nîmes et dans les environs, on peut vous présenter le rapport de vive voix.
            </p>
            <p>
              Si le rapport conclut qu’il vaut mieux repartir sur de bonnes bases, notre{' '}
              <Link href="/agence-web/nimes" className="font-medium text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900">
                agence web à Nîmes
              </Link>{' '}
              peut s’occuper de la refonte.
            </p>
          </Prose>
        </div>
      </Section>

      {/* Ce qu'on vérifie */}
      <Section tone="muted" labelledBy="analyse-title">
        <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
          <h2 id="analyse-title" className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-gray-900">
            Ce qu’on analyse
          </h2>
          <p className="max-w-md text-gray-600">Le détail des points vérifiés dans l’audit complet.</p>
        </div>
        <MotionList stagger={0.08} className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {CHECKS.map(({ icon: Icon, title, intro, items, optional }, i) => (
            <MotionItem
              key={title}
              className={`flex ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'} ${i === CHECKS.length - 1 && CHECKS.length % 2 === 1 ? 'md:col-span-2 lg:col-span-2' : ''}`}
            >
              <article className="flex w-full flex-col rounded-lg border border-gray-200 bg-white p-7 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-md border border-gray-200 text-gray-900">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  {optional && <span className="rounded-full border border-gray-200 px-3 py-1 text-sm text-gray-600">Optionnel</span>}
                </div>
                <h3 className="mt-6 text-2xl font-semibold tracking-[-0.02em] text-gray-900">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-gray-600">{intro}</p>
                <ul className="mt-6 space-y-2.5 border-t border-gray-100 pt-6">
                  {items.map((item) => (
                    <li key={item} className="flex gap-3 text-[15px] leading-snug text-gray-900">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </MotionItem>
          ))}
        </MotionList>
      </Section>

      {/* Express vs complet */}
      <Section labelledBy="formules-title">
        <h2 id="formules-title" className="mb-10 text-3xl md:mb-12 md:text-5xl font-semibold tracking-[-0.03em] text-gray-900 text-balance">
          Audit express ou audit complet ?
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col rounded-lg border border-gray-200 p-7 md:p-10">
            <p className="text-[15px] text-gray-500">Automatique, en moins d’une minute</p>
            <h3 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-gray-900">Audit express</h3>
            <ul className="mt-8 space-y-3 text-[16px] text-gray-900">
              {['Vitesse et Core Web Vitals sur mobile et ordinateur', 'Points SEO techniques de la page d’accueil', 'Sécurité : HTTPS, en-têtes, DNS', 'Résultats expliqués en langage clair'].map((t) => (
                <li key={t} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />{t}</li>
              ))}
            </ul>
            <a href="#verifier" className="mt-10 inline-flex h-12 w-fit items-center rounded-md border border-gray-300 px-6 text-[15px] font-medium text-gray-900 transition-colors hover:border-gray-900">
              Lancer l’audit express
            </a>
          </div>
          <div className="flex flex-col rounded-lg bg-gray-900 p-7 text-white md:p-10">
            <p className="text-[15px] text-gray-400">Réalisé par une personne, sous 48 heures</p>
            <h3 className="mt-2 text-3xl font-semibold tracking-[-0.025em]">Audit complet</h3>
            <ul className="mt-8 space-y-3 text-[16px]">
              {['Tout ce que mesure l’audit express, sur l’ensemble du site', 'Contenu, mots-clés et structure des pages', 'SEO local : Google Business Profile, annuaires, avis', 'Processus internes, si vous le souhaitez', 'Recommandations classées par priorité'].map((t) => (
                <li key={t} className="flex gap-3"><Plus className="mt-1 h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />{t}</li>
              ))}
            </ul>
            <a href="#demande" className="mt-10 inline-flex h-12 w-fit items-center rounded-md bg-white px-6 text-[15px] font-medium text-gray-900 transition-colors hover:bg-gray-200">
              Demander l’audit complet
            </a>
          </div>
        </div>
      </Section>

      {/* Ce que vous recevez + formulaire */}
      <Section id="demande" tone="muted" labelledBy="recu-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="recu-title" className="text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-gray-900">
              Ce que vous recevez
            </h2>
            <Prose className="mt-6">
              <p>
                Un rapport structuré avec les points prioritaires, des recommandations concrètes, et si pertinent, une proposition d’accompagnement.
              </p>
              <p className="font-medium text-gray-900">Gratuit. Sans engagement.</p>
            </Prose>
            <RevealImage photo={PHOTOS.auditPrint} parallax sizes="(min-width: 1024px) 440px, 90vw" className="mt-10 aspect-4/3" />
          </div>
          <div className="lg:col-span-7">
            <h3 className="mb-6 text-2xl font-semibold tracking-[-0.02em] text-gray-900">Demander mon audit complet</h3>
            <FormContact variant="audit" />
          </div>
        </div>
      </Section>

      {/* FAQ audit */}
      <Section labelledBy="faq-audit-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <h2 id="faq-audit-title" className="lg:col-span-4 text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-gray-900">
            Questions fréquentes
          </h2>
          <div className="lg:col-span-8 border-t border-gray-200">
            {FAQ.map((f) => (
              <details key={f.q} className="faq-item group border-b border-gray-200">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium text-gray-900">
                  {f.q}
                  <Plus className="h-5 w-5 shrink-0 text-gray-500 transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="max-w-[62ch] pb-6 text-[17px] leading-relaxed text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
