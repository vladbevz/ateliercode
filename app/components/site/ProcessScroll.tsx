'use client';

import { motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { useRef, useState, type ReactNode } from 'react';

export type ProcessStep = { title: string; body: ReactNode };

/**
 * « Comment on travaille » piloté par le scroll :
 * - à gauche (grand écran), un rail sticky avec le nom des étapes ; la ligne se
 *   remplit au fil du défilement et l'étape en cours passe en noir ;
 * - à droite, chaque étape occupe une hauteur d'écran partielle ; seule l'étape
 *   au centre de l'écran est pleinement lisible.
 * Sur mobile, les étapes s'empilent simplement, toutes lisibles.
 * `compact` : titres plus petits et liste non ordonnée, pour les pages villes
 * (intitulés plus longs, sans ordre entre eux).
 */
export default function ProcessScroll({
  title,
  intro,
  steps,
  titleId,
  compact = false,
}: {
  title: string;
  intro: ReactNode;
  steps: ProcessStep[];
  titleId: string;
  compact?: boolean;
}) {
  const [active, setActive] = useState(0);
  const stepsRef = useRef<HTMLDivElement>(null);
  const List = compact ? 'ul' : 'ol';
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ['start 55%', 'end 55%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.4 });

  // L'étape active se déduit directement de la progression du scroll : même
  // résultat en descendant et en remontant (pas d'événements d'entrée/sortie).
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const i = Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length)));
    setActive((cur) => (cur === i ? cur : i));
  });

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-32">
          <h2 id={titleId} className={`text-3xl font-semibold tracking-[-0.03em] text-gray-900 text-balance ${compact ? 'md:text-4xl' : 'md:text-5xl'}`}>
            {title}
          </h2>
          <div className="mt-5 max-w-[40ch] text-lg leading-relaxed text-gray-600">{intro}</div>

          <div className="relative mt-12 hidden pl-7 lg:block" aria-hidden="true">
            <span className="absolute left-0 top-1 bottom-1 w-px bg-gray-300" />
            <motion.span
              className="absolute left-0 top-1 bottom-1 w-px origin-top bg-gray-900"
              style={{ scaleY: fill }}
            />
            <ul className="space-y-5">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className={`relative text-xl font-medium tracking-[-0.01em] transition-colors duration-300 ${
                    i === active ? 'text-gray-900' : 'text-gray-400'
                  }`}
                >
                  <span
                    className={`absolute -left-7 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-300 ${
                      i <= active ? 'bg-gray-900' : 'bg-gray-300'
                    }`}
                  />
                  {s.title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div ref={stepsRef} className="lg:col-span-7">
        <List>
          {steps.map((s, i) => (
            <Step key={s.title} step={s} isActive={i === active} compact={compact} />
          ))}
        </List>
      </div>
    </div>
  );
}

function Step({ step, isActive, compact }: { step: ProcessStep; isActive: boolean; compact: boolean }) {
  return (
    <li
      data-active={isActive}
      className="border-t border-gray-300 py-10 first:border-t-0 first:pt-0 lg:flex lg:min-h-[52vh] lg:flex-col lg:justify-center lg:border-t-0 lg:py-0 lg:transition-opacity lg:duration-500 lg:data-[active=false]:opacity-25 lg:focus-within:opacity-100!"
    >
      <h3
        className={`font-semibold tracking-[-0.035em] text-gray-900 text-balance ${
          compact ? 'text-2xl md:text-4xl lg:text-5xl' : 'text-3xl md:text-5xl lg:text-6xl'
        }`}
      >
        {step.title}
      </h3>
      <div className="mt-5 max-w-[46ch] space-y-3 text-lg md:text-xl leading-relaxed text-gray-600">{step.body}</div>
    </li>
  );
}
