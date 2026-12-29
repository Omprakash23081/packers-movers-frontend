import Link from 'next/link';
import { MapPin, Phone, Mail, ChevronRight, Facebook, Instagram } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background pb-[calc(5.75rem+env(safe-area-inset-bottom))] pt-6 text-white sm:pt-10 lg:pt-14 md:pb-8">
      <div className="mx-auto max-w-[1344px] px-5 lg:px-10">

        {/* Pre-footer CTA */}
        <div className="mb-6 border-b border-white/10 pb-6 sm:mb-8 sm:pb-8 lg:mb-10 lg:pb-10">
          <div className="relative flex flex-col items-center justify-between gap-4 overflow-hidden rounded-2xl sm:gap-8 sm:rounded-3xl border border-white/10 bg-section/80 px-3 py-5 sm:p-8 md:flex-row md:p-12">
            <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-60 w-60 rounded-full bg-primary/25 blur-[90px]" />
            <div className="relative z-10 text-center md:text-left">
              <h2 className="mb-1.5 text-balance text-xl sm:mb-3 font-extrabold tracking-tight text-white sm:text-3xl md:text-4xl">Ready for a stress-free move?</h2>
              <p className="text-balance text-sm leading-5 font-medium text-slate-300 sm:text-base md:text-lg">Call our Wadi office or request a written moving estimate online.</p>
            </div>
            <div className="relative z-10 flex w-full items-center gap-2 sm:gap-4 sm:flex-row sm:justify-center md:w-auto md:justify-end">
              <Link href="/contact" className="inline-flex w-full items-center justify-center rounded-xl bg-blue-600 min-h-11 px-1 py-2 text-[13px] sm:px-7 sm:py-4 sm:text-base font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-700 sm:w-auto whitespace-nowrap">
                <span className="sm:hidden">Get a Quote</span><span className="hidden sm:inline">Get Quick Quote Today</span>
              </Link>
              <a href="tel:+917387661300" className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 min-h-11 px-1 py-2 text-[13px] sm:px-6 sm:py-4 sm:text-base font-bold text-white transition-colors hover:border-primary/50 hover:bg-white/10 sm:w-auto whitespace-nowrap">
                <Phone size={18} className="text-primary" /> <span className="sm:hidden">Call Now</span><span className="hidden sm:inline">+91 7387661300</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-[1.15fr_1fr] gap-x-3 gap-y-6 sm:mb-8 sm:grid-cols-1 sm:gap-10 md:grid-cols-2 lg:grid-cols-5 lg:gap-8">

          {/* Brand & Social Proof */}
          <div className="col-span-full flex flex-col gap-3 text-white/80 sm:col-span-1 sm:gap-5 md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 self-start text-white">
              <Image
                src="/brand-location.png"
                alt="Sunita Cargo Packers & Movers logo"
                width={52}
                height={52}
                className="h-10 w-10 sm:h-12 sm:w-12 shrink-0 object-contain"
              />
              <span className="leading-none">
                <span className="block text-xl font-extrabold tracking-tight sm:text-[28px]">
                  Sunita<span className="text-primary">Cargo</span>
                </span>
                <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                  Packers &amp; Movers
                </span>
              </span>
            </Link>

            <p className="max-w-sm text-[13px] leading-5 text-slate-300 sm:text-sm sm:leading-relaxed sm:text-slate-400">
              Nagpur&apos;s trusted packing and moving team based in Wadi. We handle home shifting, office relocation, vehicle transport, and storage with care and written pricing.
            </p>

            <div className="flex gap-2 sm:gap-3 sm:pt-1">
              <a href="https://www.facebook.com/sunitacargopackersmovers" target="_blank" rel="noopener noreferrer" aria-label="Sunita Cargo on Facebook" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-primary hover:bg-primary hover:text-white"><Facebook size={18} /></a>
              <a href="https://www.instagram.com/sunitacargopackersmovers" target="_blank" rel="noopener noreferrer" aria-label="Sunita Cargo on Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-primary hover:bg-primary hover:text-white"><Instagram size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex min-w-0 flex-col gap-2 sm:gap-5">
            <h3 className="text-base font-bold tracking-tight text-white">Our Services</h3>
            <ul className="flex flex-col gap-0.5 text-[13px] leading-[1.35] font-medium text-slate-300 max-sm:[&_svg]:hidden max-sm:[&_a]:min-h-8 max-sm:[&_a]:py-1 sm:gap-3.5 sm:text-sm sm:text-slate-400">
              <li><Link href="/packers-and-movers-nagpur" className="flex items-center gap-2 font-semibold text-white transition hover:text-primary"><ChevronRight size={14} className="text-primary shrink-0" /> Packers &amp; Movers Nagpur</Link></li>
              <li><Link href="/house-shifting-wadi-nagpur" className="flex items-center gap-2 transition hover:text-primary"><ChevronRight size={14} className="text-primary shrink-0" /> Shifting in Wadi, Nagpur</Link></li>
              <li><Link href="/services/house-shifting" className="flex items-center gap-2 transition hover:text-primary"><ChevronRight size={14} className="text-primary shrink-0" /> House Shifting</Link></li>
              <li><Link href="/services/office-relocation" className="flex items-center gap-2 transition hover:text-primary"><ChevronRight size={14} className="text-primary shrink-0" /> Office Relocation</Link></li>
              <li><Link href="/services/car-transport" className="flex items-center gap-2 transition hover:text-primary"><ChevronRight size={14} className="text-primary shrink-0" /> Car Transport</Link></li>
              <li><Link href="/services/bike-transport" className="flex items-center gap-2 transition hover:text-primary"><ChevronRight size={14} className="text-primary shrink-0" /> Bike Transport</Link></li>
              <li><Link href="/services/warehouse-storage" className="flex items-center gap-2 transition hover:text-primary"><ChevronRight size={14} className="text-primary shrink-0" /> Warehouse Storage</Link></li>
            </ul>
          </div>

          {/* Useful Links */}
          <div className="flex min-w-0 flex-col gap-2 sm:gap-5">
            <h3 className="text-base font-bold tracking-tight text-white">Support</h3>
            <ul className="flex flex-col gap-0.5 text-[13px] leading-[1.35] font-medium text-slate-300 max-sm:[&_svg]:hidden max-sm:[&_a]:min-h-8 max-sm:[&_a]:py-1 sm:gap-3.5 sm:text-sm sm:text-slate-400">
              <li><Link href="/services" className="flex items-center gap-2 transition hover:text-primary"><ChevronRight size={14} className="text-primary shrink-0" /> All Services</Link></li>
              <li><Link href="/about" className="flex items-center gap-2 transition hover:text-primary"><ChevronRight size={14} className="text-primary shrink-0" /> About Us</Link></li>
              <li><Link href="/blog" className="flex items-center gap-2 transition hover:text-primary"><ChevronRight size={14} className="text-primary shrink-0" /> Moving Guides</Link></li>
              <li><Link href="/track" className="flex items-center gap-2 transition hover:text-primary"><ChevronRight size={14} className="text-primary shrink-0" /> Track Shipment</Link></li>
              <li><Link href="/contact" className="flex items-center gap-2 transition hover:text-primary"><ChevronRight size={14} className="text-primary shrink-0" /> Contact Us</Link></li>
              <li><Link href="/feedback" className="flex items-center gap-2 transition hover:text-primary"><ChevronRight size={14} className="text-primary shrink-0" /> Customer Feedback</Link></li>
              <li><Link href="/faq" className="flex items-center gap-2 transition hover:text-primary"><ChevronRight size={14} className="text-primary shrink-0" /> Moving FAQs</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="max-sm:col-span-full flex min-w-0 flex-col gap-2 sm:gap-5">
            <h3 className="text-base font-bold tracking-tight text-white">Contact Info</h3>
            <ul className="flex flex-col gap-2 text-[13px] leading-5 font-medium text-slate-300 sm:gap-4 sm:text-sm sm:text-slate-400">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                  <MapPin className="text-primary" size={16} />
                </span>
                <span className="leading-relaxed">Plot No. 78 B, Sariputra Housing Society, Ganesh Nagar, Dawalameti, Amravati Road, Wadi, Nagpur 440023</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                  <Phone className="text-primary" size={16} />
                </span>
                <a href="tel:+917387661300" className="transition hover:text-white">+91 7387661300</a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                  <Mail className="text-primary" size={16} />
                </span>
                <a href="mailto:info.sunitacargopackersmovers@gmail.com" className="min-w-0 [overflow-wrap:anywhere] transition hover:text-white">info.sunitacargopackersmovers@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-4 text-center text-xs leading-5 font-medium text-slate-400 sm:gap-4 sm:pt-8 sm:text-sm md:text-left md:flex-row">
          <p>&copy; {new Date().getFullYear()} Sunita Cargo Packers Movers. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-slate-300 max-sm:[&_a]:py-1 sm:gap-6 sm:text-slate-400">
            <a href="/admin" rel="nofollow" className="transition hover:text-white">Admin login</a>
            <Link href="/privacy" className="transition hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="transition hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
