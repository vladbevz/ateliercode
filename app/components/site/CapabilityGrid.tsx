import Image from 'next/image';
import type { LucideIcon } from 'lucide-react';
import { Plus } from 'lucide-react';
import { MotionItem, MotionList } from './motion';

export type Capability = {
  icon: LucideIcon;
  title: string;
  /** Ce qu'on fait concrètement. */
  text: string;
  tags: string[];
  /** Chemin d'une photo de public/images (licence Unsplash). */
  photo: string;
};

/* Spans en grand écran, par rangées : 2+1, 1+1+1, 1+2, 1+1+1 — une grille
   « bento » qui casse l'alignement de douze cartes identiques. */
const SPANS = [
  'lg:col-span-2', 'lg:col-span-1',
  'lg:col-span-1', 'lg:col-span-1', 'lg:col-span-1',
  'lg:col-span-1', 'lg:col-span-2',
  'lg:col-span-1', 'lg:col-span-1', 'lg:col-span-1',
];

/**
 * Grille de capacités illustrées.
 * - Souris : photo + titre ; au survol / focus, un panneau sombre monte et
 *   affiche le détail (panneau décoratif, aria-hidden).
 * - Tactile : le détail est affiché sous la photo.
 * Le détail textuel est toujours dans le DOM, une seule fois pour les
 * lecteurs d'écran (bloc .cap-detail, masqué visuellement à la souris).
 */
export default function CapabilityGrid({ items }: { items: Capability[] }) {
  return (
    <MotionList stagger={0.06} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map(({ icon: Icon, title, text, tags, photo }, i) => (
        <MotionItem key={title} className={`flex ${SPANS[i % SPANS.length]}`}>
          <article
            tabIndex={0}
            className="cap-card relative isolate flex w-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white md:h-[26rem]"
          >
            {/* Visuels d'interface : affichés en entier (contain) sur un fond identique au leur
                — #F5F5F5 pour les maquettes UI, blanc pour les mockups de réalisations. */}
            <div className={`relative h-48 shrink-0 overflow-hidden md:h-auto md:flex-1 ${photo.startsWith('/images/mockups/') ? 'bg-white' : 'bg-gray-100'}`}>
              <Image
                src={photo}
                alt=""
                fill
                sizes="(min-width: 1024px) 720px, (min-width: 768px) 50vw, 100vw"
                className="cap-photo object-contain"
              />
            </div>

            <div className="cap-head flex items-center justify-between gap-4 px-6 pt-5 pb-5 md:px-7">
              <h3 className="text-lg md:text-xl font-semibold tracking-[-0.015em] text-gray-900 text-balance">{title}</h3>
              <Plus className="cap-plus h-5 w-5 shrink-0 text-gray-400" aria-hidden="true" />
            </div>

            <div className="cap-detail px-6 pb-6 md:px-7">
              <p className="text-[15px] leading-relaxed text-gray-600">{text}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {tags.map((t) => (
                  <li key={t} className="rounded-full border border-gray-200 px-3 py-1 text-sm text-gray-700">
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* Panneau de survol (souris uniquement) */}
            <div className="cap-overlay absolute inset-0 flex-col bg-black/72 p-6 text-white md:p-7" aria-hidden="true">
              <span className="cap-overlay-in flex h-11 w-11 items-center justify-center rounded-md border border-white/20 bg-white/5">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <div className="cap-overlay-in mt-auto">
                <p className="text-xl font-semibold tracking-[-0.02em] text-balance">{title}</p>
                <p className="mt-2.5 max-w-[52ch] text-sm leading-relaxed text-gray-300">{text}</p>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {tags.map((t) => (
                    <span key={t} className="rounded-full border border-white/25 px-2.5 py-0.5 text-xs">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </MotionItem>
      ))}
    </MotionList>
  );
}
