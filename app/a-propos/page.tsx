import { CTABanner, JsonLd, PageHeader, Prose, Section } from '../components/site/ui';
import StackOrbit, { STACK_GROUPS } from '../components/site/StackOrbit';
import { PHOTOS } from '../lib/images';
import { breadcrumbSchema, pageMetadata } from '../lib/site';

export const metadata = pageMetadata({
  title: 'À propos — AtelierCode, agence web à Nîmes',
  description:
    'AtelierCode est une agence web indépendante à Nîmes. Développement sur mesure en Next.js pour artisans, PME et entreprises du Gard et d’Occitanie.',
  path: '/a-propos',
});

export default function AProposPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: 'Accueil', path: '/' }, { name: 'À propos', path: '/a-propos' }])} />

      <PageHeader
        title="À propos d’AtelierCode"
        crumbs={[{ label: 'Accueil', href: '/' }, { label: 'À propos' }]}
        image={PHOTOS.founder}
        imageCaption={
          <>
            <span className="font-medium text-gray-900">Vladyslav Bevz</span>, fondateur et développeur full-stack
          </>
        }
        intro={
          <p>
            AtelierCode est une agence web indépendante basée à Nîmes. On développe des sites web, des applications métier et des outils d’automatisation pour les entreprises qui ont besoin de solutions concrètes.
          </p>
        }
      />

      <Section labelledBy="approche-title">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <h2 id="approche-title" className="lg:col-span-4 text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-gray-900 text-balance leading-[1.1]">
            Chaque projet part du contexte réel
          </h2>
          <Prose className="lg:col-span-8">
            <p>
              Le travail qu’on fait n’est pas standardisé. Chaque projet commence par une compréhension du contexte réel : comment l’entreprise fonctionne, où sont les points de friction, ce qui peut réellement changer quelque chose. On construit à partir de là.
            </p>
            <p>
              On travaille principalement avec des PME et des artisans du Gard et de l’Occitanie, mais aussi avec des clients plus éloignés quand le projet s’y prête.
            </p>
          </Prose>
        </div>
      </Section>

      <Section tone="muted" labelledBy="stack-title" className="overflow-hidden">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="stack-title" className="text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-gray-900">
              Stack technique
            </h2>
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-gray-600">
              Next.js / React, TypeScript, PostgreSQL, déploiement Vercel. Et pour relier vos outils entre eux, des services éprouvés plutôt que des briques maison.
            </p>
            <dl className="mt-10 border-t border-gray-300">
              {STACK_GROUPS.map((g) => (
                <div key={g.label} className="grid gap-1 border-b border-gray-300 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt className="text-[15px] text-gray-500">{g.label}</dt>
                  <dd className="text-[15px] font-medium text-gray-900">{g.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-7">
            <StackOrbit />
          </div>
        </div>
      </Section>

      <CTABanner
        title="Un projet à nous présenter ?"
        text="On répond sous 24 heures."
        href="/contact"
        label="Prendre contact"
      />
    </>
  );
}
