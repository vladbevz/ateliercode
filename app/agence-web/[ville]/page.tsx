import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { villes, getVilleBySlug } from '../../lib/villes-data';
import CityPage from '../../components/site/CityPage';
import { villeContent } from '../../lib/city-content';
import { pageMetadata } from '../../lib/site';

type Props = { params: Promise<{ ville: string }> };

export function generateStaticParams() {
  return villes.map((v) => ({ ville: v.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { ville: slug } = await params;
  const ville = getVilleBySlug(slug);
  if (!ville) return {};

  const title = ville.titleFocus
    ? `Agence ${ville.titleFocus} & sites web à ${ville.nom}`
    : `Agence web ${ville.nom} — Sites & Applications`;

  return {
    ...pageMetadata({
      title: `${title} | AtelierCode`,
      description: ville.metaDescription,
      path: `/agence-web/${ville.slug}`,
    }),
    keywords: [
      `création site web ${ville.nom}`,
      `développeur web ${ville.nom}`,
      `agence web ${ville.nom}`,
      `site vitrine ${ville.nom}`,
      `e-commerce ${ville.nom}`,
      `application web ${ville.nom}`,
      `refonte site web ${ville.nom}`,
      `développeur React Next.js ${ville.nom}`,
    ],
  };
}

export default async function AgenceWebVillePage({ params }: Props) {
  const { ville: slug } = await params;
  const ville = getVilleBySlug(slug);
  if (!ville) notFound();

  return <CityPage city={villeContent(ville)} />;
}
