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
        src: '/favicon-brand.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
