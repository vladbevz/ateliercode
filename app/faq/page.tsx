import Link from 'next/link';
import { Plus } from 'lucide-react';
import { ButtonLink, CTABanner, Container, JsonLd, PageHeader, buttonClass } from '../components/site/ui';
import { FAQ_GROUPS, plainAnswer } from '../lib/faq-data';
import { CONTACT, breadcrumbSchema, pageMetadata } from '../lib/site';

export const metadata = pageMetadata({
  title: 'FAQ : prix, délais, sites et applications | AtelierCode',
  description:
    'Prix d’un site, délais, paiement, référencement, applications métier, automatisation et suivi : les réponses d’AtelierCode, agence web à Nîmes.',
  path: '/faq',
});

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_GROUPS.flatMap((g) => g.items).map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: plainAnswer(f.a) },
  })),
};

function Answer({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    return (
      <Link
        key={i}
        href={link[2]}
        className="font-medium text-gray-900 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900"
      >
        {link[1]}
      </Link>
    );
  });
}

export default function FAQPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema,
          breadcrumbSchema([
            { name: 'Accueil', path: '/' },
            { name: 'FAQ', path: '/faq' },
          ]),
        ]}
      />

      <PageHeader
        title="Questions fréquentes"
        intro={<p>Prix, délais, méthode, suivi : ce qu’on nous demande avant de lancer un projet.</p>}
      >
        <nav aria-label="Thèmes de la FAQ" className="mt-10">
          <ul className="flex flex-wrap gap-2">
            {FAQ_GROUPS.map((g) => (
              <li key={g.id}>
                <a
                  href={`#${g.id}`}
                  className="inline-flex h-11 items-center rounded-full border border-gray-200 bg-white px-4 text-[15px] text-gray-700 transition-colors duration-150 hover:border-gray-900 hover:text-gray-900"
                >
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      <Container className="space-y-16 pb-12 md:space-y-24">
        {FAQ_GROUPS.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="grid gap-6 lg:grid-cols-12 lg:gap-16">
            <h2
              id={`${g.id}-title`}
              className="text-2xl md:text-3xl font-semibold tracking-[-0.025em] text-gray-900 text-balance lg:col-span-4 lg:pt-5"
            >
              {g.title}
            </h2>
            <div className="border-t border-gray-200 lg:col-span-8">
              {g.items.map((f) => (
                <details key={f.q} className="faq-item group border-b border-gray-200">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-medium text-gray-900">
                    {f.q}
                    <Plus
                      className="h-5 w-5 shrink-0 text-gray-500 transition-transform duration-300 group-open:rotate-45"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="max-w-[62ch] pb-6 text-[17px] leading-relaxed text-gray-600">
                    <Answer text={f.a} />
                  </p>
                </details>
              ))}
            </div>
          </section>
        ))}

        <div className="flex flex-col gap-6 border-t border-gray-200 pt-10 md:flex-row md:items-center md:justify-between">
          <p className="text-lg text-gray-600">Votre question n’est pas dans la liste ? Posez-la directement.</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact">Écrire un message</ButtonLink>
            <a href={CONTACT.phoneHref} className={buttonClass('secondary')}>
              {CONTACT.phone}
            </a>
          </div>
        </div>
      </Container>

      <CTABanner
        title="Vous avez déjà un site ?"
        text="L’audit est gratuit et sans engagement. Vous recevez le rapport sous 48 heures."
        href="/audit"
        label="Demander un audit gratuit"
      />
    </>
  );
}
