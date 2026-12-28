import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Sunita Cargo Packers Movers',
    short_name: 'Sunita Cargo',
    description:
      'Trusted packers and movers in Nagpur for house shifting, office relocation, car and bike transport, and secure warehouse storage.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0B1120',
    theme_color: '#0B1120',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/brand.png',
        sizes: '1024x1024',
        type: 'image/png',
      },
    ],
  };
}
