'use client';

import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { MotionConfig } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, type ReactNode } from 'react';

let lenisInstance: Lenis | null = null;

/** Défilement programmatique compatible Lenis (repli natif sinon). */
export function scrollToTop() {
  if (lenisInstance) lenisInstance.scrollTo(0);
  else window.scrollTo({ top: 0, behavior: 'smooth' });
}

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isFirstRender = useRef(true);
  const isHistoryNav = useRef(false);

  useEffect(() => {
    // Respect de prefers-reduced-motion : pas d'inertie, scroll natif.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      // Ancres : même décalage que scroll-padding-top sur <html> (header sticky).
      anchors: { offset: -88 },
      // Les zones scrollables internes (menu mobile) gardent leur scroll natif.
      prevent: (node) => node.hasAttribute('data-lenis-prevent'),
    });
    lenisInstance = lenis;

    // Retour / avance du navigateur : on laisse la position restaurée.
    const onPopState = () => {
      isHistoryNav.current = true;
    };
    window.addEventListener('popstate', onPopState);

    return () => {
      window.removeEventListener('popstate', onPopState);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  // Nouvelle page (lien interne) : repartir du haut sans animation, pour que
  // Lenis et la position native restent synchronisés. Pas au premier rendu
  // (rechargement en milieu de page) ni sur retour arrière.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (isHistoryNav.current) {
      isHistoryNav.current = false;
      return;
    }
    if (!lenisInstance || window.location.hash) return;
    lenisInstance.scrollTo(0, { immediate: true });
  }, [pathname]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
