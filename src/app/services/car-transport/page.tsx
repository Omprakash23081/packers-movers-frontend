import type { Metadata } from 'next';
import { ShieldCheck, Truck, Clock, Navigation, MapPin } from 'lucide-react';
import ServicePageTemplate from '@/components/services/ServicePageTemplate';

export const metadata: Metadata = {
  alternates: { canonical: '/services/car-transport' },
  title: 'Car Carrier Services in Nagpur',
  description:
    'Reliable door-to-door car transport from Nagpur using enclosed car carriers, inspection sheets, optional transit insurance, and tracking across India.',
  openGraph: {
    title: 'Car Transport Services in Nagpur | Sunita Cargo',
    description: 'Enclosed hydraulic-ramp car carriers for hatchbacks, sedans, and SUVs across India.',
    url: '/services/car-transport',
    images: ['/images/nagpur.webp'],
  },
};

export default function CarTransportPage() {
  return (
    <ServicePageTemplate
      slug="car-transport"
      badgeText="Door-to-Door Delivery"
      badgeIcon={Navigation}
      plainTitle="Car Transport"
      title={
        <>
          Safe &amp; Enclosed <span className="text-primary">Car Transport</span>
        </>
      }
      description="Relocate your hatchback, sedan, or SUV anywhere in India with zero highway wear. We arrange enclosed car carriers, documented inspections, and scheduled handovers."
      primaryCtaLabel="Get Car Transport Quote"
      introHeading="Secure Vehicle Relocation Network"
      introText="Driving across states adds mileage, fatigue, and road risk. Sunita Cargo coordinates specialized enclosed car carriers with proper wheel chocks and written condition reports."
      features={[
        {
          icon: Truck,
          title: 'Enclosed Car Carriers',
          desc: 'Weather-proof metal containers protect your car from dust, rain, debris, and road grime.',
        },
        {
          icon: MapPin,
          title: 'Door-to-Door Handover',
          desc: 'Coordinated pickup and destination handover points agreed upon clearly in advance.',
        },
        {
          icon: ShieldCheck,
          title: 'Transit Insurance Options',
          desc: 'Optional comprehensive transit insurance covers the declared value of your vehicle.',
        },
        {
          icon: Clock,
          title: 'Status Updates',
          desc: 'Stay informed about dispatch, en-route checkpoints, and scheduled delivery windows.',
        },
      ]}
      stepsHeading="Our 4-Step Car Transit Process"
      steps={[
        {
          title: 'Initial Condition Report',
          desc: 'Joint inspection noting odometer reading, existing marks, and dated photographs from every angle.',
        },
        {
          title: 'Ramp Loading',
          desc: 'Cars are loaded carefully on low-angle ramps to protect bumpers and low-clearance undercarriages.',
        },
        {
          title: 'Wheel Lashing',
          desc: 'Secured with wheel chocks and tire straps rather than chassis hooks to prevent suspension stress.',
        },
        {
          title: 'Destination Handover',
          desc: 'Final inspection and sign-off against the pickup condition report upon delivery.',
        },
      ]}
      pricingHeading="Estimated Car Transport Charges"
      pricingCards={[
        { label: 'Hatchback', subtitle: 'i20, Swift, Baleno', price: 'From ₹8,000' },
        { label: 'Sedan', subtitle: 'City, Verna, Virtus', price: 'From ₹10,500' },
        { label: 'SUV / Luxury', subtitle: 'Creta, Fortuner, BMW', price: 'From ₹14,000' },
      ]}
      pricingNote="* Indicative pricing varies by distance, carrier type, and route. Request a written quote for your exact model."
      faqs={[
        {
          question: 'Can I leave personal belongings in the car?',
          answer:
            'Remove loose items and valuables before pickup. Check the interior and boot with the driver at handover.',
        },
        {
          question: 'What should I record at pickup?',
          answer:
            'Take dated photographs of each side and note existing marks, the odometer reading, and the keys handed over on the condition report.',
        },
        {
          question: 'Can you move a low-clearance car?',
          answer:
            'Share the model, ground clearance, and any modifications before booking. Confirm ramp access and carrier type beforehand.',
        },
      ]}
      sidebarTitle="Book Car Transport"
      sidebarText="Share your car model and destination for a clear carrier estimate."
    />
  );
}
