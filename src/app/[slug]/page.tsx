import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Truck, ShieldCheck, CheckCircle2, Phone, Info, HelpCircle, Award, Users, Settings, Zap, Heart, Box, Navigation, IndianRupee } from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { generateIntro, generateLocalPricing, generateLocalizedFAQs, generateLocalInsights } from '@/lib/content-engine';
import { getCityTrait } from '@/lib/city-data';
import { cities, services, featuredLocations } from '@/lib/locations';
import FAQSchema from '@/components/seo/FAQSchema';
import RouteMatrix from '@/components/seo/RouteMatrix';
import PricingGrid from '@/components/home/PricingGrid';

const CostCalculator = dynamic(() => import('@/components/home/CostCalculator'));
const VisualProof = dynamic(() => import('@/components/home/VisualProof'));
import SlugQuoteForm from '@/components/forms/SlugQuoteForm';


const getTitleCase = (str: string) => {
  if (!str) return '';
  return str.split('-').map(word => (word.charAt(0) || '').toUpperCase() + word.slice(1)).join(' ');
};

export const dynamicParams = true;

export function generateStaticParams() {
  return featuredLocations.filter(slug => slug !== 'packers-and-movers-nagpur')
    .map(slug => ({ slug }));
}

type Props = {
  params: { slug: string };
};

type SlugData =
  | { type: 'route', from: string, to: string, service: string }
  | { type: 'service-city', service: string, city: string }
  | { type: 'locality', service: string, locality: string, city: string };

function parseSlug(slug: string): SlugData | null {
  if (!slug) return null;
  // Pattern 1: [from]-to-[to]-[service]
  const routeMatch = slug.match(/^([a-z-]+)-to-([a-z-]+)-(packers-movers|car-transport|home-shifting|office-relocation|bike-transport|warehouse-storage|car-bike-transport)$/);
  if (routeMatch) {
    const [, from, to] = routeMatch;
    if (from === to || !cities.includes(from) || !cities.includes(to)) return null;
    return {
       type: 'route',
       from: routeMatch[1],
       to: routeMatch[2],
       service: routeMatch[3]
    };
  }

  for (const service of services) {
    if (!slug.startsWith(service + '-')) continue;
    const city = slug.slice(service.length + 1);
    if (cities.includes(city)) return { type: 'service-city', service, city };
    const match = city.match(/^in-([a-z0-9-]+)-([a-z]+)$/);
    if (match && cities.includes(match[2]) && getCityTrait(match[2]).localities?.includes(match[1])) {
      return { type: 'locality', service, locality: match[1], city: match[2] };
    }
  }
  return null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = params?.slug || '';
  const data = parseSlug(slug);
  if (!data) notFound();
  const service = getTitleCase(data.service);
  const place = data.type === 'route'
    ? 'from ' + getCityTrait(data.from).name + ' to ' + getCityTrait(data.to).name
    : 'in ' + (data.type === 'locality' ? getTitleCase(data.locality) + ', ' : '') + getCityTrait(data.city).name;
  return {
    title: service + ' ' + place,
    description: data.type === 'service-city'
      ? generateIntro(data.city, data.service)
      : 'Plan ' + service.toLowerCase() + ' ' + place + '. Check packing options, pickup access and delivery timing, then request an estimate from Sunita Cargo.',
    alternates: { canonical: '/' + slug },
  };
}

export default function DynamicSEOPage({ params }: Props) {
  const slug = params?.slug || '';
  const data = parseSlug(slug);
  if (!data) notFound();

  const isRoute = data.type === 'route';
  const isLocality = data.type === 'locality';
  const serviceName = getTitleCase(data.service);
  const targetCity = data.type === 'route' ? getCityTrait(data.to!).name : getCityTrait(data.city!).name;
  const targetLocality = data.type === 'locality' ? getTitleCase(data.locality!) : null;
  const originCity = data.type === 'route' ? getCityTrait(data.from!).name : targetCity;

  const cityKey = (data.type === 'service-city' || data.type === 'locality') ? data.city : data.from;
  const cityTrait = getCityTrait(cityKey);
  const showHomePrices = !isRoute && ['house-shifting', 'packers-and-movers'].includes(data.service);
  const nagpurCar = slug === 'car-transport-nagpur';
  const mainTitle = data.type === 'route'
    ? `${serviceName} from ${originCity} to ${targetCity}`
    : data.type === 'locality'
      ? `${serviceName} in ${targetLocality}, ${targetCity}`
      : `${serviceName} in ${targetCity}`;

  return (
    <div className="w-full">
      <FAQSchema faqs={
        data.type === 'service-city'
          ? generateLocalizedFAQs(data.city, serviceName)
          : data.type === 'locality'
            ? generateLocalizedFAQs(data.city, serviceName, targetLocality)
            : []
      } />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-background pt-24 pb-20 border-b border-border text-center overflow-hidden">
        <div className="container mx-auto px-4 max-w-4xl relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-10" />

          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
            <Truck size={16} className="mr-2" />
            Licensed {serviceName} Experts
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-[1.1] animate-in fade-in slide-in-from-bottom-4 duration-1000">
             {mainTitle}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed animate-in fade-in duration-1000 delay-300 text-balance">
            {isRoute
              ? `Planning a move from ${originCity} to ${targetCity}? Share your inventory, dates and delivery access to compare transport options.`
              : isLocality
                ? `For ${serviceName.toLowerCase()} in ${targetLocality}, ${targetCity}, share the pickup lane, parking access and preferred moving date.`
                : generateIntro(data.city!, data.service!)}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-in fade-in duration-1000 delay-500">
            <Button asChild size="lg" className="rounded-full shadow-apple h-14 px-8 text-lg font-bold cursor-pointer">
              <a href="#calculator">Calculate Shifting Cost</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full bg-white/10 backdrop-blur-md h-14 px-8 text-lg font-bold border-white/20 text-white hover:bg-white/20 transition-all">
              <a href="tel:+917387661300">Call Now: +91 7387661300</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Trust & Certifications */}
      <div className="bg-section/50 border-b border-border py-8">
        <div className="container mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500 overflow-hidden">
           {['Packing', 'Loading', 'Transport', 'Unloading', 'Storage'].map(badge => (
             <div key={badge} className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground">
               <ShieldCheck size={14} className="text-primary"/> {badge}
             </div>
           ))}
        </div>
      </div>



      {/* Cost Calculator Section */}
      <div id="calculator" className="bg-background py-16 border-b border-border">
        <div className="container mx-auto px-4 max-w-6xl">
          <CostCalculator />
        </div>
      </div>

      {/* Main Content Area (Two-Column Layout) */}
      <section className="py-20 w-full px-2 lg:px-8 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          {/* Left Column (Main SEO Content) */}
          <div className="lg:col-span-8 space-y-20 order-3 lg:order-1">

            {nagpurCar && (
              <section className="space-y-5">
                <h2 className="text-3xl font-bold">Arranging car pickup in Nagpur</h2>
                <p>For pickup near Wadi or along Amravati Road, share the exact gate location with our Wadi team. If a carrier cannot turn into your lane, confirm a nearby handover point and who will move the car there.</p>
                <h3 className="text-xl font-semibold">Before handing over the keys</h3>
                <p>Record the odometer and existing marks on a dated inspection sheet. Agree on pickup and delivery locations, carrier type, loading charges and insurance terms in writing.</p>
                <Link className="inline-block text-primary underline" href="/projects/luxury-car-transport-nagpur-pune">See a Nagpur to Pune car transport project</Link>
              </section>
            )}
            {showHomePrices && (
            <div className="space-y-8">
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500"><IndianRupee /></div>
                  <h2 className="text-3xl font-black tracking-tight text-foreground">Estimated Local Home Moving Costs in {targetCity}</h2>
               </div>
               <div className="overflow-hidden rounded-3xl border border-border bg-section/10">
                  <table className="w-full text-left">
                     <thead className="bg-white/5">
                        <tr>
                           <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-white/40">Home/Office Size</th>
                           <th className="px-6 py-4 text-xs font-black uppercase tracking-widest text-white/40">Estimated Price</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-border">
                        {generateLocalPricing(cityKey).table?.map((row, idx) => (
                           <tr key={idx} className="hover:bg-white/5 transition-colors">
                              <td className="px-6 py-4 font-bold text-white">{row.size}</td>
                              <td className="px-6 py-4 font-black text-primary">{row.price}</td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>

            )}
            {showHomePrices && <RouteMatrix city={targetCity} />}

            {/* 3. In-Depth Introduction (SEO Boost) */}
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <h2 className="text-4xl font-extrabold tracking-tight text-foreground border-l-8 border-primary pl-6 mb-8">
                Preparing for {mainTitle}
              </h2>
              <p className="text-muted-foreground leading-extra-relaxed">
                Send photos of bulky items and both building entrances with your enquiry. Ask for a written breakdown of packing materials, labour, transport and any additional handling charges.
              </p>
              {cityKey === 'pune' && (
                <Link href="/blog/nagpur-to-pune-relocation-guide" className="text-primary">Read the Nagpur to Pune moving case study</Link>
              )}

              <div className="bg-primary/10 border border-primary/20 p-8 rounded-3xl mt-8">
                 <div className="flex items-center gap-3 mb-4 text-primary">
                    <Navigation size={24} />
                    <h3 className="text-xl font-bold m-0 text-foreground">Local Shifting Insights for {targetCity}</h3>
                 </div>
                 <p className="text-sm text-muted-foreground italic leading-relaxed m-0">
                    {generateLocalInsights(data.type === 'route' ? data.to : data.city)}
                 </p>
              </div>

              <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                 <div className="bg-white/5 p-6 rounded-2xl border border-white/10 flex gap-4">
                    <Award className="text-accent shrink-0" size={32} />
                    <div>
                      <h4 className="font-bold text-foreground">Before pickup</h4>
                      <p className="text-sm text-muted-foreground">Photograph fragile items and keep a numbered inventory.</p>
                    </div>
                 </div>
                 <div className="bg-white/5 p-6 rounded-2xl border border-white/10 flex gap-4">
                    <Users className="text-primary shrink-0" size={32} />
                    <div>
                      <h4 className="font-bold text-foreground">At delivery</h4>
                      <p className="text-sm text-muted-foreground">Match each item to your inventory and record any damage before signing.</p>
                    </div>
                 </div>
              </div>
            </div>

          </div>

          {/* Right Column (Sidebar) */}
          <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-24 z-20 order-1 lg:order-2" id="quote">
            <Card className="apple-card border-none bg-[#0B1120] border-primary/20 shadow-2xl shadow-primary/10 overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-primary to-accent w-full" />
              <CardContent className="p-5 sm:p-8">
                <div className="flex items-center gap-2 mb-6 text-primary">
                  <Zap size={20} fill="currentColor"/>
                  <span className="text-xs font-black uppercase tracking-[0.2em]">Priority Callback</span>
                </div>
                <h3 className="font-black text-3xl mb-3 text-white">Request a moving quote</h3>
                <p className="text-sm text-secondary mb-8 leading-relaxed font-medium">Share your moving details for an estimate.</p>
                <SlugQuoteForm originCity={originCity} />
              </CardContent>
            </Card>

            <div className="space-y-4">
               <Link href="tel:+917387661300" className="flex items-center gap-4 p-6 rounded-3xl bg-section border border-border group hover:border-primary/50 transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform"><Phone size={24}/></div>
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Speak to Expert</p>
                    <p className="text-lg font-black text-foreground">+91 7387661300</p>
                  </div>
               </Link>

               <div className="p-8 rounded-[2rem] bg-gradient-to-br from-section to-background border border-border space-y-6">
                  <div className="flex items-center gap-3">
                     <Info className="text-primary" size={24} />
                     <h4 className="font-extrabold text-lg">Quick Guide</h4>
                  </div>
                  <ul className="space-y-4 text-sm">
                     <li className="flex justify-between border-b border-white/5 pb-2"><span className="text-muted-foreground font-medium">Service Area:</span> <span className="font-black">{targetCity}</span></li>
                     <li className="flex justify-between border-b border-white/5 pb-2"><span className="text-muted-foreground font-medium">Transit Type:</span> <span className="font-black">Closed Container</span></li>
                     <li className="flex justify-between"><span className="text-muted-foreground font-medium">Insurance:</span> <span className="font-black">Available</span></li>
                  </ul>
               </div>
            </div>
          </div>

        </div>
      </section>

      {/* Full-Width Section (Workflow and everything after it) */}
      <section className="py-20 w-full px-2 max-w-6xl mx-auto space-y-24 border-t border-border">

        {/* 4. Process Section - Expanded */}
        <div className="space-y-10">
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-foreground">The Sunita Cargo {serviceName} Workflow</h2>
            <p className="text-muted-foreground mt-2 text-lg">Professionalism at every step of your journey in {targetCity}.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { step: '01', title: 'Free Asset Survey', desc: 'Our experts conduct a detailed audit of your belongings to provide a fixed-price, transparent quotation with no hidden charges.', icon: <Box size={20}/> },
              { step: '02', title: 'protective packing', desc: 'Items are wrapped in multiple layers of protection, including heavy-duty sheets and waterproof film to withstand all weather conditions.', icon: <Settings size={20}/> },
              { step: '03', title: 'Safe Loading & Transit', desc: `Securely loaded into specialized moving containers with GPS monitoring for real-time updates as your goods move ${isRoute ? "between cities" : "locally"}.`, icon: <Navigation size={20}/> },
              { step: '04', title: 'Unpacking & Setup', desc: 'On arrival, our team doesn’t just unload; we help you set up your new home or office exactly how you want it.', icon: <Heart size={20}/> }
            ].map((item, idx) => (
              <div key={idx} className="bg-section/30 p-8 rounded-3xl border border-border group hover:border-primary/50 transition-all duration-300">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-lg shadow-primary/5">
                    {item.icon}
                  </div>
                  <span className="text-4xl font-black text-white/5 group-hover:text-primary/10 transition-colors uppercase italic">{item.step}</span>
                </div>
                <h3 className="text-xl font-extrabold mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {showHomePrices && cityKey === 'nagpur' && (
        <div className="space-y-10">
           <div className="text-center md:text-left">
             <h2 className="text-3xl md:text-5xl font-black mb-2 text-white">Estimated Moving Charges in {targetCity}</h2>
             <p className="text-muted-foreground text-lg font-medium italic">Transparent pricing based on current Nagpur market rates.</p>
           </div>
           <PricingGrid city={targetCity} />
        </div>
        )}

        {/* 6. FAQ Section - Enhanced with city references */}
        <div className="space-y-10">
           <div className="flex items-center gap-4">
             <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary"><HelpCircle /></div>
             <h2 className="text-3xl font-black tracking-tight text-foreground">Questions People Ask About {serviceName} in {targetCity}</h2>
           </div>
           <div className="space-y-6">
             {(isRoute ? [
                { question: `What are the average charges for ${serviceName.toLowerCase()} from ${originCity} to ${targetCity}?`, answer: `Ask for an itemised quote for ${originCity} to ${targetCity}. Vehicle size, loading access, packing and shared or dedicated transport affect the price.` },
                { question: `How many days does it take to move from ${originCity} to ${targetCity}?`, answer: `Confirm the pickup and delivery windows in writing. Shared loads can require extra stops, so ask when the vehicle will leave ${originCity}.` }
             ] : generateLocalizedFAQs(data.city!, serviceName, targetLocality)).map((faq, i) => (
                <div key={i} className="p-8 rounded-3xl border border-border bg-section/20 hover:bg-section/40 transition-all duration-300">
                  <h4 className="font-bold text-lg mb-3 flex gap-3">
                    {faq.question}
                  </h4>
                  <p className="text-muted-foreground pl-7 text-sm leading-relaxed border-l-2 border-primary/20">{faq.answer}</p>
                </div>
             ))}
           </div>
        </div>

        {/* 7. Competitive Advantage (Long-form content) */}
        <div className="prose prose-lg dark:prose-invert max-w-none">
            <div className="not-prose bg-gradient-to-br from-section to-background p-8 rounded-[2.5rem] border border-white/5 my-12">
               <h3 className="text-xl font-black mb-6 text-center text-primary uppercase tracking-[0.2em]">Our Shifting Checklist</h3>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    'Professional pre-move survey', 'Customized packing strategies', 'Door-to-door transportation', 'Consolidated or dedicated truck options', 'Warehousing solutions for up to 6 months', 'Post-move support and unpacking'
                  ].map(check => (
                    <div key={check} className="flex gap-3 items-center text-sm font-bold opacity-80">
                       <div className="w-5 h-5 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center shrink-0">
                          <CheckCircle2 size={12}/>
                       </div>
                       {check}
                    </div>
                  ))}
               </div>
            </div>
         </div>

         <nav aria-label="Related moving services" className="pt-12 border-t border-border">
           <h2 className="text-xl font-bold">Plan your move in {cityTrait.name}</h2>
           {cityTrait.localities && (
             <p className="mt-3">For pickups in {cityTrait.localities.map(getTitleCase).join(', ')}, include the nearest truck parking point and lift access in your enquiry.</p>
           )}
           <div className="flex flex-wrap gap-5 mt-5 text-primary font-semibold">
             {data.service !== 'packers-and-movers' && <Link href={'/packers-and-movers-' + cityKey}>Moving in {cityTrait.name}</Link>}
             {cityKey === 'nagpur' && <Link href="/house-shifting-wadi-nagpur">House shifting in Wadi</Link>}
             <Link href="/services">Compare moving services</Link>
             <Link href="/faq">Packing and delivery FAQs</Link>
             <Link href="/contact">Request a written quote</Link>
           </div>
         </nav>
      </section>

      <VisualProof />
    </div>
  );
}
