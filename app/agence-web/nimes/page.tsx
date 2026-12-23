import type { Metadata } from 'next';
import CityPage from '../../components/site/CityPage';
import { NIMES_CONTENT } from '../../lib/city-content';
import { pageMetadata } from '../../lib/site';

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Agence web à Nîmes — site internet dès 790 € | AtelierCode',
    description:
      'Agence web à Nîmes : création de sites internet, e-commerce et applications sur mesure, rapides et visibles sur Google. Devis gratuit sous 24h.',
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
  return <CityPage city={NIMES_CONTENT} />;
}
