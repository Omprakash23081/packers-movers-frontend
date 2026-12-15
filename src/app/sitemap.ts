import type { MetadataRoute } from 'next';
import { blogContent } from '@/lib/blog-content';
import { projects } from '@/lib/projects';
import { featuredLocations } from '@/lib/locations';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/contact',
    '/house-shifting-wadi-nagpur',
    '/track',
    '/about',
    '/services',
    '/blog',
    '/feedback',
    '/privacy',
    '/terms',
    '/faq',
    '/services/bike-transport',
    '/services/car-transport',
    '/services/house-shifting',
    '/services/office-relocation',
    '/services/loading-unloading',
    '/services/local-shifting',
    '/services/packing-unpacking',
    '/services/warehouse-storage',
  ];

  return [
    ...staticRoutes,
    ...featuredLocations.map(slug => '/' + slug),
    ...Object.keys(blogContent).map(slug => '/blog/' + slug),
    ...projects.map(project => '/projects/' + project.slug),
  ].map(path => ({ url: new URL(path, 'https://sunitacargopackersmovers.com').href }));
}
