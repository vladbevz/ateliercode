import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { Check } from 'lucide-react';
import { ButtonLink, CTABanner, Container, Prose, Section, ServiceCard, ServiceGrid, SplitHeading } from './ui';
import { HeroPhotos, HeroRotation, type HeroSlide } from './hero';
import { MotionItem, MotionList } from './motion';
import { PHOTOS } from '../../lib/images';
import { projects } from '../../lib/projects-data';

export type CityContent = {
  /** « à Alès », « au Grau-du-Roi »… */
  avecA: string;
  /** « d’Alès », « du Grau-du-Roi »… */
  avecDe: string;
  nom: string;
  heroIntro: string;
  localPoints: { icon: LucideIcon; title: string; desc: string }[];
  contenu: string[];
  contenuLink: { pre: string; label: string; href: string };
  zoneTitle: string;
  zoneText: string;
  zones: { name: string; dept: string; href: string }[];
  /** Types de projets détaillés (page principale de Nîmes uniquement). */
  projets?: { title: string; intro: string; items: { title: string; text: string; link: { label: string; href: string } }[] };
};

const SEGMENTS = [
  {
    title: 'Artisans & commerçants',
    desc: 'Plombier, boulanger, fleuriste, coiffeur : un site vitrine simple et efficace pour être trouvé sur Google Maps et générer des appels.',
    tags: ['Devis en ligne', 'Photos de réalisations', 'Avis clients'],
  },
  {
    title: 'Professions libérales',
    desc: 'Médecin, avocat, consultant, coach : une présence en ligne sobre qui inspire confiance et attire de nouveaux patients ou clients.',
    tags: ['Prise de rendez-vous', 'Présentation des services', 'Zone de chalandise'],
  },
  {
    title: 'PME & TPE locales',
    desc: 'Vous avez une équipe et des ambitions : votre site doit le refléter. Design sur mesure, SEO avancé, contenu pensé pour convertir.',
    tags: ['Catalogue produits', 'Blog professionnel', 'Formulaire de devis'],
  },
  {
    title: 'Créateurs & indépendants',
    desc: 'Photographe, designer, coach sportif, formateur : une vitrine qui raconte votre histoire et vend votre expertise.',
    tags: ['Portfolio', 'Tarifs et prestations', 'Contact direct'],
  },
];

const PLANS = [
  {
    name: 'Site vitrine',
    price: '790 €',
    from: true,
    pitch: 'Votre meilleur commercial, 24 h/24.',
    features: ['4 à 6 pages sur mesure', 'SEO local optimisé', '1 mois de suivi', 'Livré en 7 à 15 jours'],
    dark: false,
  },
  {
    name: 'E-commerce',
    price: '1 290 €',
    from: true,
    pitch: 'Vendez en ligne dès demain.',
    features: ['Boutique Stripe complète', 'Catalogue et gestion du stock', 'SEO e-commerce', 'Livré en 2 à 4 semaines'],
    dark: true,
  },
  {
    name: 'Application web',
    price: 'Sur devis',
    from: false,
    pitch: 'Un outil métier sur mesure.',
    features: ['React et Next.js sur mesure', 'Back-end, API, authentification', 'Tableau de bord d’administration', 'Estimation gratuite'],
    dark: false,
  },
];

/* Mêmes visuels produit que l'accueil (les réalisations ont leur propre section plus bas). */
const HERO_SLIDES: HeroSlide[] = [
  { word: 'sites web', photo: PHOTOS.heroSites, label: 'Sites web & e-commerce', href: '/services/sites-web-ecommerce' },
  { word: 'applications', photo: PHOTOS.heroApps, label: 'Applications & outils métier', href: '/services/applications-metier' },
  { word: 'automatisations', photo: PHOTOS.heroAuto, label: 'Automatisation & IA', href: '/services/automatisation-ia' },
];

export default function CityPage({ city }: { city: CityContent }) {
  return (
    <>
      {/* Hero clair : texte à gauche, réalisations qui défilent à droite */}
      <section aria-labelledby="city-title" className="border-b border-gray-200 bg-white">
        <HeroRotation slides={HERO_SLIDES} interval={3200}>
          <Container className="pt-8 pb-14 md:pt-12 md:pb-20">
            <div className="grid w-full items-start gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <SplitHeading
                  id="city-title"
                  text={`Agence web ${city.avecA} — qualité pro, prix accessible.`}
                  className="text-[2.35rem] leading-[1.04] sm:text-5xl lg:text-[3.4rem] font-semibold tracking-[-0.04em] text-gray-900 text-balance"
                />
                <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-gray-600 text-pretty">{city.heroIntro}</p>
                <dl className="mt-8 grid max-w-md grid-cols-3 border-t border-gray-200 pt-5 text-[15px]">
                  <div><dt className="text-gray-500">Site vitrine</dt><dd className="mt-1 font-medium text-gray-900">dès 790 €</dd></div>
                  <div><dt className="text-gray-500">Livraison</dt><dd className="mt-1 font-medium text-gray-900">7 à 15 jours</dd></div>
                  <div><dt className="text-gray-500">Maquette</dt><dd className="mt-1 font-medium text-gray-900">offerte</dd></div>
                </dl>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="/contact">Obtenir un devis gratuit</ButtonLink>
                  <ButtonLink href="/audit" variant="secondary">Demander un audit gratuit</ButtonLink>
                </div>
              </div>
              <div className="lg:col-span-5">
                <HeroPhotos className="aspect-4/3 w-full sm:aspect-16/10 lg:aspect-4/5 lg:max-h-[68svh]" />
              </div>
            </div>
          </Container>
        </HeroRotation>
      </section>

      {/* Services */}
      <Section divider={false} labelledBy="city-services">
        <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
          <h2 id="city-services" className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-gray-900 text-balance">
            Ce qu’on fait {city.avecA}
          </h2>
          <p className="max-w-md text-gray-600">Sites web, outils métier et automatisation pour les entreprises {city.avecDe}.</p>
        </div>
        <ServiceGrid>
          <ServiceCard href="/services/sites-web-ecommerce" title="Sites web & e-commerce" photo={PHOTOS.tileSites}>
            <p>Vitrine, catalogue, boutique en ligne. Rapide, sécurisé, optimisé pour le référencement local.</p>
          </ServiceCard>
          <ServiceCard href="/services/applications-metier" title="Applications & outils métier" photo={PHOTOS.tileApps}>
            <p>Tableaux de bord, suivi d’équipes, portails clients : du logiciel construit pour votre façon de travailler.</p>
          </ServiceCard>
          <ServiceCard href="/services/automatisation-ia" title="Automatisation & IA" photo={PHOTOS.tileAuto}>
            <p>Notifications, traitement de documents, agents IA : les tâches répétitives tournent seules.</p>
          </ServiceCard>
        </ServiceGrid>
      </Section>

      {/* Types de projets */}
      {city.projets && (
        <Section labelledBy="city-projects">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <h2 id="city-projects" className="text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-gray-900 text-balance">
                {city.projets.title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-gray-600">{city.projets.intro}</p>
            </div>
            <div className="border-t border-gray-200 lg:col-span-8">
              {city.projets.items.map((p) => (
                <div key={p.title} className="border-b border-gray-200 py-8">
                  <h3 className="text-xl font-semibold tracking-[-0.015em] text-gray-900">{p.title}</h3>
                  <p className="mt-3 max-w-[65ch] text-[17px] leading-relaxed text-gray-600">{p.text}</p>
                  <Link
                    href={p.link.href}
                    className="mt-4 inline-block text-[15px] font-medium text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
                  >
                    {p.link.label}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* Réalisations */}
      <Section tone="muted" labelledBy="city-work">
        <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
          <h2 id="city-work" className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-gray-900">
            Des projets qui parlent d’eux-mêmes
          </h2>
          <Link href="/realisations" className="text-[15px] font-medium text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900">
            Voir toutes nos réalisations
          </Link>
        </div>
        <ServiceGrid>
          {projects.slice(0, 3).map((p) => (
            <ServiceCard key={p.name} href="/realisations" title={p.name} photo={{ src: p.image, alt: '' }}>
              <p>{p.category}</p>
              <p>{p.description}</p>
            </ServiceCard>
          ))}
        </ServiceGrid>
      </Section>

      {/* Pour qui */}
      <Section labelledBy="city-for">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 id="city-for" className="text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-gray-900 text-balance">
              Fait pour les petites entreprises {city.avecDe}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-600">
              Artisans, commerçants, professions libérales, TPE : votre activité mérite une présence en ligne qui travaille pour vous.
            </p>
          </div>
          <MotionList stagger={0.1} className="border-t border-gray-200 lg:col-span-8">
            {SEGMENTS.map((s) => (
              <MotionItem key={s.title} direction="left" className="grid gap-3 border-b border-gray-200 py-7 md:grid-cols-[14rem_1fr] md:gap-8">
                <h3 className="text-lg font-semibold text-gray-900">{s.title}</h3>
                <div>
                  <p className="text-[16px] leading-relaxed text-gray-600">{s.desc}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <li key={t} className="rounded-full border border-gray-200 px-3 py-1 text-sm text-gray-700">{t}</li>
                    ))}
                  </ul>
                </div>
              </MotionItem>
            ))}
          </MotionList>
        </div>
      </Section>

      {/* Pourquoi local */}
      <Section tone="muted" labelledBy="city-local">
        <h2 id="city-local" className="mb-10 max-w-3xl text-3xl md:mb-12 md:text-5xl font-semibold tracking-[-0.03em] text-gray-900 text-balance">
          Pourquoi une agence web locale {city.avecA} ?
        </h2>
        <MotionList stagger={0.1} className="grid gap-4 md:grid-cols-3">
          {city.localPoints.map(({ icon: Icon, title, desc }) => (
            <MotionItem key={title} className="flex">
              <div className="flex w-full flex-col rounded-lg border border-gray-200 bg-white p-7 md:p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-md border border-gray-200 text-gray-900">
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <h3 className="mt-8 text-xl font-semibold tracking-[-0.015em] text-gray-900">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-gray-600">{desc}</p>
              </div>
            </MotionItem>
          ))}
        </MotionList>
      </Section>

      {/* Contenu local + offres */}
      <Section labelledBy="city-web">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 id="city-web" className="text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-gray-900">
              {city.nom} & le web
            </h2>
            <dl className="mt-10 space-y-6 border-t border-gray-200 pt-6">
              <div>
                <dt className="font-semibold text-gray-900">Premier rendez-vous gratuit</dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-gray-600">Brief, questions, présentation du projet : sans engagement de votre part.</dd>
              </div>
              <div>
                <dt className="font-semibold text-gray-900">Maquette offerte avant commande</dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-gray-600">Vous voyez à quoi ressemblera votre site avant de vous engager.</dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-8">
            <Prose>
              {city.contenu.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p>
                {city.contenuLink.pre}{' '}
                <Link href={city.contenuLink.href} className="font-medium text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900">
                  {city.contenuLink.label}
                </Link>
                .
              </p>
            </Prose>
          </div>
        </div>
      </Section>

      {/* Tarifs */}
      <Section tone="muted" labelledBy="city-prices">
        <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
          <h2 id="city-prices" className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-gray-900">
            Des prix clairs, sans surprise
          </h2>
          <p className="max-w-md text-gray-600">Micro-entreprise : TVA non applicable, art. 293 B du CGI.</p>
        </div>
        <MotionList stagger={0.1} className="grid gap-4 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <MotionItem key={plan.name} className="flex">
              <div className={`flex w-full flex-col rounded-lg p-8 md:p-10 ${plan.dark ? 'bg-gray-900 text-white' : 'border border-gray-200 bg-white'}`}>
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <p className={`mt-1 text-[15px] ${plan.dark ? 'text-gray-300' : 'text-gray-600'}`}>{plan.pitch}</p>
                <p className="mt-8">
                  {plan.from && <span className={`block text-sm ${plan.dark ? 'text-gray-400' : 'text-gray-500'}`}>à partir de</span>}
                  <span className="text-5xl font-semibold tracking-[-0.03em] tabular-nums">{plan.price}</span>
                </p>
                <ul className="mt-8 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className={`flex gap-3 text-[15px] ${plan.dark ? 'text-gray-200' : 'text-gray-700'}`}>
                      <Check className={`mt-0.5 h-4 w-4 shrink-0 ${plan.dark ? 'text-gray-400' : 'text-gray-400'}`} aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <ButtonLink href="/contact" variant={plan.dark ? 'inverse' : 'primary'} className="mt-10 w-full">
                  Demander un devis
                </ButtonLink>
              </div>
            </MotionItem>
          ))}
        </MotionList>
      </Section>

      {/* Zone d'intervention */}
      <Section labelledBy="city-zone">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="city-zone" className="text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-gray-900 text-balance">
              {city.zoneTitle}
            </h2>
            <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-gray-600">{city.zoneText}</p>
          </div>
          <ul className="flex flex-wrap content-start gap-2 lg:col-span-7">
            {city.zones.map((z) => (
              <li key={z.href}>
                <Link
                  href={z.href}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-gray-200 bg-white px-4 text-[15px] text-gray-700 transition-colors duration-150 hover:border-gray-900 hover:text-gray-900"
                >
                  {z.name}
                  <span className="text-sm text-gray-400">{z.dept}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CTABanner
        title={`Votre site ${city.avecA}, en 7 à 15 jours`}
        text="Devis gratuit sous 24 heures. Aucun engagement avant que vous soyez convaincu."
        href="/contact"
        label="Obtenir mon devis gratuit"
        photo={PHOTOS.teamMeeting}
      />
    </>
  );
}
