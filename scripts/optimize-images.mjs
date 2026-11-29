// Redimensionne les photos Unsplash de public/images vers public/images/site
// (WebP, 2400 px max). Usage : node scripts/optimize-images.mjs
import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'public/images';
const OUT = 'public/images/site';

const NAMES = {
  '1981-digital-bMWHu8wU1Vk-unsplash.jpg': 'analytics-closeup',
  'balazs-ketyi-xIcr9ygfhIk-unsplash.jpg': 'mobile-app',
  'boliviainteligente-DEci5GH0r0k-unsplash.jpg': 'ai-key',
  'campaign-creators-pypeCEaJeZY-unsplash.jpg': 'analysis-laptop',
  'carlos-muza-hpjSkU2UYSU-unsplash.jpg': 'dashboard-laptop',
  'charlesdeluvio-HTDVSbFsy3U-unsplash.jpg': 'website-laptop',
  'charlesdeluvio-Lks7vei-eAg-unsplash.jpg': 'team-meeting',
  'daniel-korpai-pKRNxEguRgM-unsplash.jpg': 'dev-workspace',
  'joshua-mayo-PNodyzJcccA-unsplash.jpg': 'phone-laptop',
  'new-data-services-Ar-iTL4QKl4-unsplash.jpg': 'ux-wall',
  'stephen-phillips-hostreviews-co-uk-shr_Xn8S8QU-unsplash.jpg': 'search-console',
};

await mkdir(OUT, { recursive: true });
for (const file of await readdir(SRC)) {
  const name = NAMES[file];
  if (!name) continue;
  const out = path.join(OUT, `${name}.webp`);
  const info = await sharp(path.join(SRC, file))
    .rotate()
    .resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(out);
  console.log(`${name}.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}
