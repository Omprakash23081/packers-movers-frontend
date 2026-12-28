import MobileList from '@/components/MobileList';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  CheckCircle2,
  Truck,
  ShieldCheck,
  Clock,
  MapPin,
  Star,
  Zap,
  Award,
  Phone,
} from 'lucide-react';
import dynamic from 'next/dynamic';
import FAQSchema from '@/components/seo/FAQSchema';
import ServiceSchema from '@/components/seo/ServiceSchema';
import PageHero from '@/components/layout/PageHero';
import NagpurQuoteForm from '@/components/forms/NagpurQuoteForm';

const VisualProof = dynamic(() => import('@/components/home/VisualProof'));

export const metadata: Metadata = {
  alternates: { canonical: '/packers-and-movers-nagpur' },
  title: 'Packers and Movers in Nagpur — Local & Intercity Shifting',
  description:
    'Trusted packers and movers in Nagpur based in Wadi. Check local moving rates, packing quality, vehicle transport, and storage, then request a written quote.',
  openGraph: {
    title: 'Packers and Movers in Nagpur | Sunita Cargo',
    description:
      'Local and intercity shifting from Wadi, Dharampeth, Manish Nagar, MIHAN, and all Nagpur localities.',
    url: '/packers-and-movers-nagpur',
    images: ['/images/nagpur.webp'],
  },
};

const nagpurFaqs = [
  {
    question: 'Are you registered and insured?',
    answer:
      'Yes, we are a GST-registered company based in Wadi, Nagpur. All moves include optional transit insurance to cover 100% of the declared value.',
  },
  {
    question: 'How do you handle moves during Nagpur summers?',
    answer:
      'We use heat-resistant bubble wrap and schedule packing for early mornings to protect your belongings and our crew.',
  },
  {
    question: 'Do you provide warehousing in Nagpur?',
    answer:
      'Yes, we have a secure, CCTV-monitored warehouse in Wadi for short-term and long-term storage.',
  },
  {
    question: 'Will you dismantle my AC and bed?',
    answer:
      'Yes, our team includes skilled carpenters and technicians for basic dismantling and reassembling in your new Nagpur home.',
  },
  {
    question: 'Can I track my truck during the move?',
    answer:
      'For intercity moves (e.g., Nagpur to Pune), we provide live tracking updates of your enclosed container.',
  },
];

export default function NagpurPage() {
  return (
    <div className="w-full">
      <FAQSchema faqs={nagpurFaqs} />
      <ServiceSchema
        name="Packers and Movers in Nagpur"
        description="Local house shifting, office relocation, car and bike transport, and intercity moving services from Wadi, Nagpur."
        url="/packers-and-movers-nagpur"
        areaServed="Nagpur, Maharashtra, India"
      />

      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Nagpur' }]}
        badge={
          <>
            <Award size={14} /> Nagpur&apos;s Trusted Local Movers
          </>
        }
        title={
          <>
            Trusted Packers and Movers in <span className="text-primary">Nagpur</span>
          </>
        }
        description="Moving your home or office across Dharampeth, Manish Nagar, Wadi, Civil Lines, or out of state? Our in-house Nagpur crew delivers safe, written-price shifting."
        actions={
          <>
            <a
              href="tel:+917387661300"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 max-sm:px-4 max-sm:text-center"
            >
              <Phone size={16} /> Call +91 7387661300
            </a>
            <a
              href="https://wa.me/917387661300?text=Hi%2C%20I%20am%20looking%20for%20a%20packers%20and%20movers%20quotation%20in%20Nagpur."
              className="inline-flex h-12 items-center justify-center rounded-xl border border-[#237762] bg-[#09302d] px-7 text-sm font-bold text-[#6ee7b7] transition-colors hover:bg-[#11463e] max-sm:px-4 max-sm:text-center"
            >
              WhatsApp Quote
            </a>
          </>
        }
      />

      {/* Quick Nagpur Links Strip */}
      <div className="border-b border-white/10 bg-section/50">
        <nav
          aria-label="Nagpur services"
          className="mx-auto flex max-w-[1344px] flex-wrap items-center gap-x-6 gap-y-2 px-5 py-4 text-sm font-semibold text-primary lg:px-10"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Quick links:</span>
          <Link href="/house-shifting-wadi-nagpur" className="hover:underline">House shifting in Wadi</Link>
          <Link href="/car-transport-nagpur" className="hover:underline">Car transport in Nagpur</Link>
          <Link href="/bike-transport-nagpur" className="hover:underline">Bike transport in Nagpur</Link>
          <Link href="/services/office-relocation" className="hover:underline">Office relocation</Link>
        </nav>
      </div>

      {/* Why Us + Quote Form */}
      <section className="mx-auto max-w-[1344px] px-5 py-7 sm:py-10 lg:py-14 lg:px-10">
        <div className="grid items-start gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12 grid-cols-1">
          <div className="space-y-5 sm:space-y-8 lg:col-span-7">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-4xl">
                Why Nagpur Residents Choose Sunita Cargo
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Unlike generic aggregators, Sunita Cargo is a <strong className="text-white">local Nagpur-based moving company</strong>. We don&apos;t outsource your move. Our permanent staff handles packing, loading, and delivery with direct accountability.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 grid-cols-1">
              {[
                { title: 'Local Expertise', desc: 'We know the narrow lanes of Wadi and traffic rules across Sitabuldi and Dharampeth.' },
                { title: 'Climate-Smart Packing', desc: 'Early-morning pickup slots and moisture-resistant wraps protect heat-sensitive goods.' },
                { title: 'Vehicle Access Planning', desc: 'We check gate and lane dimensions before dispatching the right-sized closed truck.' },
                { title: 'No Hidden Fees', desc: 'Packing, transport, unloading, and optional insurance are detailed in writing.' },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-white/10 bg-section p-4 sm:p-5">
                  <CheckCircle2 size={22} className="mb-3 text-primary" />
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="self-start rounded-2xl sm:rounded-3xl border border-white/10 bg-section p-4 shadow-2xl sm:p-8 lg:sticky lg:top-28 lg:col-span-5">
            <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
              <ShieldCheck size={14} /> Written Estimate
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">Get a Local Quote</h2>
            <p className="mb-4 sm:mb-6 mt-1 text-sm text-slate-400">
              Fast callback from our Wadi, Nagpur office.
            </p>
            <NagpurQuoteForm originCity="Nagpur" serviceType="Nagpur Hub Quote" />
          </aside>
        </div>
      </section>

      {/* Services Grid */}
      <section className="border-y border-white/10 bg-section/40">
        <div className="mx-auto max-w-[1344px] px-5 py-7 sm:py-10 lg:py-14 lg:px-10">
          <div className="mb-5 sm:mb-6 max-w-2xl">
            <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-3xl">
              Shifting Services in Nagpur
            </h2>
            <p className="mt-2 text-sm text-slate-400 sm:text-base">
              Tailored logistics solutions built for Nagpur homes, apartments, and businesses.
            </p>
          </div>

          <MobileList label="services" className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3 grid-cols-1">
            {[
              { icon: MapPin, title: 'Local House Shifting', desc: 'Moving from Civil Lines to Narendra Nagar? Complete end-to-end local relocation.', href: '/services/local-shifting' },
              { icon: Truck, title: 'Intercity Shifting', desc: 'Scheduled pickup and delivery dates for Pune, Mumbai, Bangalore, and Hyderabad.', href: '/services/house-shifting' },
              { icon: ShieldCheck, title: 'Vehicle Transport', desc: 'Enclosed car carriers and scratch-proof bike wrapping with inspection sheets.', href: '/services/car-transport' },
              { icon: Zap, title: 'Office Relocation', desc: 'Minimal downtime weekend shifting for offices in MIHAN and Hingna.', href: '/services/office-relocation' },
              { icon: Clock, title: 'Storage & Warehouse', desc: 'Safe, CCTV-monitored storage in Wadi for short- and long-term needs.', href: '/services/warehouse-storage' },
              { icon: Star, title: 'Packing Expertise', desc: 'Multi-layer bubble wrap, corrugated sheets, and custom crating.', href: '/services/packing-unpacking' },
            ].map(({ icon: Icon, title, desc, href }) => (
              <Link
                key={title}
                href={href}
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-background p-4 sm:p-6 transition-colors hover:border-primary/50"
              >
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <Icon size={22} />
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{desc}</p>
              </Link>
            ))}
          </MobileList>
        </div>
      </section>

      {/* Pricing Breakdown */}
      <section className="mx-auto max-w-[1344px] px-5 py-7 sm:py-10 lg:py-14 lg:px-10">
        <div className="mb-5 sm:mb-6 text-center">
          <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-3xl">
            Estimated Moving Charges in Nagpur (2026)
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            Indicative rates—request a free survey for your exact written quote.
          </p>
        </div>

        <div className="grid gap-4 sm:gap-5 md:grid-cols-3 grid-cols-1">
          {[
            { size: '1 BHK Move', local: '₹4,500 – ₹9,000', intercity: '₹14,000 – ₹22,000' },
            { size: '2 BHK Move', local: '₹7,500 – ₹15,000', intercity: '₹20,000 – ₹35,000' },
            { size: '3 BHK+ Move', local: '₹12,000 – ₹22,000', intercity: '₹30,000 – ₹55,000+' },
          ].map((item) => (
            <div
              key={item.size}
              className="rounded-2xl border border-white/10 bg-section p-4 sm:p-8 text-center transition-colors hover:border-primary/50"
            >
              <span className="inline-block rounded-full border border-primary/30 bg-primary/15 px-4 py-1 text-xs font-bold uppercase tracking-wider text-blue-300">
                {item.size}
              </span>
              <div className="mt-6 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Local Shifting</p>
                <p className="text-xl sm:text-2xl font-extrabold text-white">{item.local}</p>
              </div>
              <div className="my-5 h-px w-2/3 mx-auto bg-white/10" />
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Intercity (Nagpur &rarr; Outside)</p>
                <p className="text-xl sm:text-2xl font-extrabold text-primary">{item.intercity}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-[1344px] px-5 pb-7 sm:pb-10 lg:pb-14 lg:px-10">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-5 sm:mb-8 text-center text-xl font-extrabold tracking-tight text-white sm:text-3xl">
            Nagpur Shifting FAQs
          </h2>
          <div className="space-y-4">
            {nagpurFaqs.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className="group rounded-2xl border border-white/10 bg-section p-4 open:border-primary/40 sm:p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-white sm:text-lg">
                  <span>{faq.question}</span>
                  <span className="text-xl font-normal text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 border-t border-white/10 pt-3 text-sm leading-relaxed text-slate-300">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1344px] px-5 pb-6 sm:pb-10 lg:pb-14 lg:px-10">
        <div className="rounded-2xl sm:rounded-3xl border border-white/10 bg-gradient-to-br from-section to-background p-4 text-center sm:p-14">
          <h2 className="text-xl font-extrabold text-white sm:text-4xl">
            Ready for a stress-free move in Nagpur?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Share your moving date, pickup location, and inventory for a clear Nagpur estimate.
          </p>
          <div className="mt-5 sm:mt-7 flex flex-col justify-center gap-3.5 sm:flex-row">
            <a
              href="tel:+917387661300"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-8 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 max-sm:px-4 max-sm:text-center"
            >
              Book Your Move Now
            </a>
            <a
              href="https://wa.me/917387661300?text=Hi%2C%20I%20am%20looking%20for%20a%20packers%20and%20movers%20quotation%20in%20Nagpur."
              className="inline-flex h-12 items-center justify-center rounded-xl border border-[#237762] bg-[#09302d] px-8 text-sm font-bold text-[#6ee7b7] hover:bg-[#11463e] max-sm:px-4 max-sm:text-center"
            >
              WhatsApp Quote
            </a>
          </div>
        </div>
      </section>

      <VisualProof />
    </div>
  );
}
