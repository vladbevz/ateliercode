'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { SitePhoto } from '../../lib/images';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export type HeroSlide = {
  /** Mot affiché dans « On construit vos … ». */
  word: string;
  photo: SitePhoto;
  label: string;
  href: string;
};

type Ctx = { index: number; prev: number; slides: HeroSlide[]; setPaused: (p: boolean) => void };
const HeroContext = createContext<Ctx | null>(null);

function useHero() {
  const ctx = useContext(HeroContext);
  if (!ctx) throw new Error('useHero hors de <HeroRotation>');
  return ctx;
}

/**
 * Une seule horloge pour le mot et la photo : ils changent ensemble.
 * La rotation s'arrête au survol / focus de la photo (WCAG 2.2.2) et ne
 * démarre pas du tout avec prefers-reduced-motion.
 */
export function HeroRotation({ slides, interval = 2500, children }: { slides: HeroSlide[]; interval?: number; children: ReactNode }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const prev = (index - 1 + slides.length) % slides.length;

  useEffect(() => {
    if (paused || reduce) return;
    const id = setInterval(() => {
      if (document.visibilityState === 'visible') setIndex((i) => (i + 1) % slides.length);
    }, interval);
    return () => clearInterval(id);
  }, [slides.length, interval, paused, reduce]);

  return <HeroContext.Provider value={{ index, prev, slides, setPaused }}>{children}</HeroContext.Provider>;
}

export function HeroWord({ className = '' }: { className?: string }) {
  const { index, slides } = useHero();
  const word = slides[index].word;
  return (
    <span className={`relative inline-flex overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word}
          className="inline-block whitespace-nowrap"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Photos empilées : la photo active se dévoile de bas en haut par-dessus la
 * précédente (clip-path), avec un léger resserrement de l'image.
 */
export function HeroPhotos({ className = '' }: { className?: string }) {
  const { index, prev, slides, setPaused } = useHero();
  const reduce = useReducedMotion();
  const current = slides[index];

  return (
    <div
      className={`relative overflow-hidden rounded-lg bg-gray-100 ${className}`}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((s, i) => {
        const isCur = i === index;
        const isPrev = i === prev;
        return (
          <motion.div
            key={i}
            aria-hidden={!isCur}
            className="absolute inset-0"
            style={{ zIndex: isCur ? 2 : isPrev ? 1 : 0 }}
            initial={false}
            animate={{ clipPath: isCur || isPrev ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)' }}
            transition={isCur && !reduce ? { duration: 0.9, ease: EASE_OUT } : { duration: 0 }}
          >
            <motion.div
              className="absolute inset-0"
              initial={false}
              animate={{ scale: isCur ? 1 : 1.08 }}
              transition={isCur && !reduce ? { duration: 1.4, ease: EASE_OUT } : { duration: 0 }}
            >
              <Image
                src={s.photo.src}
                alt={isCur ? s.photo.alt : ''}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 460px, 90vw"
                placeholder={typeof s.photo.src === 'string' ? 'empty' : 'blur'}
                className="object-cover"
                style={s.photo.position ? { objectPosition: s.photo.position } : undefined}
              />
            </motion.div>
          </motion.div>
        );
      })}

      <div className="absolute inset-x-0 bottom-0 z-10 h-1/2 bg-linear-to-t from-black/70 to-transparent" aria-hidden="true" />
      <Link
        href={current.href}
        className="group absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-4 p-5 text-white md:p-6"
      >
        <span className="text-[15px] font-medium">
          <span className="sr-only">Découvrir : </span>
          {current.label}
        </span>
        <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </Link>
    </div>
  );
}
