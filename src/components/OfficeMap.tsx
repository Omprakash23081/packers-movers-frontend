import { Navigation, Phone } from 'lucide-react';

export const officeAddress = 'Plot No. 78 B, Sariputra Housing Society, Ganesh Nagar, Dawalameti, Amravati Road, Wadi, Nagpur, Maharashtra 440023';
export const directions = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(officeAddress);

export default function OfficeMap({ compact = false }: { compact?: boolean }) {
  return (
    <section id="connect" aria-label="Wadi office map" className={compact ? 'scroll-mt-24' : 'scroll-mt-24 bg-section/60'}>
      <div className={compact ? 'space-y-3' : 'mx-auto grid max-w-[1344px] items-center gap-5 px-5 py-7 md:grid-cols-2 sm:py-12 lg:px-10'}>
        <div>
          {!compact && (
            <>
              <h2 className="text-xl font-bold sm:text-3xl">Our office in Wadi, Nagpur</h2>
              <address className="mt-3 max-w-md text-sm not-italic leading-6 text-slate-300 sm:text-base">{officeAddress}</address>
              <p className="mt-2 text-sm text-slate-400">Call ahead to arrange a visit.</p>
            </>
          )}
          <div className={compact ? 'flex flex-wrap gap-3' : 'mt-4 flex flex-wrap gap-3'}>
            <a href={directions} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700">
              <Navigation size={16} /> Get directions
            </a>
            {!compact && <a href="tel:+917387661300" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/20 px-4 text-sm font-semibold"><Phone size={16} /> Call office</a>}
          </div>
        </div>
        <iframe
          title="Sariputra Society, Wadi, Nagpur"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.7817890163883!2d78.99654007430998!3d21.161080583222617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4eb002e32f4eb%3A0x6f360a5868278276!2sSariputra%20society%2C%20Tekdi%20Wadi!5e0!3m2!1sen!2sin!4v1773416468795!5m2!1sen!2sin"
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="block h-56 w-full rounded-2xl border border-white/10 sm:h-72"
        />
      </div>
    </section>
  );
}
