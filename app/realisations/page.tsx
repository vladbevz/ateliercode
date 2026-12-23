import Realisations from '../components/Realisations';
import { pageMetadata } from '../lib/site';

export const metadata = pageMetadata({
  title: 'Nos réalisations — Sites web à Nîmes | AtelierCode',
  description:
    'Découvrez les sites vitrine, e-commerce et applications web réalisés par AtelierCode pour des clients à Nîmes et en Occitanie.',
  path: '/realisations',
});

export default function RealisationsPage() {
  return <Realisations />;
}
