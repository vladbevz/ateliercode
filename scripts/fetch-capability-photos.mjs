// Télécharge les photos Unsplash (licence Unsplash) des cartes de capacités
// et les convertit en WebP dans public/images/caps.
// Usage : node scripts/fetch-capability-photos.mjs
import sharp from 'sharp';
import { mkdir, access } from 'node:fs/promises';

const OUT = 'public/images/caps';

export const PHOTO_IDS = {
  // Applications & outils métier
  'app-dashboards': '1551288049-bebda4e38f71',
  'app-fleet': '1793586938427-e8e37441c962',
  'app-booking': '1611988615248-5d4f0b9ac31e',
  'app-portal': '1499750310107-5fef28a66643',
  'app-stock': '1758543102397-e14b5dfdd8bd',
  'app-forms': '1581092162384-8987c1d64718',
  'app-crm': '1556155092-490a1ba16284',
  'app-invoicing': '1735825764485-93a381fd5779',
  'app-planning': '1541140911322-98afe66ea6da',
  'app-intranet': '1768158989131-64cbff67f292',
  'app-spreadsheet': '1783115259399-3a5a3e0e4592',
  // Automatisation & IA
  'auto-workflows': '1542744094-24638eff58bb',
  'auto-agents': '1681454016267-e55b39118610',
  'auto-chatbot': '1592890288564-76628a30a657',
  'auto-documents': '1775163035702-06e47ba88857',
  'auto-integrations': '1542831371-29b0f74f9713',
  'auto-notifications': '1514464750060-00e6e34c8b8c',
  'auto-generation': '1685609241440-f14d86cea774',
  'auto-reminders': '1771054243991-e7b2d194ac96',
  'auto-ecommerce-sync': '1586528243235-c6e6c4a4ccbf',
  'auto-reporting': '1781246435700-afec19012b45',
  'auto-knowledge': '1597092451116-27787c07901d',
  'auto-email': '1683117927786-f146451082fb',
  // Sites web & e-commerce
  'web-showcase': '1698256179114-30758b66f70d',
  'web-landing': '1539376248633-cf94fa8b7bd8',
  'web-catalogue': '1601647998829-ee316a565aea',
  'web-shop': '1770013413878-2530e2c3d82b',
  'web-multilingual': '1594450281353-5a7a067358cc',
  'web-redesign': '1600132806608-231446b2e7af',
  'web-performance': '1607706189992-eae578626c86',
  'web-local-seo': '1605542202587-5849be5054a4',
  'web-blog': '1501504905252-473c47e087f8',
  'web-booking': '1560305527-51dc8ad5a8f8',
  'web-maintenance': '1654588831193-0285dab84d5a',
  'web-analytics': '1763038311036-6d18805537e5',
};

await mkdir(OUT, { recursive: true });
for (const [name, id] of Object.entries(PHOTO_IDS)) {
  const file = `${OUT}/${name}.webp`;
  try {
    await access(file);
    continue; // déjà présent
  } catch {}
  const res = await fetch(`https://images.unsplash.com/photo-${id}?w=1400&q=80&fm=jpg`);
  if (!res.ok) {
    console.error('ÉCHEC', name, res.status);
    continue;
  }
  const info = await sharp(Buffer.from(await res.arrayBuffer())).webp({ quality: 72 }).toFile(file);
  console.log(`${name}.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}
