import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, MapPin, Phone } from 'lucide-react';
import NagpurQuoteForm from '@/components/forms/NagpurQuoteForm';
import MovingFAQs from '@/components/seo/MovingFAQs';
import PageHero from '@/components/layout/PageHero';
import ServiceSchema from '@/components/seo/ServiceSchema';

export const metadata: Metadata = {
  title: 'House Shifting in Wadi, Nagpur',
  description:
    'Plan a move around Dawalameti and Amravati Road in Wadi, Nagpur. Check vehicle access, packing needs, and lift timings, then request a house shifting estimate.',
  alternates: { canonical: '/house-shifting-wadi-nagpur' },
  openGraph: {
    title: 'House Shifting in Wadi, Nagpur | Sunita Cargo',
    description:
      'Local house shifting team based in Sariputra Housing Society, Dawalameti, Amravati Road, Wadi, Nagpur.',
    url: '/house-shifting-wadi-nagpur',
    images: ['/images/nagpur.webp'],
  },
};

const faqs = [
  {
    question: 'What if a moving truck cannot enter my lane in Wadi?',
    answer:
      'Share a photo of the entrance and the distance from your door to the nearest loading point. Ask for the cost of a smaller vehicle or extra carrying distance before booking.',
  },
  {
    question: 'Can I get an estimate before my apartment is packed?',
    answer:
      'Yes. Send a room-by-room list, photos of large appliances and furniture, and the floor and lift details at both homes. Note which items you plan to pack yourself.',
  },
  {
    question: 'Where can I discuss a move in person?',
    answer:
      'Call +91 7387661300 to arrange a visit to Plot No. 78 B, Sariputra Housing Society, Ganesh Nagar, Dawalameti, Amravati Road, Wadi, Nagpur 440023.',
  },
];

export default function WadiHouseShifting() {
  return (
    <div className="w-full sm:pb-20">
      <ServiceSchema
        name="House Shifting in Wadi, Nagpur"
        description="Local household packing, loading, and moving from Wadi, Dawalameti, Ganesh Nagar, and Amravati Road in Nagpur."
        url="/house-shifting-wadi-nagpur"
        areaServed="Wadi, Nagpur, Maharashtra"
      />

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Nagpur', href: '/packers-and-movers-nagpur' },
          { label: 'Wadi' },
        ]}
        badge={
          <>
            <MapPin size={14} /> Our Home Base &middot; Wadi, Nagpur
          </>
        }
        title={
          <>
            House Shifting in <span className="text-primary">Wadi, Nagpur</span>
          </>
        }
        description="Moving from Dawalameti, Ganesh Nagar, or along Amravati Road? Work directly with our Wadi office for local and intercity relocation."
        actions={
          <a
            href="tel:+917387661300"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 max-sm:px-4 max-sm:text-center"
          >
            <Phone size={16} /> Call +91 7387661300
          </a>
        }
      />

      <section className="mx-auto max-w-[1344px] px-5 py-7 sm:py-16 lg:px-10">
        <div className="grid gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12 grid-cols-1">
          <article className="space-y-5 sm:space-y-8 lg:col-span-8">
            <div className="rounded-2xl border border-white/10 bg-section p-4 sm:p-8 space-y-4 sm:space-y-5">
              <p className="text-base leading-relaxed text-slate-200">
                Our Wadi office is located at <strong className="text-white">Plot No. 78 B, Sariputra Housing Society, Ganesh Nagar, Dawalameti, Amravati Road, Wadi, Nagpur 440023</strong>. Call{' '}
                <a className="font-semibold text-primary hover:underline" href="tel:+917387661300">
                  +91 7387661300
                </a>{' '}
                to discuss your pickup point and moving date.
              </p>

              <h2 className="text-xl sm:text-2xl font-extrabold text-white">Plan the pickup from your building</h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Send the entrance location as well as the postal address. If the entrance is on a side lane off Amravati Road, indicate where a truck can stop and how far the crew will carry boxes. For a flat, check service lift hours with the society before choosing a slot.
              </p>

              <h2 className="pt-2 text-xl sm:text-2xl font-extrabold text-white">Compare quotes for the same work</h2>
              <ul className="space-y-3 text-sm text-slate-300 sm:text-base">
                {[
                  'List beds, wardrobes, and appliances that need dismantling or special handling.',
                  'Request separate amounts for packing, labour, vehicle hire, and reassembly.',
                  'For a move across Nagpur, check whether a second trip is included. For an intercity move, confirm the delivery window and unloading charges.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-4 border-t border-white/10 pt-5 text-sm font-semibold text-primary">
                <Link className="hover:underline" href="/services/house-shifting">
                  House shifting services &rarr;
                </Link>
                <Link className="hover:underline" href="/packers-and-movers-nagpur">
                  Nagpur moving hub &rarr;
                </Link>
              </div>
            </div>

            <div className="[&>section]:px-0 [&>section]:py-0 [&>section]:max-w-none">
              <MovingFAQs faqs={faqs} />
            </div>
          </article>

          <aside className="self-start rounded-2xl border border-white/10 bg-section p-4 shadow-xl sm:p-8 lg:sticky lg:top-28 lg:col-span-4">
            <h2 className="text-xl font-bold text-white">Request a Moving Estimate</h2>
            <p className="mb-4 sm:mb-6 mt-1.5 text-sm text-slate-400">
              Quick callback from our Wadi, Nagpur office.
            </p>
            <NagpurQuoteForm originCity="Wadi, Nagpur" serviceType="Wadi House Shifting" />
          </aside>
        </div>
      </section>
    </div>
  );
}
