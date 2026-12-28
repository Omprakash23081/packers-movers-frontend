import MobileList from '@/components/MobileList';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  Truck,
  ShieldCheck,
  CheckCircle2,
  Phone,
  Info,
  Award,
  Users,
  Settings,
  Zap,
  Heart,
  Box,
  Navigation,
  IndianRupee,
} from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { generateIntro, generateLocalPricing, generateLocalizedFAQs, generateLocalInsights } from '@/lib/content-engine';
import { getCityTrait } from '@/lib/city-data';
import { cities, services, featuredLocations } from '@/lib/locations';
import FAQSchema from '@/components/seo/FAQSchema';
import ServiceSchema from '@/components/seo/ServiceSchema';
import PageHero from '@/components/layout/PageHero';
import RouteMatrix from '@/components/seo/RouteMatrix';
import PricingGrid from '@/components/home/PricingGrid';
import SlugQuoteForm from '@/components/forms/SlugQuoteForm';

const CostCalculator = dynamic(() => import('@/components/home/CostCalculator'));
const VisualProof = dynamic(() => import('@/components/home/VisualProof'));

const getTitleCase = (str: string) => {
  if (!str) return '';
  return str
    .split('-')
    .map((word) => (word.charAt(0) || '').toUpperCase() + word.slice(1))
    .join(' ');
};

export const dynamicParams = true;

export function generateStaticParams() {
  return featuredLocations
    .filter((slug) => slug !== 'packers-and-movers-nagpur')
    .map((slug) => ({ slug }));
}

type Props = {
  params: { slug: string };
};

type SlugData =
  | { type: 'route'; from: string; to: string; service: string }
  | { type: 'service-city'; service: string; city: string }
  | { type: 'locality'; service: string; locality: string; city: string };

function parseSlug(slug: string): SlugData | null {
  if (!slug) return null;
  const routeMatch = slug.match(
    /^([a-z-]+)-to-([a-z-]+)-(packers-movers|car-transport|home-shifting|office-relocation|bike-transport|warehouse-storage|car-bike-transport)$/
  );
  if (routeMatch) {
    const [, from, to] = routeMatch;
    if (from === to || !cities.includes(from) || !cities.includes(to)) return null;
    return {
      type: 'route',
      from: routeMatch[1],
      to: routeMatch[2],
      service: routeMatch[3],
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
  const place =
    data.type === 'route'
      ? 'from ' + getCityTrait(data.from).name + ' to ' + getCityTrait(data.to).name
      : 'in ' + (data.type === 'locality' ? getTitleCase(data.locality) + ', ' : '') + getCityTrait(data.city).name;
  const title = service + ' ' + place;
  const description =
    data.type === 'service-city'
      ? generateIntro(data.city, data.service)
      : 'Plan ' +
        service.toLowerCase() +
        ' ' +
        place +
        '. Check packing options, pickup access, and delivery timing, then request an estimate from Sunita Cargo.';

  return {
    title,
    description,
    alternates: { canonical: '/' + slug },
    openGraph: {
      title: `${title} | Sunita Cargo`,
      description,
      url: '/' + slug,
      images: ['/images/nagpur.webp'],
    },
  };
}

export default function DynamicSEOPage({ params }: Props) {
  const slug = params?.slug || '';
  const data = parseSlug(slug);
  if (!data) notFound();

  const isRoute = data.type === 'route';
  const isLocality = data.type === 'locality';
  const serviceName = getTitleCase(data.service);
  const targetCity = data.type === 'route' ? getCityTrait(data.to).name : getCityTrait(data.city).name;
  const targetLocality = data.type === 'locality' ? getTitleCase(data.locality) : null;
  const originCity = data.type === 'route' ? getCityTrait(data.from).name : targetCity;

  const cityKey = data.type === 'service-city' || data.type === 'locality' ? data.city : data.from;
  const cityTrait = getCityTrait(cityKey);
  const showHomePrices = !isRoute && ['house-shifting', 'packers-and-movers'].includes(data.service);
  const nagpurCar = slug === 'car-transport-nagpur';
  const mainTitle =
    data.type === 'route'
      ? `${serviceName} from ${originCity} to ${targetCity}`
      : data.type === 'locality'
        ? `${serviceName} in ${targetLocality}, ${targetCity}`
        : `${serviceName} in ${targetCity}`;

  const faqs = isRoute
    ? [
        {
          question: `What are the average charges for ${serviceName.toLowerCase()} from ${originCity} to ${targetCity}?`,
          answer: `Ask for an itemized quote for ${originCity} to ${targetCity}. Vehicle size, loading access, packing, and shared or dedicated transport affect the price.`,
        },
        {
          question: `How many days does it take to move from ${originCity} to ${targetCity}?`,
          answer: `Confirm the pickup and delivery windows in writing. Shared loads can require extra stops, so ask when the vehicle will leave ${originCity}.`,
        },
      ]
    : generateLocalizedFAQs(data.city, serviceName, targetLocality);

  return (
    <div className="w-full">
      <FAQSchema faqs={faqs} />
      <ServiceSchema
        name={mainTitle}
        description={
          isRoute
            ? `Reliable ${serviceName.toLowerCase()} from ${originCity} to ${targetCity} with Sunita Cargo Packers Movers.`
            : generateIntro(cityKey, data.service)
        }
        url={`/${slug}`}
        areaServed={isRoute ? `${originCity} to ${targetCity}, India` : `${targetCity}, India`}
      />

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: mainTitle },
        ]}
        badge={
          <>
            <Truck size={14} /> Licensed {serviceName} Experts
          </>
        }
        title={mainTitle}
        description={
          isRoute
            ? `Planning a move from ${originCity} to ${targetCity}? Share your inventory, dates, and delivery access to compare transport options.`
            : isLocality
              ? `For ${serviceName.toLowerCase()} in ${targetLocality}, ${targetCity}, share the pickup lane, parking access, and preferred moving date.`
              : generateIntro(data.city, data.service)
        }
        actions={
          <>
            <a
              href="#calculator"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-7 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 max-sm:px-4 max-sm:text-center"
            >
              Calculate Shifting Cost
            </a>
            <a
              href="tel:+917387661300"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-bold text-white hover:border-primary/50 hover:bg-white/10 max-sm:px-4 max-sm:text-center"
            >
              <Phone size={16} className="text-primary" /> +91 7387661300
            </a>
          </>
        }
      />

      {/* Trust Strip */}
      <div className="border-b border-white/10 bg-section/50 py-5">
        <div className="mx-auto flex max-w-[1344px] flex-wrap justify-center gap-4 sm:gap-6 px-5 md:gap-12 lg:px-10">
          {['Packing', 'Loading', 'Transport', 'Unloading', 'Storage'].map((badge) => (
            <div key={badge} className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
              <ShieldCheck size={15} className="text-primary" /> {badge}
            </div>
          ))}
        </div>
      </div>

      <CostCalculator key={slug} from={originCity} to={isRoute ? targetCity : undefined} service={data.service} />

      {/* Main Content + Sidebar */}
      <section className="mx-auto max-w-[1344px] px-5 py-7 sm:py-10 lg:py-14 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Main SEO Content */}
          <div className="order-2 space-y-6 sm:space-y-8 lg:order-1 lg:col-span-8">
            {nagpurCar && (
              <section className="rounded-2xl border border-white/10 bg-section p-4 sm:p-8 space-y-4">
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">Arranging car pickup in Nagpur</h2>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  For pickup near Wadi or along Amravati Road, share the exact gate location with our Wadi team. If a carrier cannot turn into your lane, confirm a nearby handover point and who will move the car there.
                </p>
                <h3 className="text-lg font-bold text-white">Before handing over the keys</h3>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  Record the odometer and existing marks on a dated inspection sheet. Agree on pickup and delivery locations, carrier type, loading charges, and insurance terms in writing.
                </p>
                <Link className="inline-block text-sm font-semibold text-primary hover:underline" href="/projects/luxury-car-transport-nagpur-pune">
                  See a Nagpur to Pune car transport project &rarr;
                </Link>
              </section>
            )}

            {showHomePrices && (
              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <IndianRupee size={20} />
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                    Estimated Local Home Moving Costs in {targetCity}
                  </h2>
                </div>
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-section">
                  <table className="w-full text-left text-sm sm:text-base">
                    <thead className="bg-white/5">
                      <tr>
                        <th className="px-3 py-3 sm:px-6 sm:py-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                          Home/Office Size
                        </th>
                        <th className="px-3 py-3 sm:px-6 sm:py-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                          Estimated Price
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {generateLocalPricing(cityKey).table?.map((row, idx) => (
                        <tr key={idx} className="transition-colors hover:bg-white/5">
                          <td className="px-3 py-3 sm:px-6 sm:py-4 font-semibold text-white">{row.size}</td>
                          <td className="px-3 py-3 sm:px-6 sm:py-4 font-bold text-primary">{row.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {showHomePrices && <RouteMatrix city={targetCity} />}

            {/* Preparation & Local Insights */}
            <div className="space-y-4 sm:space-y-6 rounded-2xl border border-white/10 bg-section p-4 sm:p-8">
              <h2 className="border-l-4 border-primary pl-4 text-xl font-extrabold tracking-tight text-white sm:text-3xl">
                Preparing for {mainTitle}
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Send photos of bulky items and both building entrances with your enquiry. Ask for a written breakdown of packing materials, labour, transport, and any additional handling charges.
              </p>
              {cityKey === 'pune' && (
                <Link href="/blog/nagpur-to-pune-relocation-guide" className="inline-block text-sm font-semibold text-primary hover:underline">
                  Read the Nagpur to Pune moving case study &rarr;
                </Link>
              )}

              <div className="rounded-xl border border-primary/20 bg-primary/10 p-4 sm:p-5">
                <div className="mb-2 flex items-center gap-2.5 text-primary">
                  <Navigation size={18} />
                  <h3 className="text-base font-bold text-white">Local Shifting Insights for {targetCity}</h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">
                  {generateLocalInsights(data.type === 'route' ? data.to : data.city)}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 grid-cols-1">
                <div className="flex gap-3.5 rounded-xl border border-white/10 bg-background p-4 sm:p-5">
                  <Award className="shrink-0 text-accent" size={24} />
                  <div>
                    <h4 className="font-bold text-white">Before pickup</h4>
                    <p className="mt-1 text-sm text-slate-400">Photograph fragile items and keep a numbered inventory.</p>
                  </div>
                </div>
                <div className="flex gap-3.5 rounded-xl border border-white/10 bg-background p-4 sm:p-5">
                  <Users className="shrink-0 text-primary" size={24} />
                  <div>
                    <h4 className="font-bold text-white">At delivery</h4>
                    <p className="mt-1 text-sm text-slate-400">Match each item to your inventory before signing off.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Workflow */}
            <div className="space-y-4 sm:space-y-6">
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-3xl">
                  The Sunita Cargo {serviceName} Workflow
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  Professional handling at every step of your move in {targetCity}.
                </p>
              </div>

              <MobileList label="steps" className="grid gap-4 sm:grid-cols-2 grid-cols-1">
                {[
                  {
                    step: '01',
                    title: 'Free Pre-Move Survey',
                    desc: 'Detailed audit of your belongings for a clear, transparent quotation.',
                    icon: Box,
                  },
                  {
                    step: '02',
                    title: 'Protective Packing',
                    desc: 'Multi-layer wrapping with bubble wrap, corrugated sheets, and waterproof film.',
                    icon: Settings,
                  },
                  {
                    step: '03',
                    title: 'Safe Loading & Transit',
                    desc: `Secured inside closed containers for ${isRoute ? 'intercity' : 'local'} movement.`,
                    icon: Navigation,
                  },
                  {
                    step: '04',
                    title: 'Unpacking & Setup',
                    desc: 'Careful unloading, inventory checks, and basic furniture reassembly.',
                    icon: Heart,
                  },
                ].map(({ step, title, desc, icon: Icon }) => (
                  <div key={step} className="rounded-2xl border border-white/10 bg-section p-4 sm:p-6">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                        <Icon size={20} />
                      </span>
                      <span className="text-xs font-extrabold uppercase tracking-widest text-slate-500">Step {step}</span>
                    </div>
                    <h3 className="text-base font-bold text-white">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{desc}</p>
                  </div>
                ))}
              </MobileList>
            </div>

            {showHomePrices && cityKey === 'nagpur' && (
              <div className="space-y-4 sm:space-y-6">
                <div>
                  <h2 className="text-xl font-extrabold text-white sm:text-3xl">
                    Estimated Moving Charges in {targetCity}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-400">
                    Indicative Nagpur market rates for local and intercity relocation.
                  </p>
                </div>
                <PricingGrid city={targetCity} />
              </div>
            )}

            {/* FAQs */}
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-white sm:text-3xl">
                FAQs: {serviceName} in {targetCity}
              </h2>
              {faqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  open={idx === 0}
                  className="group rounded-2xl border border-white/10 bg-section p-5 open:border-primary/40"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-white">
                    <span>{faq.question}</span>
                    <span className="text-xl font-normal text-primary transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 border-t border-white/10 pt-3 text-sm leading-relaxed text-slate-300">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>

            {/* Checklist */}
            <div className="rounded-2xl border border-white/10 bg-section p-4 sm:p-8">
              <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-primary">
                Our Shifting Checklist
              </h3>
              <MobileList label="items" className="grid gap-3 sm:grid-cols-2 grid-cols-1">
                {[
                  'Pre-move inventory survey',
                  'Item-specific packing materials',
                  'Door-to-door transportation',
                  'Shared or dedicated truck options',
                  'Short- & long-term warehouse storage',
                  'Post-move unloading & setup support',
                ].map((check) => (
                  <div key={check} className="flex items-center gap-2.5 text-sm font-medium text-slate-200">
                    <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
                    <span>{check}</span>
                  </div>
                ))}
              </MobileList>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <aside
            id="quote"
            className="order-1 space-y-4 sm:space-y-5 self-start lg:sticky lg:top-28 lg:order-2 lg:col-span-4"
          >
            <div className="overflow-hidden rounded-2xl border border-primary/25 bg-section shadow-2xl">
              <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 to-primary" />
              <div className="p-4 sm:p-7">
                <div className="mb-3 flex items-center gap-2 text-primary">
                  <Zap size={16} fill="currentColor" />
                  <span className="text-xs font-bold uppercase tracking-wider">Priority Callback</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">Request a Moving Quote</h2>
                <p className="mb-4 sm:mb-6 mt-1.5 text-sm text-slate-400">
                  Share your moving details for a written estimate.
                </p>
                <SlugQuoteForm originCity={originCity} />
              </div>
            </div>

            <a
              href="tel:+917387661300"
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-section p-4 sm:p-5 transition-colors hover:border-primary/50"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <Phone size={20} />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Speak to Expert</p>
                <p className="text-lg font-extrabold text-white">+91 7387661300</p>
              </div>
            </a>

            <div className="rounded-2xl border border-white/10 bg-section/60 p-4 sm:p-6">
              <div className="mb-4 flex items-center gap-2">
                <Info className="text-primary" size={18} />
                <h3 className="text-base font-bold text-white">Quick Guide</h3>
              </div>
              <ul className="space-y-3 text-sm">
                <li className="flex flex-wrap justify-between gap-2 border-b border-white/10 pb-2.5">
                  <span className="text-slate-400">Service Area</span>
                  <span className="font-bold text-white">{targetCity}</span>
                </li>
                <li className="flex flex-wrap justify-between gap-2 border-b border-white/10 pb-2.5">
                  <span className="text-slate-400">Transit Type</span>
                  <span className="font-bold text-white">Closed Container</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-slate-400">Insurance</span>
                  <span className="font-bold text-white">Available</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        {/* Related Links */}
        <nav aria-label="Related moving services" className="mt-7 sm:mt-14 border-t border-white/10 pt-5 sm:pt-10">
          <h2 className="text-xl font-bold text-white">Plan your move in {cityTrait.name}</h2>
          {cityTrait.localities && (
            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-400">
              For pickups in {cityTrait.localities.map(getTitleCase).join(', ')}, include the nearest truck parking point and lift access in your enquiry.
            </p>
          )}
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-primary">
            {data.service !== 'packers-and-movers' && (
              <Link className="hover:underline" href={'/packers-and-movers-' + cityKey}>
                Moving in {cityTrait.name}
              </Link>
            )}
            {cityKey === 'nagpur' && (
              <Link className="hover:underline" href="/house-shifting-wadi-nagpur">
                House shifting in Wadi
              </Link>
            )}
            <Link className="hover:underline" href="/services">
              Compare moving services
            </Link>
            <Link className="hover:underline" href="/faq">
              Packing and delivery FAQs
            </Link>
            <Link className="hover:underline" href="/contact">
              Request a written quote
            </Link>
          </div>
        </nav>
      </section>

      <VisualProof />
    </div>
  );
}
