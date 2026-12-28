import MobileList from '@/components/MobileList';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Truck, ShieldCheck, Users, Target, CheckCircle2, MapPin, Phone, Mail } from 'lucide-react';
import PageHero from '@/components/layout/PageHero';

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: 'About Us — Our Wadi Office in Nagpur',
  description:
    'Meet the Wadi, Nagpur team at Sunita Cargo Packers Movers. Serving families and businesses since 2008 with house shifting, office relocation, vehicle transport, and storage.',
  openGraph: {
    title: 'About Sunita Cargo Packers Movers | Wadi, Nagpur',
    description:
      'Over 15 years of trusted packing, moving, vehicle transport, and storage services from our Amravati Road, Wadi office in Nagpur.',
    url: '/about',
    images: ['/images/nagpur.webp'],
  },
};

const highlights = [
  {
    icon: Truck,
    title: '100% In-House Fleet',
    desc: 'We operate our own fleet of enclosed, weather-proof containers for complete control over pickup times and transit safety.',
  },
  {
    icon: ShieldCheck,
    title: 'IBA Approved & Insured',
    desc: 'We hold ISO 9001:2015 certification and IBA approval, with optional comprehensive transit insurance for every move.',
  },
  {
    icon: Users,
    title: 'Permanent Verified Staff',
    desc: 'Our packing and loading crews consist of background-verified, trained professionals rather than daily wage labor.',
  },
  {
    icon: Target,
    title: 'Item-Specific Packing',
    desc: 'We use corrugated sheets, bubble wrap, anti-static film for electronics, and custom wooden crates for fragile items.',
  },
];

const credentials = [
  'ISO 9001:2015 Certified',
  'IBA Approved Vendor',
  'GST Registered',
  'Optional Transit Insurance',
];

export default function AboutPage() {
  return (
    <div className="w-full">
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About Us' }]}
        badge={
          <>
            <ShieldCheck size={14} /> Established 2008 &middot; Wadi, Nagpur
          </>
        }
        title={
          <>
            Moving People, <span className="text-primary">Protecting Memories.</span>
          </>
        }
        description="Based on Amravati Road in Wadi, Nagpur, Sunita Cargo Packers Movers helps families and businesses relocate locally and across India with clear pricing and careful handling."
        actions={
          <>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-7 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-700 max-sm:px-4 max-sm:text-center"
            >
              Get Free Quote
            </Link>
            <Link
              href="/services"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-7 text-sm font-bold text-white transition-colors hover:border-primary/50 hover:bg-white/10 max-sm:px-4 max-sm:text-center"
            >
              Explore Services
            </Link>
          </>
        }
      />

      {/* Story + Office Info */}
      <section className="mx-auto max-w-[1344px] px-5 py-7 sm:py-10 lg:py-14 lg:px-10">
        <div className="grid gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12 grid-cols-1">
          <div className="space-y-4 sm:space-y-6 lg:col-span-7">
            <h2 className="border-l-4 border-primary pl-5 text-xl font-extrabold tracking-tight text-white sm:text-3xl">
              Our Journey as Nagpur&apos;s Trusted Relocation Partner
            </h2>
            <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
              What started over 15 years ago with a single transport vehicle in Nagpur has grown into Sunita Cargo Packers Movers—a dedicated relocation team serving Wadi, Dharampeth, Manish Nagar, MIHAN, and intercity routes across India.
            </p>
            <p className="text-base leading-relaxed text-slate-400">
              We recognized early on that moving isn&apos;t just about transporting boxes from Point A to Point B. It is an important transition for families and businesses. Our process focuses on mitigating stress through written estimates, protective multi-layer wrapping, and trained in-house crews who respect your timeline and belongings.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2 sm:grid-cols-3">
              {[
                { value: '2008', label: 'Founded in Nagpur' },
                { value: '24/7', label: 'Helpline Support' },
                { value: 'Pan-India', label: 'Intercity Routes' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-section p-4 sm:p-5">
                  <p className="text-xl sm:text-2xl font-extrabold text-primary">{stat.value}</p>
                  <p className="mt-1 text-xs font-medium text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-2xl border border-white/10 bg-section p-4 sm:p-8 lg:col-span-5 self-start">
            <h3 className="text-xl font-bold text-white">Our Wadi Head Office</h3>
            <p className="mt-2 text-sm text-slate-400">
              Visit or call our team to schedule a pre-move survey in Nagpur.
            </p>
            <ul className="mt-6 space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-primary" />
                <span>
                  Plot No. 78 B, Sariputra Housing Society, Ganesh Nagar, Dawalameti, Amravati Road, Wadi, Nagpur, MH 440023
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-primary" />
                <a href="tel:+917387661300" className="font-semibold text-white hover:text-primary transition-colors">
                  +91 7387661300
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-primary" />
                <a
                  href="mailto:info.sunitacargopackersmovers@gmail.com"
                  className="break-all text-slate-300 hover:text-primary transition-colors"
                >
                  info.sunitacargopackersmovers@gmail.com
                </a>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
              <Link href="/house-shifting-wadi-nagpur" className="text-xs font-semibold text-primary hover:underline">
                Shifting in Wadi &rarr;
              </Link>
              <Link href="/packers-and-movers-nagpur" className="text-xs font-semibold text-primary hover:underline">
                Nagpur Services &rarr;
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Why We Stand Out */}
      <section className="border-y border-white/10 bg-section/40">
        <div className="mx-auto max-w-[1344px] px-5 py-7 sm:py-10 lg:py-14 lg:px-10">
          <div className="mb-5 sm:mb-6 max-w-2xl">
            <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-3xl">
              Why We Stand Out
            </h2>
            <p className="mt-2 text-sm text-slate-400 sm:text-base">
              The operational pillars that guide every move we handle.
            </p>
          </div>

          <MobileList label="highlights" className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4 grid-cols-1">
            {highlights.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex h-full flex-col rounded-2xl border border-white/10 bg-background p-4 sm:p-6 transition-colors hover:border-primary/50"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                  <Icon size={24} />
                </div>
                <h3 className="mb-2 text-lg font-bold text-white">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{desc}</p>
              </div>
            ))}
          </MobileList>
        </div>
      </section>

      {/* Credentials + CTA */}
      <section className="mx-auto max-w-[1344px] px-5 pt-7 sm:py-10 lg:py-14 lg:px-10">
        <div className="rounded-2xl sm:rounded-3xl border border-white/10 bg-section p-4 sm:p-10">
          <h2 className="text-center text-xl font-extrabold text-white sm:text-3xl">
            Our Credentials
          </h2>
          <MobileList label="credentials" className="mt-5 sm:mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 grid-cols-1">
            {credentials.map((cert) => (
              <div
                key={cert}
                className="flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-background px-5 py-4"
              >
                <CheckCircle2 className="shrink-0 text-emerald-400" size={20} />
                <span className="text-sm font-bold text-white">{cert}</span>
              </div>
            ))}
          </MobileList>
        </div>

        <div className="mt-6 sm:mt-12 rounded-2xl sm:rounded-3xl border border-white/10 bg-gradient-to-br from-section to-background p-4 text-center sm:p-12">
          <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-3xl">
            Experience a stress-free move today
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Speak with our Wadi team about your pickup date, inventory, and destination.
          </p>
          <div className="mt-5 sm:mt-7 flex flex-col justify-center gap-3.5 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-8 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-700 max-sm:px-4 max-sm:text-center"
            >
              Get Your Free Quote
            </Link>
            <a
              href="tel:+917387661300"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-8 text-sm font-bold text-white transition-colors hover:border-primary/50 hover:bg-white/10 max-sm:px-4 max-sm:text-center"
            >
              <Phone size={16} className="text-primary" /> Call +91 7387661300
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
