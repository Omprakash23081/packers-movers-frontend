import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import HeroForm from './HeroForm';

export default function HeroContent() {
  return (
    <section
      className="relative w-full overflow-hidden border-b border-white/10 bg-background text-foreground"
      style={{
        backgroundImage: 'radial-gradient(ellipse 60% 75% at 72% 48%, rgba(22, 55, 104, 0.9), transparent 64%)',
      }}
    >
      {/* Background truck & logo illustration — clearly visible behind the right-side translucent form */}
      <picture
        className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[64%] max-w-[980px] overflow-hidden"
        style={{
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, #000 22%, #000 94%, transparent 100%)',
          maskImage: 'linear-gradient(to right, transparent 0%, #000 22%, #000 94%, transparent 100%)',
        }}
      >
        <source media="(max-width: 680px)" srcSet="/images/nagpur-small.webp" />
        <img
          src="/images/nagpur.webp"
          width="1500"
          height="935"
          fetchPriority="high"
          alt=""
          className="h-full w-full object-cover object-[center_58%] opacity-90"
        />
      </picture>

      {/* Main Responsive 2-Column Hero Grid */}
      <div className="relative z-10 mx-auto max-w-[1344px] px-5 py-7 sm:py-10 lg:px-10 lg:py-[clamp(4.5rem,6vw,6rem)]">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Hero Copy */}
          <div className="lg:col-span-6 xl:col-span-7">
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-200 sm:text-xs">
              <MapPin size={16} strokeWidth={2.5} className="shrink-0 text-blue-400" />
              <span>Wadi, Nagpur &nbsp;/&nbsp; Maharashtra</span>
            </p>
            <h1 className="mt-4 text-[clamp(32px,8vw,58px)] font-extrabold leading-[1.06] tracking-[-0.045em] text-white lg:text-[54px] xl:text-[62px]">
              Packers and Movers <br className="hidden sm:inline" />
              in <span className="text-primary">Nagpur</span>
            </h1>
            <p className="mt-4 max-w-[490px] text-sm leading-relaxed text-slate-300 sm:text-base md:text-lg">
              Moving across town or to another city? Our Wadi team helps you pack, transport and unpack your home, office or vehicle.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#quote" className="moving-btn flex-1 sm:flex-none">
                Get a free quote <ArrowRight size={18} />
              </a>
              <a
                href="https://wa.me/917387661300?text=Hi%2C%20I%20need%20a%20moving%20quote."
                className="moving-btn moving-chat flex-1 sm:flex-none"
              >
                <MessageCircle size={18} /> WhatsApp
              </a>
            </div>
            <Link
              href="#calculator"
              className="mt-4 inline-block text-sm font-semibold text-slate-200 underline underline-offset-4 transition-colors hover:text-primary"
            >
              Estimate moving costs
            </Link>
          </div>

          {/* Right Column: Translucent Quote Form with Truck & Logo visible behind it */}
          <div className="relative lg:col-span-6 xl:col-span-5">
            {/* Mobile / Tablet background truck image right behind the transparent form */}
            <picture
              className="pointer-events-none absolute -inset-x-5 -inset-y-4 overflow-hidden lg:hidden"
              style={{
                WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 14%, #000 88%, transparent 100%)',
                maskImage: 'linear-gradient(to bottom, transparent 0%, #000 14%, #000 88%, transparent 100%)',
              }}
            >
              <source media="(max-width: 680px)" srcSet="/images/nagpur-small.webp" />
              <img
                src="/images/nagpur.webp"
                width="1500"
                height="935"
                fetchPriority="high"
                alt="Sunita Cargo moving truck passing the Nagpur skyline"
                className="h-full w-full object-cover object-center opacity-85"
              />
            </picture>

            <div className="relative z-10">
              <HeroForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
