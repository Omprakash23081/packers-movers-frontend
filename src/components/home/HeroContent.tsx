import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function HeroContent() {
  return (
    <section className="moving-hero">
      <div className="moving-wrap moving-intro">
        <div className="moving-copy">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em]">
            <MapPin size={17} strokeWidth={2.5} color="#60a5fa" /> Wadi, Nagpur &nbsp;/&nbsp; Maharashtra
          </p>
          <h1>Packers and Movers <br />in <span>Nagpur</span></h1>
          <p className="max-w-[490px] text-base leading-relaxed text-slate-300 md:text-lg">
            Moving across town or to another city? Our Wadi team helps you pack, transport and unpack your home, office or vehicle.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#quote" className="moving-btn">Get a free quote <ArrowRight size={18} /></a>
            <a href="https://wa.me/917387661300?text=Hi%2C%20I%20need%20a%20moving%20quote." className="moving-btn moving-chat">
              <MessageCircle size={19} /> WhatsApp
            </a>
          </div>
          <Link href="#calculator" className="mt-5 inline-block text-sm font-semibold underline underline-offset-4">Estimate moving costs</Link>
        </div>
        <picture>
          <source media="(max-width: 680px)" srcSet="/images/nagpur-small.webp" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/nagpur.webp" width="1500" height="935" fetchPriority="high" alt="Illustration of a Sunita Cargo moving truck passing the Nagpur skyline" />
        </picture>
      </div>
    </section>
  );
}
