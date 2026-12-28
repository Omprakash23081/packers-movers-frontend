import type { Metadata } from 'next';
import { ShieldCheck, Clock, Lock, Thermometer, UserCheck } from 'lucide-react';
import ServicePageTemplate from '@/components/services/ServicePageTemplate';

export const metadata: Metadata = {
  alternates: { canonical: '/services/warehouse-storage' },
  title: 'Warehouse Storage Services in Nagpur',
  description:
    'Safe, clean, CCTV-monitored warehouse storage in Wadi, Nagpur for household goods and office inventory. Flexible short-term and long-term plans.',
  openGraph: {
    title: 'Warehouse Storage Services in Nagpur | Sunita Cargo',
    description: 'Short-term and long-term CCTV-monitored household and commercial storage in Nagpur.',
    url: '/services/warehouse-storage',
    images: ['/images/nagpur.webp'],
  },
};

export default function WarehousePage() {
  return (
    <ServicePageTemplate
      slug="warehouse-storage"
      badgeText="Secure & CCTV-Monitored"
      badgeIcon={ShieldCheck}
      plainTitle="Warehouse Storage"
      title={
        <>
          Safe &amp; Secure <span className="text-primary">Warehouse Storage</span>
        </>
      }
      description="Renovating your home, moving abroad, or holding stock between lease dates? Our Wadi warehouse offers organized, monitored storage for short- and long-term needs."
      primaryCtaLabel="Get Storage Quote"
      introHeading="Organized Storage Built for Peace of Mind"
      introText="Whether storing a few cartons or a full household, Sunita Cargo packs, catalogs, and keeps your goods protected in our monitored Nagpur facility until you are ready for delivery."
      features={[
        {
          icon: Lock,
          title: '24/7 CCTV Monitoring',
          desc: 'Continuous camera monitoring and controlled access keep stored items secure.',
        },
        {
          icon: Thermometer,
          title: 'Dust & Moisture Control',
          desc: 'Raised storage, wrapped surfaces, and clean bays shield furniture and electronics.',
        },
        {
          icon: Clock,
          title: 'Flexible Duration',
          desc: 'Store for a week, a month, or longer with simple extension terms.',
        },
        {
          icon: UserCheck,
          title: 'Inventory Receipts',
          desc: 'Every stored carton and furniture piece is tagged and listed on a signed receipt.',
        },
      ]}
      checklistHeading="Items We Store"
      checklist={[
        'Household furniture',
        'Office workstations',
        'IT & electronic assets',
        'Personal luggage & cartons',
        'Exhibition materials',
        'Commercial inventory',
      ]}
      callout={{
        title: 'Storage Starting at ₹60/day',
        text: 'Pay only for the space and duration you need. Contact us to confirm pickup, storage, and return delivery charges.',
        ctaLabel: 'Inquire About Rates',
        ctaHref: '/contact',
      }}
      faqs={[
        {
          question: 'How much space will I need?',
          answer:
            'Share the number and dimensions of cartons, furniture, and appliances along with the expected storage period.',
        },
        {
          question: 'What should I confirm before storing goods?',
          answer:
            'Ask for the inventory receipt, access arrangements, minimum rental period, and charges for collection and return delivery.',
        },
      ]}
      sidebarTitle="Storage Request"
      sidebarText="Tell us what you need to store and for how long for a custom quote."
    />
  );
}
