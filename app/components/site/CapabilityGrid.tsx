import type { LucideIcon } from 'lucide-react';
import { Plus } from 'lucide-react';
import { MotionItem, MotionList } from './motion';

export type Capability = {
  icon: LucideIcon;
  title: string;
  /** Ce qu'on fait concrètement — révélé au survol sur ordinateur. */
  text: string;
  tags: string[];
};

/* Spans en grand écran : rangées 2+1, 1+2, 2+1 — une grille « bento » qui
   évite l'alignement uniforme de six cartes identiques. */
const SPANS = ['lg:col-span-2', 'lg:col-span-1', 'lg:col-span-1', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-1'];

/**
 * Grille de capacités. Avec une souris : la carte montre l'icône et le titre ;
 * au survol (ou au focus clavier) un fond sombre monte et le détail apparaît.
 * Sur écran tactile, le détail est toujours visible. Le texte est toujours
 * présent dans le DOM.
 */
export default function CapabilityGrid({ items }: { items: Capability[] }) {
  return (
    <MotionList stagger={0.08} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map(({ icon: Icon, title, text, tags }, i) => (
        <MotionItem key={title} className={`flex ${SPANS[i % SPANS.length]}`}>
          <article
            tabIndex={0}
            aria-label={title}
            className="cap-card relative isolate flex w-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white p-7 md:h-[21rem] md:p-8"
          >
            <span className="cap-fill absolute inset-0 -z-10 bg-gray-900" aria-hidden="true" />
            <div className="flex items-start justify-between">
              <span className="cap-icon flex h-11 w-11 items-center justify-center rounded-md border">
                <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <Plus className="cap-plus h-5 w-5" aria-hidden="true" />
            </div>

            <div className="mt-8 md:mt-auto">
              <h3 className="cap-title text-2xl font-semibold tracking-[-0.02em] text-balance">{title}</h3>
              <div className="cap-body">
                <div className="overflow-hidden">
                  <p className="cap-text max-w-[48ch] pt-3 text-[15px] leading-relaxed">{text}</p>
                  <ul className="flex flex-wrap gap-2 pt-4">
                    {tags.map((t) => (
                      <li key={t} className="cap-tag rounded-full border px-3 py-1 text-sm">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        </MotionItem>
      ))}
    </MotionList>
  );
}
