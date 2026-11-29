// Télécharge les photos Unsplash (licence Unsplash) des cartes de capacités
// et les convertit en WebP dans public/images/caps.
// Les autres visuels de public/images/caps sont des maquettes d'interface
// générées (sans photo), et certaines cartes utilisent public/images/mockups.
// Usage : node scripts/fetch-capability-photos.mjs
import sharp from 'sharp';
import { mkdir, access } from 'node:fs/promises';

const OUT = 'public/images/caps';

export const PHOTO_IDS = {
  // Applications & outils métier
  'app-dashboards': '1551288049-bebda4e38f71',
  'app-forms': '1581092162384-8987c1d64718',
  'app-crm': '1556155092-490a1ba16284',
  'app-invoicing': '1735825764485-93a381fd5779',
  'app-spreadsheet': '1783115259399-3a5a3e0e4592',
  // Automatisation & IA
  'auto-agents': '1681454016267-e55b39118610',
  'auto-integrations': '1542831371-29b0f74f9713',
  'auto-notifications': '1514464750060-00e6e34c8b8c',
  'auto-reminders': '1771054243991-e7b2d194ac96',
  'auto-reporting': '1781246435700-afec19012b45',
  // Sites web & e-commerce
  'web-performance': '1607706189992-eae578626c86',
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
