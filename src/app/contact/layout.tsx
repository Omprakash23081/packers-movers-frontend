import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/contact' },
  title: 'Contact Our Wadi Office in Nagpur',
  description:
    'Get in touch with Sunita Cargo Packers Movers in Nagpur. Visit our head office at Dawalameti, Amravati Road, Wadi, or call our 24/7 helpline at +91 7387661300 for a free moving quote.',
  keywords: [
    'Contact Packers and Movers Nagpur',
    'Sunita Cargo Packers Contact',
    'Nagpur Moving Quote',
    'Packers and Movers Wadi Nagpur Phone Number',
  ],
  openGraph: {
    title: 'Contact Sunita Cargo Packers Movers Nagpur',
    description: 'Get an instant quote or 24/7 support for your relocation needs in Nagpur.',
    url: '/contact',
    type: 'website',
    images: ['/images/nagpur.webp'],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
