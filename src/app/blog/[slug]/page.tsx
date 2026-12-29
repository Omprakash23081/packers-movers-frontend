import { Clock, Calendar, User, CheckCircle2, ArrowRight, Phone } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { blogContent } from '@/lib/blog-content';
import PageHero from '@/components/layout/PageHero';

const SITE_URL = 'https://sunitacargopackersmovers.com';

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(blogContent).map((slug) => ({ slug }));
}

type Props = { params: { slug: string } };

function getDescription(content: string) {
  const summary = content.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return summary.length > 160 ? summary.slice(0, 157).replace(/\s+\S*$/, '') + '...' : summary;
}

export function generateMetadata({ params }: Props): Metadata {
  const post = blogContent[params.slug];
  if (!post) notFound();
  const description = getDescription(post.content);
  return {
    title: { absolute: post.shortTitle + ' | Sunita Cargo' },
    description,
    alternates: { canonical: '/blog/' + params.slug },
    openGraph: {
      type: 'article',
      title: post.title,
      description,
      url: '/blog/' + params.slug,
      images: ['/images/nagpur.webp'],
    },
  };
}

export default function BlogPost({ params }: Props) {
  const post = blogContent[params.slug];
  if (!post) notFound();

  const relatedPosts = Object.entries(blogContent)
    .filter(([slug]) => slug !== params.slug)
    .slice(0, 4);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: getDescription(post.content),
    image: `${SITE_URL}/images/nagpur.webp`,
    author: {
      '@type': 'Organization',
      name: 'Sunita Cargo Packers Movers',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Sunita Cargo Packers Movers',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/brand-location.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blog/${params.slug}`,
    },
  };

  return (
    <div className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Blog', href: '/blog' },
          { label: post.shortTitle },
        ]}
        badge="Relocation Guide"
        title={post.title}
        description={
          <span className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <User size={15} className="text-primary" /> Sunita Cargo Editorial
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={15} className="text-primary" /> {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={15} className="text-primary" /> {post.readTime}
            </span>
          </span>
        }
      />

      <div className="mx-auto max-w-[1344px] px-5 py-7 sm:py-10 lg:py-14 lg:px-10">
        <div className="grid gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12 grid-cols-1">
          {/* Article Content */}
          <article className="lg:col-span-8">
            <div className="rounded-2xl border border-white/10 bg-section/60 p-4 sm:p-10">
              <div
                className="prose prose-sm sm:prose-lg dark:prose-invert max-w-none prose-headings:font-extrabold prose-headings:tracking-tight prose-headings:text-white prose-h2:mt-8 prose-h2:text-2xl prose-h3:text-xl prose-p:leading-relaxed prose-p:text-slate-300 prose-li:text-slate-300 prose-a:text-primary [overflow-wrap:anywhere] max-sm:[&_table]:block max-sm:[&_table]:overflow-x-auto"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              <div className="mt-6 sm:mt-10 border-t border-white/10 pt-8">
                <p className="text-sm text-slate-300">
                  Need a tailored moving estimate based on your exact inventory and pickup access?
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex h-11 items-center justify-center rounded-xl bg-blue-600 px-6 text-sm font-bold text-white transition-colors hover:bg-blue-700"
                  >
                    Request Written Quote
                  </Link>
                  <Link
                    href="/blog"
                    className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    All Moving Guides
                  </Link>
                </div>
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-4 sm:space-y-6 self-start lg:sticky lg:top-28 lg:col-span-4">
            <div className="rounded-2xl border border-primary/25 bg-section p-4 sm:p-8">
              <h2 className="text-xl font-bold text-white">Plan Your Move With Us</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                Get a clear, itemized moving estimate from our Wadi, Nagpur team.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <Link
                  href="/#quote"
                  className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-6 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-700 max-sm:px-4 max-sm:text-center"
                >
                  Get Free Quote
                </Link>
                <a
                  href="tel:+917387661300"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-bold text-white transition-colors hover:bg-white/10 max-sm:px-4 max-sm:text-center"
                >
                  <Phone size={16} className="text-primary" /> +91 7387661300
                </a>
              </div>
              <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs font-semibold text-slate-300">
                {['Written Itemized Pricing', 'Enclosed Carrier Fleet', 'Optional Transit Insurance'].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 size={15} className="shrink-0 text-emerald-400" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-section/60 p-4 sm:p-6">
              <h2 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                More Moving Guides
              </h2>
              <ul className="space-y-4">
                {relatedPosts.map(([slug, item]) => (
                  <li key={slug} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                    <Link href={`/blog/${slug}`} className="group block">
                      <p className="text-sm font-bold text-white transition-colors group-hover:text-primary">
                        {item.shortTitle}
                      </p>
                      <span className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
                        <Clock size={12} /> {item.readTime}
                        <ArrowRight size={12} className="ml-1 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
