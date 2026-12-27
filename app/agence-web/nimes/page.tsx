import type { Metadata } from 'next';
import CityPage from '../../components/site/CityPage';
import { NIMES_CONTENT } from '../../lib/city-content';
import { JsonLd } from '../../components/site/ui';
import { WEB_OFFERS, breadcrumbSchema, pageMetadata, serviceSchema } from '../../lib/site';

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Agence web à Nîmes — site internet dès 790 € | AtelierCode',
    description:
      'Agence web à Nîmes : création et refonte de sites internet, e-commerce et applications React sur mesure. Site dès 790 €, devis gratuit sous 24h.',
    path: '/agence-web/nimes',
  }),
  keywords: [
    'création site web Nîmes',
    'développeur web Nîmes',
    'agence web Nîmes',
    'agence React Nîmes',
    'site vitrine Nîmes',
    'e-commerce Nîmes',
    'application web Nîmes',
    'refonte site web Nîmes',
    'développeur React Next.js Nîmes',
  ],
};

export default function AgenceWebNimesPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            ...serviceSchema(
              'Création et refonte de sites internet à Nîmes',
              'Sites vitrines, boutiques en ligne et applications web sur mesure pour les entreprises de Nîmes et du Gard.',
              '/agence-web/nimes',
            ),
            offers: WEB_OFFERS,
          },
          breadcrumbSchema([
            { name: 'Accueil', path: '/' },
            { name: 'Agence web à Nîmes', path: '/agence-web/nimes' },
          ]),
        ]}
      />
      <CityPage city={NIMES_CONTENT} />
    </>
  );
}
