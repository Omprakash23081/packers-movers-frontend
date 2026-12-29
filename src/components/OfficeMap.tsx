import OfficeMapFrame from './OfficeMapFrame';
import { MapPin, Navigation, Phone } from 'lucide-react';

const addressLines = [
  'Plot No. 78 B, Sariputra Housing Society',
  'Ganesh Nagar, Dawalameti, Amravati Road',
  'Wadi, Nagpur, Maharashtra 440023',
];
export const officeAddress = addressLines.join(', ');
export const directions = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(officeAddress);

export default function OfficeMap({ compact = false }: { compact?: boolean }) {
  const directionsLink = (
    <a href={directions} target="_blank" rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-blue-300 lg:min-h-12 lg:px-5">
      <Navigation size={16} aria-hidden /> <span className="sm:hidden">Directions</span><span className="hidden sm:inline">Get directions</span>
    </a>
  );

  if (compact) {
    return (
      <section id="connect" aria-label="Wadi office map" className="mt-7 w-full scroll-mt-24 space-y-4 sm:mt-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold tracking-tight sm:text-3xl">Find our <span className="text-blue-400">office</span></h2>
          {directionsLink}
        </div>
        <OfficeMapFrame address={officeAddress} directions={directions} compact />
      </section>
    );
  }

  return (
    <section id="connect" aria-labelledby="office-title" className="mx-auto max-w-[1344px] scroll-mt-24 px-5 py-7 sm:py-10 lg:px-10 lg:py-14">
      <div className="grid overflow-hidden rounded-3xl border border-blue-300/20 bg-[radial-gradient(ellipse_at_top_left,#193769,#101b32_43%,#101827_74%)] p-2 shadow-xl shadow-black/20 sm:p-3 lg:grid-cols-[46%_54%]">
        <div className="self-center px-2 pb-3 pt-2 sm:p-7 xl:px-10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-300">
            <MapPin size={17} aria-hidden /> Our office
          </div>
          <h2 id="office-title" className="mt-1.5 text-2xl sm:mt-3 font-extrabold tracking-tight text-white sm:text-4xl xl:text-5xl">
            Wadi, <span className="text-blue-400">Nagpur</span>
          </h2>
          <address className="mt-2 text-sm not-italic leading-5 sm:mt-4 text-slate-200 sm:text-base sm:leading-7 xl:text-lg xl:leading-8">
            {addressLines.map(line => <span key={line} className="block">{line}</span>)}
          </address>
          <div className="mt-3 grid grid-cols-2 gap-2 max-sm:[&>a]:px-1 max-sm:[&>a]:text-[13px] sm:mt-5 sm:flex sm:flex-wrap sm:gap-3 sm:border-t sm:border-blue-200/15 sm:pt-5 xl:mt-6 xl:pt-6">
            {directionsLink}
            <a href="tel:+917387661300" className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-blue-200/25 bg-white/5 px-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-blue-300 lg:min-h-12 xl:px-5">
              <Phone size={16} className="text-blue-300" aria-hidden /> <span className="sm:hidden">Call office</span><span className="hidden sm:inline">+91 73876 61300</span>
            </a>
          </div>
          <p className="mt-2 text-center text-xs sm:mt-3 leading-5 text-slate-300 sm:text-left sm:text-sm">Please call before visiting the office.</p>
        </div>
        <OfficeMapFrame address={officeAddress} directions={directions} compact={false} />
      </div>
    </section>
  );
}
