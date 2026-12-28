import MobileList from '@/components/MobileList';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowUpRight,
  Bike,
  Building2,
  Car,
  ClipboardCheck,
  Home,
  MapPin,
  PackageOpen,
  Phone,
  ShieldCheck,
  Truck,
  Warehouse,
} from 'lucide-react';
import PageHero from '@/components/layout/PageHero';
import ServiceSchema from '@/components/seo/ServiceSchema';

export const metadata: Metadata = {
  title: 'Moving Services in Nagpur',
  description:
    'Explore house shifting, office relocation, car transport, bike transport, local shifting, packing, loading, and warehouse storage in Nagpur by Sunita Cargo Packers Movers.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Moving Services in Nagpur | Sunita Cargo',
    description:
      'Compare household moving, office relocation, vehicle transport, and storage solutions from our Wadi, Nagpur team.',
    url: '/services',
    images: ['/images/nagpur.webp'],
  },
};

const servicesList = [
  {
    icon: Home,
    title: 'House Shifting',
    slug: 'house-shifting',
    detail: 'Furniture, appliances, and fragile household items packed room by room and delivered safely.',
  },
  {
    icon: Building2,
    title: 'Office Relocation',
    slug: 'office-relocation',
    detail: 'Plan workstation, server, file, and equipment moves around your office hours.',
  },
  {
    icon: Car,
    title: 'Car Transport',
    slug: 'car-transport',
    detail: 'Enclosed carrier options, inspection sheets, pickup coordination, and scheduled delivery.',
  },
  {
    icon: Bike,
    title: 'Bike Transport',
    slug: 'bike-transport',
    detail: 'Multi-layer protective wrapping and secure tie-downs for scooters and motorcycles.',
  },
  {
    icon: MapPin,
    title: 'Local Shifting',
    slug: 'local-shifting',
    detail: 'Same-day local pickup, parking, and lift coordination across all Nagpur localities.',
  },
  {
    icon: Warehouse,
    title: 'Warehouse Storage',
    slug: 'warehouse-storage',
    detail: 'Short-term and long-term CCTV-monitored storage between moving dates.',
  },
  {
    icon: PackageOpen,
    title: 'Packing & Unpacking',
    slug: 'packing-unpacking',
    detail: 'Quality bubble wrap, corrugated sheets, wooden crates, and room-wise labeling.',
  },
  {
    icon: Truck,
    title: 'Loading & Unloading',
    slug: 'loading-unloading',
    detail: 'Trained lifting crew with straps and dollies at both pickup and delivery ends.',
  },
];

const steps = [
  { num: '01', title: 'Free Survey', desc: 'Share your inventory, dates, and floor access for a clear estimate.' },
  { num: '02', title: 'Safe Packing', desc: 'Room-by-room wrapping using sturdy cartons and cushioned layers.' },
  { num: '03', title: 'Secure Transit', desc: 'Enclosed vehicles and scheduled dispatch for local or intercity routes.' },
  { num: '04', title: 'Delivery & Setup', desc: 'Careful unloading, inventory verification, and basic furniture assembly.' },
];

export default function ServicesPage() {
  return (
    <div className="w-full">
      <ServiceSchema
        name="Packing and Moving Services in Nagpur"
        description="Complete relocation solutions in Nagpur including house shifting, office relocation, car transport, bike transport, packing, loading, and warehouse storage."
        url="/services"
      />

      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
        badge={
          <>
            <ShieldCheck size={14} /> Premium Relocation Solutions
          </>
        }
        title={
          <>
            Our Shifting <span className="text-primary">Services</span>
          </>
        }
        description="From single-room local moves in Nagpur to full intercity household, office, and vehicle relocations across India—every service is backed by written estimates and trained staff."
        actions={
          <>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-7 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-700 max-sm:px-4 max-sm:text-center"
            >
              Get Free Quote
            </Link>
            <a
              href="tel:+917387661300"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-bold text-white transition-colors hover:border-primary/50 hover:bg-white/10 max-sm:px-4 max-sm:text-center"
            >
              <Phone size={16} className="text-primary" /> +91 73876 61300
            </a>
          </>
        }
      />

      {/* Services Grid — aligned directly to Navbar max-w-[1344px] */}
      <section className="mx-auto max-w-[1344px] px-5 py-7 sm:py-10 lg:py-14 lg:px-10">
        <div className="mb-5 sm:mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-3xl">
              Moving services in Nagpur
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Select a service below to view process details, packing standards, FAQs, and request a tailored quote.
            </p>
          </div>
          <Link
            href="/packers-and-movers-nagpur"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline shrink-0"
          >
            View Nagpur Hub <ArrowUpRight size={16} />
          </Link>
        </div>

        <MobileList label="services" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 grid-cols-1">
          {servicesList.map(({ icon: Icon, title, slug, detail }) => (
            <Link
              key={slug}
              href={`/services/${slug}`}
              className="group flex h-full flex-col rounded-2xl border border-white/10 bg-section p-4 sm:p-6 text-white transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-blue-400 transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon size={24} />
                </span>
                <ArrowUpRight size={20} className="text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-white group-hover:text-primary transition-colors">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-300 flex-1">{detail}</p>
            </Link>
          ))}
        </MobileList>
      </section>

      {/* Process Strip */}
      <section className="border-y border-white/10 bg-section/40">
        <div className="mx-auto max-w-[1344px] px-5 py-7 sm:py-10 lg:py-14 lg:px-10">
          <div className="mb-5 sm:mb-6 max-w-2xl">
            <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-3xl">
              How our moving process works
            </h2>
            <p className="mt-2 text-sm text-slate-400 sm:text-base">
              A clear, predictable workflow from your first call to final unpacking.
            </p>
          </div>
          <MobileList label="steps" className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4 grid-cols-1">
            {steps.map((step) => (
              <div
                key={step.num}
                className="flex h-full flex-col rounded-2xl border border-white/10 bg-background p-4 sm:p-6"
              >
                <span className="mb-4 text-xs font-extrabold uppercase tracking-[0.18em] text-primary">
                  Step {step.num}
                </span>
                <h3 className="mb-2 text-lg font-bold text-white">{step.title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{step.desc}</p>
              </div>
            ))}
          </MobileList>
        </div>
      </section>

      {/* Local Hubs + CTA */}
      <section className="mx-auto max-w-[1344px] px-5 pt-7 sm:py-10 lg:py-14 lg:px-10">
        <div className="mb-5 sm:mb-6 grid gap-4 md:grid-cols-3 grid-cols-1">
          {[
            {
              title: 'Packers & Movers Nagpur',
              href: '/packers-and-movers-nagpur',
              desc: 'Local rates, city coverage, and intercity options from Nagpur.',
            },
            {
              title: 'House Shifting in Wadi',
              href: '/house-shifting-wadi-nagpur',
              desc: 'Direct coordination from our Amravati Road, Dawalameti office.',
            },
            {
              title: 'Car Transport in Nagpur',
              href: '/car-transport-nagpur',
              desc: 'Carrier details, pickup checklist, and Nagpur-to-Pune route guide.',
            },
          ].map((hub) => (
            <Link
              key={hub.href}
              href={hub.href}
              className="group flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-section/60 p-4 sm:p-6 transition-colors hover:border-primary/50"
            >
              <div>
                <h3 className="font-bold text-white group-hover:text-primary transition-colors">
                  {hub.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{hub.desc}</p>
              </div>
              <ClipboardCheck size={20} className="shrink-0 text-primary mt-0.5" />
            </Link>
          ))}
        </div>

        <div className="rounded-2xl sm:rounded-3xl border border-white/10 bg-gradient-to-br from-section to-background p-4 text-center sm:p-12">
          <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-3xl">
            Need a customized moving plan?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Whether you have specialized shifting needs or want to combine household and vehicle transport, our Wadi team will prepare a written estimate.
          </p>
          <div className="mt-5 sm:mt-7 flex flex-col justify-center gap-3.5 sm:flex-row">
            <Link
              href="/contact"
              id="services-cta-quote"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-8 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-700 max-sm:px-4 max-sm:text-center"
            >
              Get Free Quote
            </Link>
            <a
              href="tel:+917387661300"
              id="services-cta-call"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-8 text-sm font-bold text-white transition-colors hover:border-primary/50 hover:bg-white/10 max-sm:px-4 max-sm:text-center"
            >
              <Phone size={16} className="text-primary" /> Call: +91 7387661300
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
