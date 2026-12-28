import type { Metadata } from 'next';
import { Truck, ShieldCheck, Clock, Users, Zap } from 'lucide-react';
import ServicePageTemplate from '@/components/services/ServicePageTemplate';

export const metadata: Metadata = {
  alternates: { canonical: '/services/loading-unloading' },
  title: 'Loading and Unloading in Nagpur',
  description:
    'Trained loading and unloading services in Nagpur for homes, offices, and rented trucks. Proper lifting straps, dollies, and careful stacking to prevent damage.',
  openGraph: {
    title: 'Loading & Unloading Services in Nagpur | Sunita Cargo',
    description: 'Hire trained moving crews for safe heavy furniture and appliance loading or unloading.',
    url: '/services/loading-unloading',
    images: ['/images/nagpur.webp'],
  },
};

export default function LoadingUnloadingPage() {
  return (
    <ServicePageTemplate
      slug="loading-unloading"
      badgeText="Expert Handling"
      badgeIcon={Truck}
      plainTitle="Loading & Unloading"
      title={
        <>
          Safe <span className="text-primary">Loading &amp; Unloading</span>
        </>
      }
      description="Heavy wardrobes, appliances, or delicate cartons—our trained crew uses proper lifting techniques and equipment to load and unload every item without damage."
      primaryCtaLabel="Book Crew Now"
      introHeading="Why Professional Loading Matters"
      introText="Most relocation damage happens during lifting, stair turns, and poor truck stacking. Our team treats loading systematically—balancing weight, securing straps, and protecting walls and floors."
      features={[
        {
          icon: Users,
          title: 'Trained Crew',
          desc: 'Experienced movers use ergonomic lifting methods to protect both items and doorways.',
        },
        {
          icon: Zap,
          title: 'Moving Equipment',
          desc: 'Dollies, sliders, and lifting straps make moving heavy appliances smooth and controlled.',
        },
        {
          icon: ShieldCheck,
          title: 'Property Protection',
          desc: 'Careful maneuvering around corners, railings, tiles, and elevator doors.',
        },
        {
          icon: Clock,
          title: 'Time Efficiency',
          desc: 'Coordinated teamwork loads and unloads faster than unorganized casual labor.',
        },
      ]}
      checklistHeading="What Is Included"
      checklist={[
        'Standard furniture dismantling',
        'Systematic truck stacking',
        'Balanced space utilization',
        'Securing with lashing belts',
        'Careful destination unloading',
        'Basic placement & assembly',
        'Packing debris clearance',
        'Final item count check',
      ]}
      callout={{
        title: 'Already Have Your Own Truck?',
        text: 'You can hire our trained Nagpur crew solely for loading and unloading your vehicle safely.',
        ctaLabel: 'Hire Our Crew',
        ctaHref: '/contact',
      }}
      faqs={[
        {
          question: 'Can I book labour for my own truck?',
          answer:
            'Give the team the vehicle type, arrival time, and inventory so they can confirm crew availability and the scope of work.',
        },
        {
          question: 'What affects unloading costs?',
          answer:
            'Heavy items, stairs, carry distance, and waiting time can change the crew size and duration.',
        },
      ]}
      sidebarTitle="Get a Labour Quote"
      sidebarText="Tell us the floor details and inventory for a crew estimate."
    />
  );
}
