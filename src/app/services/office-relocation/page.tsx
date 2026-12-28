import type { Metadata } from 'next';
import { Clock, ShieldCheck, Zap, HardHat, Monitor } from 'lucide-react';
import ServicePageTemplate from '@/components/services/ServicePageTemplate';

export const metadata: Metadata = {
  alternates: { canonical: '/services/office-relocation' },
  title: 'Office Relocation Services in Nagpur',
  description:
    'Corporate and office relocation services in Nagpur. Safe handling of IT equipment, servers, and office furniture with weekend shifts to minimize business downtime.',
  openGraph: {
    title: 'Office Relocation Services in Nagpur | Sunita Cargo',
    description: 'Weekend corporate shifts, anti-static IT packing, and modular furniture assembly in Nagpur.',
    url: '/services/office-relocation',
    images: ['/images/nagpur.webp'],
  },
};

export default function OfficeRelocationPage() {
  return (
    <ServicePageTemplate
      slug="office-relocation"
      badgeText="Zero Business Downtime"
      badgeIcon={Clock}
      plainTitle="Office Relocation"
      title={
        <>
          Corporate <span className="text-primary">Office Relocation</span>
        </>
      }
      description="Relocating a business demands precision, speed, and security. We coordinate weekend transitions, IT asset packing, and modular furniture setup so your team gets back to work fast."
      primaryCtaLabel="Schedule Pre-Move Survey"
      introHeading="Why Businesses Choose Sunita Cargo"
      introText="An office move involves sensitive records, expensive IT infrastructure, and strict operational deadlines. Our commercial team plans every step around your working hours in MIHAN, Hingna, Sitabuldi, and beyond."
      features={[
        {
          icon: Zap,
          title: 'Weekend & Night Moves',
          desc: 'We pack after hours or on Friday evening and complete setup so operations resume smoothly on Monday.',
        },
        {
          icon: Monitor,
          title: 'IT & Server Handling',
          desc: 'Anti-static wrapping for servers, systematic cable labeling, and cushioned crates for monitors and workstations.',
        },
        {
          icon: HardHat,
          title: 'Commercial Crew',
          desc: 'Experienced technicians handle modular workstation dismantling, conference tables, and heavy storage racks.',
        },
        {
          icon: ShieldCheck,
          title: 'Document Security',
          desc: 'Tamper-proof sealed crates for confidential files, HR archives, and physical records.',
        },
      ]}
      stepsHeading="The Corporate Shifting Plan"
      steps={[
        {
          title: 'Strategic Planning',
          desc: 'A dedicated coordinator maps building access windows, lift slots, and the new floor plan with your admin team.',
        },
        {
          title: 'Asset Tagging & Inventory',
          desc: 'Desks, chairs, and computers are labeled by department and destination seat.',
        },
        {
          title: 'IT Packing',
          desc: 'Servers and workstations are wrapped in anti-static bubble film and loaded into reinforced crates.',
        },
        {
          title: 'Modular Dismantling',
          desc: 'Workstations, partitions, and cabinets are dismantled cleanly and wrapped to prevent scratches.',
        },
        {
          title: 'Unloading & Deployment',
          desc: 'Everything is positioned per your new layout and reassembled for your IT team to connect.',
        },
      ]}
      callout={{
        title: 'Request a Corporate Proposal',
        text: 'Office relocations benefit from a site visit. Call our commercial desk to arrange an office audit and written proposal.',
        ctaLabel: 'Call Commercial Desk',
        ctaHref: 'tel:+917387661300',
      }}
      faqs={[
        {
          question: 'How can we limit downtime?',
          answer:
            'Group workstations by team and label boxes by destination desk. Agree on the shutdown window, building access, and priority equipment with your IT team.',
        },
        {
          question: 'What should the office inventory include?',
          answer:
            'Count desks, chairs, screens, printers, cabinets, and cartons. List oversized items separately and send floor plans for both locations.',
        },
      ]}
      sidebarTitle="Contact B2B Team"
      sidebarText="Share your office size and timeline for a structured relocation proposal."
    />
  );
}
