import type { Metadata } from 'next';
import { MapPin, Clock, ShieldCheck, Truck, Zap } from 'lucide-react';
import ServicePageTemplate from '@/components/services/ServicePageTemplate';

export const metadata: Metadata = {
  alternates: { canonical: '/services/local-shifting' },
  title: 'Local Shifting Services in Nagpur',
  description:
    'Fast, affordable local shifting within Nagpur. We coordinate parking, service lifts, packing, and same-day delivery across Wadi, Dharampeth, Manish Nagar, and more.',
  openGraph: {
    title: 'Local Shifting Services in Nagpur | Sunita Cargo',
    description: 'Same-day local home and office moving across all Nagpur neighborhoods.',
    url: '/services/local-shifting',
    images: ['/images/nagpur.webp'],
  },
};

export default function LocalShiftingPage() {
  return (
    <ServicePageTemplate
      slug="local-shifting"
      badgeText="City-Wide Coverage"
      badgeIcon={MapPin}
      plainTitle="Local Shifting"
      title={
        <>
          Fast <span className="text-primary">Local Shifting</span> Services
        </>
      }
      description="Moving across the street or across Nagpur? We provide swift, carefully packed local relocations with furniture dismantling, closed vehicles, and setup help."
      primaryCtaLabel="Book Local Move"
      introHeading="Efficiency Meets Affordability"
      introText="Local moves don't have to take all weekend. Our Nagpur team navigates tight residential lanes and coordinates apartment service lifts so your belongings move safely in minimal time."
      features={[
        {
          icon: Clock,
          title: 'Same-Day Completion',
          desc: 'Most 1–2 BHK moves within Nagpur are packed, transported, and unloaded on the same day.',
        },
        {
          icon: Zap,
          title: 'Transparent Quotes',
          desc: 'Labor, transport, and agreed packing materials are itemized clearly upfront.',
        },
        {
          icon: ShieldCheck,
          title: 'Protective Handling',
          desc: 'Even for short distances, furniture and appliances receive blankets and edge protection.',
        },
        {
          icon: Truck,
          title: 'City-Sized Fleet',
          desc: 'Right-sized enclosed trucks built for narrow lanes and residential parking.',
        },
      ]}
      checklistHeading="What Makes Our Local Service Better"
      checklist={[
        'Apartment lift coordination',
        'Bed & wardrobe dismantling',
        'Closed-body weather-proof trucks',
        'Trained local crew',
        'Labeled room-wise cartons',
        'Same-day placement help',
      ]}
      pricingHeading="Estimated Local Moving Charges"
      pricingCards={[
        { label: '1 BHK', price: '₹4,000 – ₹6,500' },
        { label: '2 BHK', price: '₹6,000 – ₹9,500' },
        { label: '3 BHK', price: '₹9,000 – ₹14,000' },
      ]}
      pricingNote="* Rates vary by inventory volume, floor numbers, carry distance, and lift access. Taxes extra as applicable."
      faqs={[
        {
          question: 'Can a local move be completed in a day?',
          answer:
            'Check both building access windows, the number of trips, and the packing estimate before planning a same-day move.',
        },
        {
          question: 'How do I prepare an apartment pickup?',
          answer:
            'Reserve the service lift and confirm parking, gate permissions, and the loading point with the building manager.',
        },
      ]}
      sidebarTitle="Book Local Move"
      sidebarText="Share your Nagpur pickup and drop details for a quick estimate."
    />
  );
}
