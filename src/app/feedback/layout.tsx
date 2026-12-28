import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Customer Feedback & Reviews',
  description:
    'Read verified customer reviews and share your feedback with Sunita Cargo Packers Movers about packing, pickup, transport, and delivery.',
  alternates: { canonical: '/feedback' },
  openGraph: {
    title: 'Customer Feedback | Sunita Cargo Packers Movers',
    description: 'Share your relocation experience with our Nagpur moving team.',
    url: '/feedback',
    images: ['/images/nagpur.webp'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
