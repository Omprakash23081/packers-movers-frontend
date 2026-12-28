import type { Metadata } from 'next';
import { ShieldCheck, Truck, Clock, Shield, CheckCircle2 } from 'lucide-react';
import ServicePageTemplate from '@/components/services/ServicePageTemplate';

export const metadata: Metadata = {
  alternates: { canonical: '/services/bike-transport' },
  title: 'Bike Transport Services in Nagpur',
  description:
    'Scratch-resistant bike packing, enclosed two-wheeler carriers, and optional transit insurance in Nagpur. Safe scooter and motorcycle relocation across India.',
  openGraph: {
    title: 'Bike Transport Services in Nagpur | Sunita Cargo',
    description: 'Multi-layer foam wrapping and secure tie-down transport for scooters and motorcycles.',
    url: '/services/bike-transport',
    images: ['/images/nagpur.webp'],
  },
};

export default function BikeTransportPage() {
  return (
    <ServicePageTemplate
      slug="bike-transport"
      badgeText="Scratch-Resistant Packing"
      badgeIcon={ShieldCheck}
      plainTitle="Bike Transport"
      title={
        <>
          Safe <span className="text-primary">Bike Transport</span> Services
        </>
      }
      description="Whether relocating a daily scooter or a touring motorcycle, we provide multi-layer protective wrapping, sturdy tie-downs, and enclosed carrier options across India."
      primaryCtaLabel="Get Bike Quote"
      introHeading="Why Trust Us With Your Two-Wheeler?"
      introText="Loose packing causes scratches, broken indicators, and mirror damage. Our team wraps every vulnerable panel carefully and secures two-wheelers upright using proper straps and wheel chocks."
      features={[
        {
          icon: Shield,
          title: 'Multi-Layer Packing',
          desc: 'Foam sheets, bubble wrap, and corrugated padding protect fuel tanks, headlights, and body panels.',
        },
        {
          icon: Truck,
          title: 'Enclosed Carriers',
          desc: 'Protected inside covered vehicles away from dust, rain, and loose household cargo.',
        },
        {
          icon: CheckCircle2,
          title: 'Wheel Chocks & Straps',
          desc: 'Ramps and heavy-duty ratchet straps keep the bike upright and steady throughout transit.',
        },
        {
          icon: Clock,
          title: 'Scheduled Delivery',
          desc: 'Clear pickup handover notes and regular transit updates until delivery.',
        },
      ]}
      stepsHeading="Our Bike Transportation Process"
      steps={[
        {
          title: 'Pre-Move Inspection',
          desc: 'We record the odometer reading, existing marks, and accessories on a handover sheet.',
        },
        {
          title: 'Preparation',
          desc: 'Detachable mirrors or loose fittings are secured separately; fuel levels are adjusted per carrier rules.',
        },
        {
          title: 'Protective Wrapping',
          desc: 'Foam, bubble wrap, and corrugated sheets cushion exposed edges, levers, and tanks.',
        },
        {
          title: 'Loading & Lashing',
          desc: 'Wheeled up a ramp and lashed upright to prevent movement during highway transit.',
        },
        {
          title: 'Delivery Verification',
          desc: 'Careful unwrapping and final condition check at your destination.',
        },
      ]}
      faqs={[
        {
          question: 'How do I prepare my bike for collection?',
          answer:
            'Remove detachable accessories and confirm fuel level and handover instructions with the team before collection.',
        },
        {
          question: 'How is the cost calculated?',
          answer:
            'Share the make, model, origin, destination, and date. Ask for packing, pickup, and delivery costs separately.',
        },
      ]}
      sidebarTitle="Get Transport Quote"
      sidebarText="Enter your bike route and contact details for an accurate quote."
    />
  );
}
