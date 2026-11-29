import {
  siAnthropic,
  siDocker,
  siFigma,
  siFramer,
  siGithub,
  siGoogleanalytics,
  siGooglesearchconsole,
  siN8n,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siReact,
  siResend,
  siSanity,
  siShadcnui,
  siStripe,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siZapier,
} from 'simple-icons';

type Logo = { slug: string; title: string; hex: string; path?: string; text?: string };

const logo = (i: { slug: string; title: string; hex: string; path: string }, title?: string): Logo => ({
  slug: i.slug,
  title: title ?? i.title,
  hex: i.hex,
  path: i.path,
});

// OpenAI n'est plus distribué par simple-icons (marque) : badge texte.
const OPENAI: Logo = { slug: 'openai', title: 'OpenAI', hex: '000000', text: 'OpenAI' };

type Ring = { radius: number; duration: number; reverse?: boolean; icons: Logo[] };

/* Quatre orbites, du cœur vers l'extérieur : interface, données et
   hébergement, IA et automatisation, outils et services. */
const RINGS: Ring[] = [
  { radius: 16, duration: 34, icons: [logo(siNextdotjs), logo(siReact), logo(siTypescript), logo(siTailwindcss)] },
  { radius: 27, duration: 48, reverse: true, icons: [logo(siPostgresql), logo(siSupabase), logo(siNodedotjs), logo(siDocker), logo(siVercel)] },
  { radius: 38, duration: 64, icons: [OPENAI, logo(siAnthropic, 'Claude (Anthropic)'), logo(siN8n), logo(siZapier), logo(siStripe), logo(siResend)] },
  { radius: 49, duration: 84, reverse: true, icons: [logo(siSanity), logo(siFramer, 'Framer Motion'), logo(siFigma), logo(siShadcnui), logo(siGithub), logo(siGoogleanalytics), logo(siGooglesearchconsole)] },
];

export const STACK_GROUPS = [
  { label: 'Interface', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Framer Motion'] },
  { label: 'Données et serveur', items: ['PostgreSQL', 'Supabase', 'Node.js', 'Docker'] },
  { label: 'Déploiement et code', items: ['Vercel', 'GitHub'] },
  { label: 'IA et automatisation', items: ['OpenAI', 'Claude (Anthropic)', 'n8n', 'Zapier'] },
  { label: 'Services', items: ['Stripe', 'Sanity', 'Resend'] },
  { label: 'Design et mesure', items: ['Figma', 'Google Analytics', 'Search Console'] },
];

/**
 * Logos des technologies en orbite autour du nom de l'atelier. Animation 100 %
 * CSS (rotation des anneaux, contre-rotation des logos pour qu'ils restent
 * droits). Survol : l'anneau s'arrête et le logo prend sa couleur de marque.
 * Décoratif (aria-hidden) : la liste lisible est rendue à côté.
 */
export default function StackOrbit() {
  return (
    <div className="stack-orbit relative mx-auto aspect-square w-full max-w-160" aria-hidden="true">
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
                className="orbit-logo absolute flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-900 shadow-[0_6px_18px_-10px_rgba(23, 23, 23,0.35)] md:h-12 md:w-12"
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
                {icon.path ? (
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] md:h-5 md:w-5" fill="currentColor">
                    <path d={icon.path} />
                  </svg>
                ) : (
                  <span className="text-[9px] font-bold tracking-tight md:text-[10px]">{icon.text}</span>
                )}
              </span>
            );
          })}
        </div>
      ))}

      <div className="absolute left-1/2 top-1/2 flex h-[20%] w-[20%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gray-900 text-center">
        <span className="text-sm font-bold tracking-[-0.02em] text-white md:text-base">
          Atelier<span className="text-gray-400">Code</span>
        </span>
      </div>
    </div>
  );
}
