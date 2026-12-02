'use client';

import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import type { SitePhoto } from '../../lib/images';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Photo révélée au scroll : le cadre s'ouvre de bas en haut (clip-path) pendant
 * que l'image se resserre (scale 1.12 → 1). Option parallax : l'image glisse
 * légèrement dans son cadre pendant le défilement.
 * Avec prefers-reduced-motion, ou en `priority` (au-dessus de la ligne de
 * flottaison, élément LCP), l'image est simplement affichée.
 */
export default function RevealImage({
  photo,
  sizes,
  className = '',
  priority = false,
  parallax = false,
  rounded = 'rounded-lg',
}: {
  photo: SitePhoto;
  sizes: string;
  className?: string;
  priority?: boolean;
  parallax?: boolean;
  rounded?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const animate = !reduce && !priority;
  // Maquettes d'interface : affichées en entier, sans parallax (qui les décentrerait).
  const move = parallax && !reduce && !photo.ui && !photo.framed;

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden bg-gray-100 ${rounded} ${className}`}
      initial={animate ? { clipPath: 'inset(100% 0% 0% 0%)' } : false}
      whileInView={animate ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 1.1, ease: EASE_OUT }}
    >
      <motion.div
        className={`absolute inset-x-0 ${move ? '-inset-y-[8%]' : 'inset-y-0'}`}
        style={move ? { y } : undefined}
      >
        <motion.div
          className={
            photo.framed
              ? 'absolute inset-x-[17%] inset-y-[12%] overflow-hidden rounded-md shadow-[0_24px_48px_-20px_rgba(23,23,23,0.35)]'
              : 'absolute inset-0'
          }
          initial={animate ? { scale: 1.12 } : false}
          whileInView={animate ? { scale: 1 } : undefined}
          viewport={{ once: true, margin: '0px 0px -12% 0px' }}
          transition={{ duration: 1.4, ease: EASE_OUT }}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={sizes}
            priority={priority}
            placeholder={typeof photo.src === 'string' ? 'empty' : 'blur'}
            className={photo.ui ? 'object-contain' : 'object-cover'}
            style={photo.position ? { objectPosition: photo.position } : undefined}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/** Deux photos superposées : une grande, une petite décalée en bas à droite. */
export function Collage({
  main,
  detail,
  frame = 'border-white',
}: {
  main: SitePhoto;
  detail: SitePhoto;
  /** Couleur du liseré autour de la petite photo = couleur du fond de section. */
  frame?: string;
}) {
  return (
    <div className="relative pb-[18%] pr-[10%]">
      <RevealImage photo={main} parallax sizes="(min-width: 1024px) 560px, 90vw" className="aspect-4/3" />
      <div className={`absolute bottom-0 right-0 w-[48%] rounded-xl border-[6px] md:border-8 ${frame}`}>
        <RevealImage photo={detail} sizes="(min-width: 1024px) 280px, 45vw" className="aspect-square" rounded="rounded-md" />
      </div>
    </div>
  );
}
