import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/track' },
  title: 'Track Your Shipment',
  description:
    'Monitor your shipment status in real time with Sunita Cargo Packers and Movers. Enter your phone number or tracking ID to track your relocation from Nagpur.',
  openGraph: {
    title: 'Track Shipment | Sunita Cargo Packers Movers',
    description: 'Check live delivery status using your tracking ID or registered mobile number.',
    url: '/track',
    images: ['/images/nagpur.webp'],
  },
};

export default function TrackLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
