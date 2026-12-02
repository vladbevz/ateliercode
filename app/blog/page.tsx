import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar } from 'lucide-react';
import { getAllPosts, formatDate } from '../lib/blog';
import { PageHeader } from '../components/site/ui';

export const metadata: Metadata = {
  title: 'Blog — Conseils web pour pros à Nîmes',
  description:
    'Guides et conseils pour les professionnels à Nîmes : création de site web, SEO local, e-commerce, applications web.',
  alternates: {
    canonical: 'https://www.ateliercode.fr/blog',
  },
  openGraph: {
    title: 'Blog — Conseils web pour pros à Nîmes',
    description:
      'Guides et conseils pour les professionnels à Nîmes : création de site web, SEO local, e-commerce, applications web.',
    url: 'https://www.ateliercode.fr/blog',
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="bg-white">
      <PageHeader
        title="Conseils pour votre présence en ligne"
        align="center"
        intro={
          <p>
            Articles pratiques sur la création de sites web, le SEO local et le digital pour les professionnels du Gard et d&apos;Occitanie.
          </p>
        }
      />

      <div className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 md:pb-24 lg:px-8">

        {/* Posts */}
        {posts.length === 0 ? (
          <p className="text-center text-gray-400 py-20">Aucun article pour le moment.</p>
        ) : (
          <div className="mx-auto max-w-3xl space-y-6">
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
                <article className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-all overflow-hidden">
                  {post.image && (
                    <div className="relative aspect-video">
                      <Image
                        src={post.image}
                        alt={post.imageAlt || post.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 768px"
                      />
                    </div>
                  )}
                  <div className="p-8">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    {post.category && (
                      <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-2.5 py-1 rounded-full">
                        {post.category}
                      </span>
                    )}
                    <time
                      dateTime={post.date}
                      className="flex items-center gap-1.5 text-sm text-gray-400"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      {formatDate(post.date)}
                    </time>
                  </div>

                  <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-gray-600 transition-colors leading-snug">
                    {post.title}
                  </h2>

                  <p className="text-gray-500 leading-relaxed mb-5">{post.excerpt}</p>

                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900 group-hover:gap-3 transition-all">
                    Lire la suite
                    <ArrowRight className="w-4 h-4" />
                  </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
