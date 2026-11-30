import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { MotionItem, MotionList } from './motion';
import RevealImage from './RevealImage';
import type { SitePhoto } from '../../lib/images';

/** Image Unsplash (licence Unsplash, libre de droits). */
export function unsplash(id: string) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80`;
}

/* ─── Layout ─────────────────────────────────────────────────────────── */

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

/** SectionWrapper : respiration verticale cohérente + séparateur discret optionnel. */
export function Section({
  children,
  id,
  className = '',
  divider = true,
  tone = 'white',
  labelledBy,
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  divider?: boolean;
  tone?: 'white' | 'muted';
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${tone === 'muted' ? 'bg-gray-50' : 'bg-white'} ${divider ? 'border-t border-gray-200' : ''} py-20 md:py-28 ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function Prose({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`max-w-[65ch] space-y-5 text-lg leading-relaxed text-gray-600 text-pretty ${className}`}>
      {children}
    </div>
  );
}

/* ─── Buttons ────────────────────────────────────────────────────────── */

type ButtonVariant = 'primary' | 'secondary' | 'inverse' | 'inverse-secondary';

const buttonBase =
  'inline-flex h-12 items-center justify-center gap-2 rounded-md px-6 text-[15px] font-medium whitespace-nowrap transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98]';

const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'bg-gray-900 text-white hover:bg-gray-700',
  secondary: 'border border-gray-300 text-gray-900 hover:border-gray-900',
  inverse: 'bg-white text-gray-900 hover:bg-gray-200',
  'inverse-secondary': 'border border-white/30 text-white hover:border-white',
};

export function buttonClass(variant: ButtonVariant = 'primary', extra = '') {
  return `${buttonBase} ${buttonVariants[variant]} ${extra}`;
}

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  className = '',
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}) {
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}

/* ─── Page header (pages intérieures) ────────────────────────────────── */

export function PageHeader({
  title,
  intro,
  crumbs,
  children,
  image,
  imageCaption,
}: {
  title: string;
  intro?: ReactNode;
  crumbs?: { label: string; href?: string }[];
  children?: ReactNode;
  /** Photo affichée à droite du titre (colonne haute) sur grand écran. */
  image?: SitePhoto;
  imageCaption?: ReactNode;
}) {
  const text = (
    <>
      <h1 className="max-w-4xl text-[2.5rem] leading-[1.05] sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] text-gray-900 text-balance">
        {title}
      </h1>
      {intro && <Prose className="mt-8 md:text-xl">{intro}</Prose>}
      {children}
    </>
  );

  return (
    <header className="bg-white pt-14 pb-16 md:pt-20 md:pb-24">
      <Container>
        {crumbs && (
          <nav aria-label="Fil d’Ariane" className="mb-10">
            <ol className="flex flex-wrap items-center gap-x-2 text-sm text-gray-500">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true" className="text-gray-300">/</span>}
                  {c.href ? (
                    <Link href={c.href} className="hover:text-gray-900 underline-offset-4 hover:underline">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-gray-900">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {image ? (
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">{text}</div>
            <figure className="lg:col-span-5">
              <RevealImage
                photo={image}
                priority
                sizes="(min-width: 1024px) 440px, 90vw"
                className="aspect-4/3 lg:aspect-4/5"
              />
              {imageCaption && <figcaption className="mt-4 text-[15px] text-gray-600">{imageCaption}</figcaption>}
            </figure>
          </div>
        ) : (
          text
        )}
      </Container>
    </header>
  );
}

/* ─── ServiceCard : tuile photo + titre ; la description se dévoile au survol ───
   Le texte reste dans le DOM (indexé normalement). Sur écran tactile, il est
   toujours visible ; avec une souris, il apparaît au survol ou au focus. */

export type ServiceCardProps = {
  href: string;
  title: string;
  photo: SitePhoto;
  children: ReactNode;
};

export function ServiceGrid({ children, cols = 3 }: { children: ReactNode; cols?: 2 | 3 }) {
  return (
    <MotionList stagger={0.12} className={`grid gap-4 ${cols === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
      {children}
    </MotionList>
  );
}

export function ServiceCard({ href, title, children, photo }: ServiceCardProps) {
  return (
    <MotionItem className="flex">
      {/* Même construction que les cartes de capacités : visuel entier, titre
          dessous ; au survol, un panneau semi-transparent monte avec le détail. */}
      <Link
        href={href}
        className="cap-card group relative isolate flex w-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white"
      >
        <div
          className={`relative aspect-4/3 overflow-hidden ${
            typeof photo.src === 'string' && photo.src.startsWith('/images/mockups/') ? 'bg-white' : 'bg-gray-100'
          }`}
        >
          <Image
            src={photo.src}
            alt=""
            fill
            sizes="(min-width: 768px) 380px, 90vw"
            placeholder={typeof photo.src === 'string' ? 'empty' : 'blur'}
            className={`cap-photo ${photo.ui || typeof photo.src === 'string' ? 'object-contain' : 'object-cover'}`}
            style={photo.position ? { objectPosition: photo.position } : undefined}
          />
        </div>
        <div className="cap-head flex items-center justify-between gap-4 px-6 py-5 md:px-7">
          <h3 className="text-xl font-semibold tracking-[-0.015em] text-gray-900 text-balance">{title}</h3>
          <ArrowUpRight className="service-card-arrow h-5 w-5 shrink-0 text-gray-400" aria-hidden="true" />
        </div>
        <div className="cap-detail space-y-1.5 px-6 pb-6 text-[15px] leading-relaxed text-gray-600 md:px-7">{children}</div>

        <div className="cap-overlay absolute inset-0 flex-col bg-black/72 p-6 text-white md:p-7" aria-hidden="true">
          <div className="cap-overlay-in mt-auto">
            <p className="text-xl font-semibold tracking-[-0.02em] text-balance">{title}</p>
            <div className="mt-2.5 space-y-1.5 text-[15px] leading-relaxed text-gray-200">{children}</div>
            <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium">
              En savoir plus <ArrowUpRight className="h-4 w-4" />
            </p>
          </div>
        </div>
      </Link>
    </MotionItem>
  );
}

/* ─── Titre découpé en mots (hero) ───
   Animation CSS (pas JS) : elle démarre avant l'hydratation, donc le H1 —
   élément LCP — n'attend pas React. Stagger 80 ms par mot. */

export function SplitHeading({ text, id, className = '' }: { text: string; id?: string; className?: string }) {
  const words = text.split(' ');
  return (
    <h1 id={id} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} aria-hidden="true">
          <span className="split-word-mask">
            <span className="split-word" style={{ animationDelay: `${i * 80}ms` }}>
              {word}
            </span>
          </span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </h1>
  );
}

/* ─── Bande défilante (CSS : défilement continu, pause au survol) ───── */

export function Marquee({ items }: { items: string[] }) {
  const line = Array.from({ length: 3 }, () => items).flat();
  const Track = () => (
    <div className="marquee-track flex shrink-0 items-center">
      {line.map((item, i) => (
        <span key={i} className="flex items-center whitespace-nowrap">
          <span className="px-6 md:px-8">{item}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-gray-300" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee group overflow-hidden border-b border-gray-200 bg-white py-6 md:py-8" aria-hidden="true">
      <div className="marquee-inner flex w-max text-2xl md:text-4xl font-semibold tracking-[-0.025em] text-gray-900">
        <Track />
        <Track />
      </div>
    </div>
  );
}

/* ─── CTABanner ─────────────────────────────────────────────────────── */

export function CTABanner({
  title,
  text,
  href,
  label,
  photo,
}: {
  title: string;
  text?: string;
  href: string;
  label: string;
  /** Photo pleine hauteur à droite du bloc (grand écran). */
  photo?: SitePhoto;
}) {
  if (photo) {
    return (
      <section aria-labelledby="cta-title" className="bg-white py-16 md:py-24">
        <Container>
          <div className="grid overflow-hidden rounded-xl bg-gray-900 lg:grid-cols-12">
            <div className="flex flex-col justify-center px-6 py-14 sm:px-12 md:py-20 lg:col-span-7">
              <h2 id="cta-title" className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-white text-balance leading-[1.08]">
                {title}
              </h2>
              {text && <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-gray-300">{text}</p>}
              <div className="mt-10">
                <ButtonLink href={href} variant="inverse" className="cta-scale w-full sm:w-auto">
                  {label}
                </ButtonLink>
              </div>
            </div>
            <div className="relative min-h-64 lg:col-span-5 lg:min-h-full">
              <RevealImage photo={photo} parallax rounded="rounded-none" sizes="(min-width: 1024px) 460px, 100vw" className="absolute! inset-0" />
            </div>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section aria-labelledby="cta-title" className="bg-white py-16 md:py-24">
      <Container>
        <div className="rounded-xl bg-gray-900 px-6 py-14 sm:px-12 md:py-20">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h2 id="cta-title" className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-white text-balance leading-[1.08]">
                {title}
              </h2>
              {text && <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-gray-300">{text}</p>}
            </div>
            <div className="md:col-span-4 md:flex md:justify-end">
              <ButtonLink href={href} variant="inverse" className="cta-scale w-full sm:w-auto">
                {label}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ─── JSON-LD ───────────────────────────────────────────────────────── */

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
