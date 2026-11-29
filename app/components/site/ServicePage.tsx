import type { ReactNode } from 'react';
import {
  ButtonLink,
  CTABanner,
  JsonLd,
  PageHeader,
  Prose,
  Section,
  ServiceCard,
  ServiceGrid,
} from './ui';
import { Collage } from './RevealImage';
import CapabilityGrid, { type Capability } from './CapabilityGrid';
import { PHOTOS, type SitePhoto } from '../../lib/images';
import { SERVICES, breadcrumbSchema, serviceSchema } from '../../lib/site';

/** Photos par service : en-tête, collage (grande + détail), carte. */
const VISUALS: Record<string, { header: SitePhoto; main: SitePhoto; detail: SitePhoto; card: SitePhoto }> = {
  'applications-metier': {
    header: PHOTOS.dashboardLaptop,
    main: PHOTOS.phoneLaptop,
    detail: PHOTOS.analyticsCloseup,
    card: PHOTOS.mobileApp,
  },
  'automatisation-ia': {
    header: PHOTOS.aiKey,
    main: PHOTOS.analyticsCloseup,
    detail: PHOTOS.mobileApp,
    card: PHOTOS.phoneLaptop,
  },
  'sites-web-ecommerce': {
    header: PHOTOS.websiteLaptop,
    main: PHOTOS.devWorkspace,
    detail: PHOTOS.searchConsole,
    card: PHOTOS.devWorkspace,
  },
};

export type ServicePageProps = {
  slug: string;
  h1: string;
  intro: ReactNode;
  listTitle: string;
  listIntro?: string;
  capabilities: Capability[];
  approachTitle: string;
  approach: ReactNode;
  cta: { label: string; href: string };
  ctaBannerTitle: string;
  /** Description courte pour le schema Service. */
  schemaDescription: string;
  extra?: ReactNode;
};

export default function ServicePage({
  slug,
  h1,
  intro,
  listTitle,
  listIntro,
  capabilities,
  approachTitle,
  approach,
  cta,
  ctaBannerTitle,
  schemaDescription,
  extra,
}: ServicePageProps) {
  const current = SERVICES.find((s) => s.slug === slug)!;
  const others = SERVICES.filter((s) => s.slug !== slug);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(current.title, schemaDescription, current.href),
          breadcrumbSchema([
            { name: 'Accueil', path: '/' },
            { name: current.title, path: current.href },
          ]),
        ]}
      />

      <PageHeader
        title={h1}
        intro={intro}
        crumbs={[{ label: 'Accueil', href: '/' }, { label: 'Services' }, { label: current.title }]}
        image={VISUALS[slug].header}
      >
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
          <ButtonLink href="/audit" variant="secondary">Demander un audit gratuit</ButtonLink>
        </div>
      </PageHeader>

      <Section labelledBy="liste-title">
        <div className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
          <h2 id="liste-title" className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-gray-900">
            {listTitle}
          </h2>
          {listIntro && <p className="max-w-md text-gray-600">{listIntro}</p>}
        </div>
        <CapabilityGrid items={capabilities} />
      </Section>

      <Section tone="muted" labelledBy="approche-title">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <Collage main={VISUALS[slug].main} detail={VISUALS[slug].detail} frame="border-gray-50" />
          </div>
          <div className="lg:col-span-6">
            <h2 id="approche-title" className="text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-gray-900 text-balance leading-[1.1]">
              {approachTitle}
            </h2>
            <Prose className="mt-6">{approach}</Prose>
            {extra}
          </div>
        </div>
      </Section>

      <Section labelledBy="autres-title">
        <h2 id="autres-title" className="mb-10 text-2xl md:text-3xl font-semibold tracking-[-0.025em] text-gray-900">
          Nos autres services
        </h2>
        <ServiceGrid cols={2}>
          {others.map((s) => (
            <ServiceCard key={s.slug} href={s.href} title={s.title} photo={VISUALS[s.slug].card}>
              <p>{s.short}.</p>
            </ServiceCard>
          ))}
        </ServiceGrid>
      </Section>

      <CTABanner
        title={ctaBannerTitle}
        text="Premier échange gratuit et sans engagement. On répond sous 24 heures."
        href={cta.href}
        label={cta.label}
      />
    </>
  );
}
