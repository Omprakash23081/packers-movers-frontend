import type { Metadata } from 'next';
import { Home, PackageCheck, ShieldCheck, Box, UserCheck } from 'lucide-react';
import ServicePageTemplate from '@/components/services/ServicePageTemplate';

export const metadata: Metadata = {
  alternates: { canonical: '/services/house-shifting' },
  title: 'House Shifting Services in Nagpur',
  description:
    'Stress-free, secure, and affordable home relocation in Nagpur. Multi-layer packing, protective wrapping, and dedicated move managers. Get a free quote today.',
  openGraph: {
    title: 'House Shifting Services in Nagpur | Sunita Cargo',
    description: 'Room-by-room home packing, furniture dismantling, closed-truck transit, and unpacking in Nagpur.',
    url: '/services/house-shifting',
    images: ['/images/nagpur.webp'],
  },
};

export default function HouseShiftingPage() {
  return (
    <ServicePageTemplate
      slug="house-shifting"
      badgeText="House Shifting"
      badgeIcon={Home}
      plainTitle="House Shifting"
      title={
        <>
          <span className="text-primary">House Shifting</span> Services
        </>
      }
      description="From delicate glassware to heavy wooden furniture, we handle your entire household with multi-layer packing methods, closed-container transport, and careful setup at your new home."
      primaryCtaLabel="Get Instant Moving Quote"
      introHeading="Why Families Choose Us for Home Relocation"
      introText="Moving a house is an important transition. Our trained, permanent packing crew handles every room carefully—from fragile kitchenware and TVs to heavy wardrobes—with written pricing and clear timelines."
      features={[
        {
          icon: Box,
          title: 'Protective Packing',
          desc: 'Edge guards, bubble wrap, stretch film, corrugated sheets, and heavy-duty cartons protect against transit impact.',
        },
        {
          icon: UserCheck,
          title: 'Dedicated Move Manager',
          desc: 'A single point of contact supervises the crew, answers questions, and keeps pickup and delivery on schedule.',
        },
        {
          icon: ShieldCheck,
          title: 'Transparent Pricing',
          desc: 'Packing, labour, transport, and any extra handling are listed clearly in your written estimate before booking.',
        },
        {
          icon: PackageCheck,
          title: 'Unpacking & Setup',
          desc: 'We unload room by room, reassemble basic furniture, and help you settle into your new space quickly.',
        },
      ]}
      stepsHeading="Our End-to-End Shifting Process"
      steps={[
        {
          title: 'Free Pre-Move Survey',
          desc: 'We review the volume of goods, fragile items, and staircase or lift access to prepare an accurate quote.',
        },
        {
          title: 'Material Dispatch & Packing',
          desc: 'Our crew arrives with packing supplies and packs each room systematically with clear labels.',
        },
        {
          title: 'Secure Loading',
          desc: 'Heavy furniture is loaded first with dollies and straps, followed by lighter labeled cartons.',
        },
        {
          title: 'Transit & Updates',
          desc: 'Belongings travel in enclosed, weather-proof containers with tracking updates for intercity routes.',
        },
        {
          title: 'Unpacking & Rearrangement',
          desc: 'We unload, unpack, clear away packing debris, and arrange major furniture as directed.',
        },
      ]}
      pricingHeading="Estimated House Shifting Charges"
      pricingCards={[
        { label: '1 BHK Setup', subtitle: 'Standard furniture & boxes', price: 'From ₹4,500' },
        { label: '2 BHK Setup', subtitle: 'Ideal for small families', price: 'From ₹7,500' },
        { label: '3+ BHK / Villa', subtitle: 'Full household & electronics', price: 'From ₹12,000' },
      ]}
      pricingNote="* Indicative local rates. Final price depends on total volume, floor level, lift access, and distance."
      guarantee={{
        title: 'The Sunita Cargo Safety Guarantee',
        text: 'Every home relocation is handled by trained in-house staff with optional comprehensive transit insurance covering declared value against unexpected transit incidents.',
        badge: 'Optional 100% Transit Insurance',
      }}
      faqs={[
        {
          question: 'How long does a local house move take?',
          answer:
            'A small move may fit into one day. Share both floor numbers, lift access, and an inventory so the team can estimate packing and unloading time.',
        },
        {
          question: 'Will furniture need dismantling?',
          answer:
            'Measure doorways and lift openings for beds and wardrobes. Confirm dismantling and reassembly charges before booking.',
        },
        {
          question: 'What should I keep with me?',
          answer: 'Set aside keys, documents, medicines, and a bag of essentials for your first night.',
        },
      ]}
      sidebarTitle="Book Your Move"
      sidebarText="Enter your details for a free survey and a written house shifting estimate."
    />
  );
}
