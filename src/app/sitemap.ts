import type { MetadataRoute } from 'next';
import { blogContent } from '@/lib/blog-content';
import { projects } from '@/lib/projects';
import { featuredLocations } from '@/lib/locations';

const BASE_URL = 'https://sunitacargopackersmovers.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const corePages: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/packers-and-movers-nagpur', priority: 0.95, changeFrequency: 'weekly' },
    { path: '/services', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/house-shifting-wadi-nagpur', priority: 0.9, changeFrequency: 'monthly' },
    { path: '/services/house-shifting', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/services/office-relocation', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/services/car-transport', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/services/bike-transport', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/services/local-shifting', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/services/packing-unpacking', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/services/loading-unloading', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/services/warehouse-storage', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/about', priority: 0.75, changeFrequency: 'monthly' },
    { path: '/blog', priority: 0.75, changeFrequency: 'weekly' },
    { path: '/faq', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/track', priority: 0.65, changeFrequency: 'monthly' },
    { path: '/feedback', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
    { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
  ];

  const locationEntries: MetadataRoute.Sitemap = featuredLocations
    .filter((slug) => slug !== 'packers-and-movers-nagpur')
    .map((slug) => ({
      url: new URL('/' + slug, BASE_URL).href,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: slug.includes('nagpur') ? 0.85 : 0.7,
    }));

  const blogEntries: MetadataRoute.Sitemap = Object.keys(blogContent).map((slug) => ({
    url: new URL('/blog/' + slug, BASE_URL).href,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.65,
  }));

  const projectEntries: MetadataRoute.Sitemap = projects.map((project) => ({
    url: new URL('/projects/' + project.slug, BASE_URL).href,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [
    ...corePages.map(({ path, priority, changeFrequency }) => ({
      url: new URL(path || '/', BASE_URL).href,
      lastModified: now,
      changeFrequency,
      priority,
    })),
    ...locationEntries,
    ...blogEntries,
    ...projectEntries,
  ];
}
