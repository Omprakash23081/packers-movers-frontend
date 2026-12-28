import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Moving Guides and Checklists',
  description:
    'Read expert guides about moving charges in India, packing electronics safely, hiring IBA approved movers, office relocations, and shifting from Nagpur to Pune.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Moving Guides & Checklists | Sunita Cargo',
    description:
      'Practical relocation guides, cost breakdowns, and checklists from our Nagpur moving team.',
    url: '/blog',
    images: ['/images/nagpur.webp'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
