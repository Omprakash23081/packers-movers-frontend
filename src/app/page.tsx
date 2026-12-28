export const metadata = {
  title: { absolute: 'Packers and Movers in Nagpur | Sunita Cargo' },
  description: 'Plan a move from Wadi, Nagpur. Compare home and office shifting, vehicle transport and storage options. Estimate your moving costs or request a written quote.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Sunita Cargo Packers Movers in Nagpur',
    description: 'Plan a local or intercity move and request a quote from our Wadi team.',
    url: '/',
    images: ['/images/nagpur.webp'],
  },
};

import ServiceCards from '@/components/home/ServiceCards';
import dynamic from 'next/dynamic';
import HeroForm from '../components/home/HeroForm';
import HeroContent from '../components/home/HeroContent';

const Gallery = dynamic(() => import('@/components/home/Gallery'));
const ReviewsWidget = dynamic(() => import('@/components/home/ReviewsWidget'));
const VisualProof = dynamic(() => import('@/components/home/VisualProof'));
const FAQ = dynamic(() => import('@/components/home/FAQ'));
const PricingGuide = dynamic(() => import('@/components/home/PricingGuide'));
const LocationGrid = dynamic(() => import('@/components/home/LocationGrid'));
const CostCalculator = dynamic(() => import('@/components/home/CostCalculator'));


export default function Home() {
  return (
    <>
      <div className="bg-background text-foreground">
        <HeroContent />
        <HeroForm />
        <ServiceCards />
      </div>
      <VisualProof />
      <CostCalculator />
      <PricingGuide />
      <ReviewsWidget />
      <div className="bg-background text-foreground">
        <Gallery />
      </div>
      <LocationGrid />
      <FAQ />
    </>
  );
}
