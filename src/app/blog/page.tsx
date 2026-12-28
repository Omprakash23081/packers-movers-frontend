'use client';
import MobileList from '@/components/MobileList';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Search, ArrowRight, Clock, Inbox } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import PageHero from '@/components/layout/PageHero';

const POSTS = [
  {
    title: 'The Ultimate Guide to Moving Charges in India (2024)',
    excerpt:
      'Break down the costs of relocation across major Indian cities. Learn how to calculate prices for 1BHK, 2BHK, and 3BHK shifts with 100% transparency.',
    category: 'Cost Guides',
    readTime: '8 min read',
    date: 'May 10, 2024',
    image: '/images/nagpur-small.webp',
    slug: 'moving-charges-india-2024',
  },
  {
    title: 'How to Safely Pack Electronics for a Long-Distance Move',
    excerpt:
      'Your laptops, TVs, and appliances need more than just bubble wrap. Discover our protective packing method for sensitive electronics.',
    category: 'Relocation Tips',
    readTime: '5 min read',
    date: 'May 12, 2024',
    image: '/images/nagpur-small.webp',
    slug: 'pack-electronics-for-moving',
  },
  {
    title: 'IBA Approved Packers and Movers: Why It Matters',
    excerpt:
      'What does IBA approval mean for you? Learn why choosing an approved transporter ensures safety, insurance, and professional handling.',
    category: 'Industry Insights',
    readTime: '6 min read',
    date: 'May 15, 2024',
    image: '/images/nagpur-small.webp',
    slug: 'iba-approved-packers-movers',
  },
  {
    title: '7 Mistakes to Avoid When Hiring Packers and Movers',
    excerpt:
      "Don't fall for low-ball quotes. Learn how to spot rogue movers and ensure your belongings are in safe hands with our expert checklist.",
    category: 'Relocation Tips',
    readTime: '7 min read',
    date: 'May 18, 2024',
    image: '/images/nagpur-small.webp',
    slug: 'avoid-movers-mistakes',
  },
  {
    title: 'Nagpur to Pune: A Complete Relocation Case Study',
    excerpt:
      'Follow the journey of a family moving from Nagpur to Pune. Discover the timeline, costs, and challenges solved by our logistics team.',
    category: 'City Guides',
    readTime: '10 min read',
    date: 'May 20, 2024',
    image: '/images/nagpur-small.webp',
    slug: 'nagpur-to-pune-relocation-guide',
  },
  {
    title: 'Corporate Relocation: Minimizing Business Downtime',
    excerpt:
      'Moving your office? Our guide explains how to plan a weekend shift so your employees can start work on Monday morning without a hitch.',
    category: 'Office Moves',
    readTime: '6 min read',
    date: 'May 22, 2024',
    image: '/images/nagpur-small.webp',
    slug: 'corporate-office-relocation-tips',
  },
];

const CATEGORIES = ['All', 'Cost Guides', 'Relocation Tips', 'Industry Insights', 'Office Moves', 'City Guides'];

export default function BlogIndex() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return POSTS.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="w-full sm:pb-20">
      <PageHero
        centered
        showTruckArt={false}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
        badge={
          <>
            <BookOpen size={14} /> Relocation Resource Center
          </>
        }
        title={
          <>
            Expert Insights for a <span className="text-primary">Smarter Move</span>
          </>
        }
        description="Practical guides, cost breakdowns, and checklists to help you plan your home, office, or intercity move with confidence."
        actions={
          <div className="relative w-full max-w-xl">
            <label htmlFor="blog-search" className="sr-only">
              Search moving guides
            </label>
            <Search
              className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
                searchQuery ? 'text-primary' : 'text-slate-400'
              }`}
              size={18}
            />
            <input
              id="blog-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for guides, tips, or city routes..."
              className="h-12 w-full rounded-xl border border-white/15 bg-section pl-11 pr-4 text-sm font-medium text-white placeholder:text-slate-400 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30"
            />
          </div>
        }
      />

      <section className="mx-auto max-w-[1344px] px-5 py-7 sm:py-16 lg:px-10">
        {/* Category Filters */}
        <div className="mb-5 sm:mb-10 flex flex-wrap items-center justify-center gap-2.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={`rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                activeCategory === cat
                  ? 'border-primary bg-primary text-white shadow-md shadow-primary/25'
                  : 'border-white/10 bg-section text-slate-300 hover:border-primary/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Posts Grid */}
        <h2 className="sr-only">Relocation Articles</h2>
        <MobileList key={activeCategory + ":" + searchQuery} count={filteredPosts.length} label="guides" className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => (
                <motion.article
                  key={post.slug}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="flex h-full"
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-section transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-background">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-section/80 via-transparent to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full bg-blue-600/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                        {post.category}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-4 sm:p-6">
                      <div className="mb-3 flex items-center gap-3 text-xs font-medium text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <Clock size={12} /> {post.readTime}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-slate-600" />
                        <span>{post.date}</span>
                      </div>
                      <h3 className="mb-3 text-lg font-bold leading-snug text-white transition-colors group-hover:text-primary">
                        {post.title}
                      </h3>
                      <p className="mb-4 sm:mb-6 flex-1 text-sm leading-relaxed text-slate-400">
                        {post.excerpt}
                      </p>

                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                        Read Full Article
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </motion.article>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-section/40 py-8 sm:py-20 text-center"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/5">
                  <Inbox size={28} className="text-slate-400" />
                </div>
                <h3 className="text-xl font-bold text-white">No guides found</h3>
                <p className="mt-1 text-sm text-slate-400">Try searching for different keywords or categories.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('All');
                  }}
                  className="mt-5 text-xs font-bold uppercase tracking-wider text-primary hover:underline"
                >
                  Clear all filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </MobileList>
      </section>
    </div>
  );
}
