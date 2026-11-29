import Link from 'next/link';
import {
  ButtonLink,
  CTABanner,
  Container,
  Marquee,
  Section,
  ServiceCard,
  ServiceGrid,
  SplitHeading,
} from './components/site/ui';
import { HeroPhotos, HeroRotation, HeroWord, type HeroSlide } from './components/site/hero';
import ProcessScroll from './components/site/ProcessScroll';
import RevealImage from './components/site/RevealImage';
import { PHOTOS } from './lib/images';
import { pageMetadata } from './lib/site';
import { villes } from './lib/villes-data';

export const metadata = pageMetadata({
  title: 'Agence web à Nîmes — sites, applications métier, automatisation | AtelierCode',
  description:
    'AtelierCode, agence web à Nîmes : sites web, applications métier et automatisation sur mesure pour les entreprises du Gard et d’Occitanie. Audit gratuit et sans engagement.',
  path: '/',
});

const HERO_SLIDES: HeroSlide[] = [
  { word: 'sites web', photo: PHOTOS.websiteLaptop, label: 'Sites web & e-commerce', href: '/services/sites-web-ecommerce' },
  { word: 'applications', photo: PHOTOS.dashboardLaptop, label: 'Applications & outils métier', href: '/services/applications-metier' },
  { word: 'automatisations', photo: PHOTOS.aiKey, label: 'Automatisation & IA', href: '/services/automatisation-ia' },
];

const STEPS = [
  {
    title: 'Audit',
    body: (
      <>
        <p>On analyse votre situation : site existant, processus internes, outils en place.</p>
        <p>C’est gratuit et ça ne vous engage à rien.</p>
      </>
    ),
  },
  {
    title: 'Proposition',
    body: (
      <>
        <p>On définit ensemble ce qu’on construit, pourquoi, et comment.</p>
        <p>Délai, budget, périmètre : tout est posé avant de commencer.</p>
      </>
    ),
  },
  {
    title: 'Réalisation',
    body: (
      <>
        <p>Développement, tests, mise en ligne. Vous suivez l’avancement à chaque étape.</p>
        <p>Vous gardez la main après.</p>
      </>
    ),
  },
];

export default function Home() {
  const zones = [{ slug: 'nimes', nom: 'Nîmes' }, ...villes.map((v) => ({ slug: v.slug, nom: v.nom }))];

  return (
    <>
      {/* Hero — tient dans un écran : texte à gauche, photo synchronisée avec le mot rotatif à droite */}
      <section aria-labelledby="hero-title" className="border-b border-gray-200 bg-white text-gray-900">
        <HeroRotation slides={HERO_SLIDES}>
          <Container className="py-12 md:py-16 lg:flex lg:min-h-[calc(100svh-72px)] lg:max-h-[58rem] lg:items-center">
            <div className="grid w-full items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <SplitHeading
                  id="hero-title"
                  text={'Agence web à Nîmes — développement sur mesure pour les entreprises'}
                  className="text-[2.35rem] leading-[1.04] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-semibold tracking-[-0.04em] text-balance"
                />

                <p className="mt-6 text-xl sm:text-2xl md:text-3xl font-semibold tracking-[-0.03em] text-gray-400">
                  <span className="sr-only">On construit vos sites web, applications et automatisations.</span>
                  <span aria-hidden="true">
                    On construit vos{' '}
                    <HeroWord className="text-gray-900 underline decoration-gray-300 decoration-2 underline-offset-[0.18em]" />
                  </span>
                </p>

                <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-gray-600 text-pretty">
                  Sites web, applications métier, automatisation. On conçoit et développe les outils numériques dont votre activité a besoin.
                </p>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="/audit">Demander un audit gratuit</ButtonLink>
                  <ButtonLink href="/realisations" variant="secondary">Voir nos réalisations</ButtonLink>
                </div>
              </div>

              <div className="lg:col-span-5">
                <HeroPhotos className="aspect-4/3 w-full sm:aspect-16/10 lg:aspect-4/5 lg:max-h-[68svh]" />
              </div>
            </div>
          </Container>
        </HeroRotation>
      </section>

      <Marquee items={['Applications', 'Automatisation', 'Sites web', 'Nîmes', 'Développement sur mesure', 'Audit gratuit']} />

      {/* Services — tuiles photo + titre, description au survol */}
      <Section divider={false} labelledBy="services-title">
        <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
          <h2 id="services-title" className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-gray-900">
            Ce qu’on fait
          </h2>
          <p className="max-w-md text-gray-600">
            Trois métiers, une même méthode : comprendre votre activité avant d’écrire une ligne de code.
          </p>
        </div>
        <ServiceGrid>
          <ServiceCard href="/services/applications-metier" title="Applications & outils métier" photo={PHOTOS.mobileApp}>
            <p>Tableaux de bord, suivi de flotte, gestion d’équipes, portails clients.</p>
            <p>Du logiciel construit pour votre façon de travailler, pas l’inverse.</p>
          </ServiceCard>
          <ServiceCard href="/services/automatisation-ia" title="Automatisation & IA" photo={PHOTOS.phoneLaptop}>
            <p>Notifications automatiques, traitement de documents, agents IA.</p>
            <p>Les tâches répétitives gérées sans intervention humaine.</p>
          </ServiceCard>
          <ServiceCard href="/services/sites-web-ecommerce" title="Sites web & e-commerce" photo={PHOTOS.devWorkspace}>
            <p>Vitrine, catalogue, boutique en ligne.</p>
            <p>Rapide, sécurisé, optimisé pour le référencement local.</p>
          </ServiceCard>
        </ServiceGrid>
      </Section>

      {/* Méthode — progression pilotée par le scroll */}
      <Section id="methode" tone="muted">
        <ProcessScroll
          titleId="methode-title"
          title="Comment on travaille"
          intro={<p>Trois étapes, toujours dans cet ordre. Rien n’est construit avant que le périmètre soit clair.</p>}
          steps={STEPS}
        />
      </Section>

      {/* Ancrage local — fond clair, photo des Arènes à côté du texte */}
      <Section labelledBy="local-title">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h2 id="local-title" className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-gray-900 text-balance">
              Basés à Nîmes
            </h2>
            <p className="mt-6 max-w-[56ch] text-lg md:text-xl leading-relaxed text-gray-600 text-pretty">
              On travaille pour des entreprises du Gard et de l’Occitanie. Artisans, commerçants, PME, transporteurs : on connaît le tissu économique local et on intervient directement chez vous si besoin.
            </p>
            <p className="mt-10 text-sm text-gray-500">Zones d’intervention</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {zones.map((z) => (
                <li key={z.slug}>
                  <Link
                    href={`/agence-web/${z.slug}`}
                    className="inline-flex h-10 items-center rounded-full border border-gray-200 bg-white px-4 text-[15px] text-gray-700 transition-colors duration-150 hover:border-gray-900 hover:text-gray-900"
                  >
                    {z.nom}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <figure className="lg:col-span-6">
            <RevealImage photo={PHOTOS.nimesArenes} parallax sizes="(min-width: 1024px) 540px, 90vw" className="aspect-4/3" />
            <figcaption className="mt-3 text-xs text-gray-500">
              Les Arènes de Nîmes. Photo : Krzysztof,{' '}
              <a
                href="https://unsplash.com/photos/an-ancient-roman-amphitheater-Gj6xH5v5UPU"
                className="underline underline-offset-2 hover:text-gray-900"
                target="_blank"
                rel="noopener noreferrer"
              >
                Unsplash
              </a>
            </figcaption>
          </figure>
        </div>
      </Section>

      <CTABanner
        title="Un projet ? Une question ?"
        text="L’audit est gratuit et sans engagement. On répond sous 24 heures."
        href="/audit"
        label="Demander un audit gratuit"
        photo={PHOTOS.teamMeeting}
      />
    </>
  );
}
