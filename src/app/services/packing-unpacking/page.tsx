import type { Metadata } from 'next';
import { PackageOpen, ShieldCheck, Box, CheckCircle2, Layers } from 'lucide-react';
import ServicePageTemplate from '@/components/services/ServicePageTemplate';

export const metadata: Metadata = {
  alternates: { canonical: '/services/packing-unpacking' },
  title: 'Packing and Unpacking in Nagpur',
  description:
    'Quality packing and unpacking services in Nagpur using bubble wrap, corrugated sheets, sturdy cartons, and custom crates for fragile goods and electronics.',
  openGraph: {
    title: 'Packing & Unpacking Services in Nagpur | Sunita Cargo',
    description: 'Item-specific packing materials, room-wise labeling, and unpacking assistance in Nagpur.',
    url: '/services/packing-unpacking',
    images: ['/images/nagpur.webp'],
  },
};

export default function PackingUnpackingPage() {
  return (
    <ServicePageTemplate
      slug="packing-unpacking"
      badgeText="Protective Packing"
      badgeIcon={PackageOpen}
      plainTitle="Packing & Unpacking"
      title={
        <>
          Expert <span className="text-primary">Packing &amp; Unpacking</span>
        </>
      }
      description="Good packing prevents damage long before the truck moves. Using sturdy materials and room-wise labeling, we protect every box from pickup through unpacking."
      primaryCtaLabel="Get Packing Estimate"
      introHeading="Layered Protection for Every Item"
      introText="Not every item belongs in the same box. We match packing materials—bubble wrap, foam, double-wall cartons, and wooden crates—to the fragility and weight of each item."
      features={[
        {
          icon: Layers,
          title: 'Shock Absorption',
          desc: 'Multiple layers of bubble wrap and foam sheets cushion against bumps and transit vibrations.',
        },
        {
          icon: Box,
          title: 'Custom Crating',
          desc: 'Reinforced wooden crates protect large TVs, glass tops, mirrors, and fragile artwork.',
        },
        {
          icon: ShieldCheck,
          title: 'Moisture Protection',
          desc: 'Stretch film wraps seal out dust, grime, and monsoon humidity during transit.',
        },
        {
          icon: CheckCircle2,
          title: 'Room-Wise Labeling',
          desc: 'Clear labels simplify inventory checks and speed up unpacking in your new home.',
        },
      ]}
      checklistHeading="Packing Materials We Use"
      checklist={[
        'Heavy-duty cartons',
        'Air bubble wrap',
        'Corrugated sheets',
        'Stretch film',
        'EPE foam sheets',
        'Industrial tape',
        'Corner edge protectors',
        'Custom wooden crates',
        'Wardrobe / garment boxes',
      ]}
      guarantee={{
        title: 'The Unpacking Advantage',
        text: 'Stop living out of boxes for weeks. Our team helps unpack cartons, reassemble beds, arrange major furniture, and collect empty packing debris.',
        badge: 'Room-by-Room Setup Assistance',
      }}
      faqs={[
        {
          question: 'Which materials are used for packing?',
          answer:
            'The choice depends on the item. Discuss cartons for books, cushioning for glassware, and corner protection for furniture.',
        },
        {
          question: 'Does unpacking include furniture assembly?',
          answer:
            'List the items that need assembly and ask for this work and removal of packing materials to be included in the estimate.',
        },
      ]}
      sidebarTitle="Get Packing Quote"
      sidebarText="Share your room count and fragile items for a material and labour estimate."
    />
  );
}
