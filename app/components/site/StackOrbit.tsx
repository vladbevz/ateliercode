import type { SimpleIcon } from 'simple-icons';
import {
  siN8n,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siReact,
  siResend,
  siSanity,
  siStripe,
  siTailwindcss,
  siTypescript,
  siVercel,
  siZapier,
} from 'simple-icons';

type Ring = { radius: number; duration: number; reverse?: boolean; icons: SimpleIcon[] };

/* Trois orbites : le cœur (interface), les données et l'hébergement, puis
   l'automatisation et les services. Chaque anneau tourne à sa vitesse. */
const RINGS: Ring[] = [
  { radius: 22, duration: 38, icons: [siNextdotjs, siReact, siTypescript] },
  { radius: 34, duration: 54, reverse: true, icons: [siPostgresql, siNodedotjs, siTailwindcss, siVercel] },
  { radius: 46, duration: 72, icons: [siN8n, siZapier, siStripe, siSanity, siResend] },
];

export const STACK_GROUPS = [
  { label: 'Interface', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
  { label: 'Données et serveur', items: ['PostgreSQL', 'Node.js'] },
  { label: 'Déploiement', items: ['Vercel'] },
  { label: 'Automatisation et services', items: ['n8n', 'Zapier', 'Stripe', 'Sanity', 'Resend'] },
];

/**
 * Logos des technologies en orbite autour du nom de l'atelier. Animation 100 %
 * CSS (rotation des anneaux, contre-rotation des logos pour qu'ils restent
 * droits). Survol : l'anneau s'arrête et le logo prend sa couleur de marque.
 * Décoratif (aria-hidden) : la liste lisible est rendue à côté.
 */
export default function StackOrbit() {
  return (
    <div className="stack-orbit relative mx-auto aspect-square w-full max-w-136" aria-hidden="true">
      {RINGS.map((ring, r) => (
        <div
          key={r}
          className="orbit-ring absolute left-1/2 top-1/2 rounded-full border border-dashed border-gray-300"
          style={{
            width: `${ring.radius * 2}%`,
            height: `${ring.radius * 2}%`,
            translate: '-50% -50%',
            ['--orbit-duration' as string]: `${ring.duration}s`,
            animationDirection: ring.reverse ? 'reverse' : 'normal',
          }}
        >
          {ring.icons.map((icon, i) => {
            // Position sur le cercle (en % de l'anneau), décalée par anneau pour éviter les alignements.
            const a = ((360 / ring.icons.length) * i + r * 25 - 90) * (Math.PI / 180);
            return (
              <span
                key={icon.slug}
                title={icon.title}
                className="orbit-logo absolute flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-900 shadow-[0_6px_18px_-10px_rgba(17,24,39,0.35)] md:h-14 md:w-14"
                style={{
                  left: `${50 + 50 * Math.cos(a)}%`,
                  top: `${50 + 50 * Math.sin(a)}%`,
                  translate: '-50% -50%',
                  ['--brand' as string]: `#${icon.hex}`,
                  ['--orbit-duration' as string]: `${ring.duration}s`,
                  // Contre-rotation : le logo reste droit pendant que l'anneau tourne.
                  animationDirection: ring.reverse ? 'normal' : 'reverse',
                }}
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 md:h-6 md:w-6" fill="currentColor">
                  <path d={icon.path} />
                </svg>
              </span>
            );
          })}
        </div>
      ))}

      <div className="absolute left-1/2 top-1/2 flex h-[24%] w-[24%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gray-900 text-center">
        <span className="text-sm font-bold tracking-[-0.02em] text-white md:text-base">
          Atelier<span className="text-gray-400">Code</span>
        </span>
      </div>
    </div>
  );
}
