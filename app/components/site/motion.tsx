'use client';

import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ─── Entrées staggerées au scroll ───────────────────────────────────── */

type Direction = 'up' | 'left';

const listVariants = (stagger: number): Variants => ({
  hidden: {},
  shown: { transition: { staggerChildren: stagger } },
});

const itemVariants: Variants = {
  hidden: (dir: Direction) => (dir === 'left' ? { opacity: 0, x: -24 } : { opacity: 0, y: 20 }),
  shown: { opacity: 1, x: 0, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

export function MotionList({
  as = 'ul',
  stagger = 0.12,
  className,
  children,
}: {
  as?: 'ul' | 'ol';
  stagger?: number;
  className?: string;
  children: ReactNode;
}) {
  const Tag = as === 'ol' ? motion.ol : motion.ul;
  return (
    <Tag
      className={className}
      variants={listVariants(stagger)}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    >
      {children}
    </Tag>
  );
}

export function MotionItem({
  direction = 'up',
  className,
  children,
}: {
  direction?: Direction;
  className?: string;
  children: ReactNode;
}) {
  return (
    <motion.li className={className} custom={direction} variants={itemVariants}>
      {children}
    </motion.li>
  );
}
