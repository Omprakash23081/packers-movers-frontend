import type { Metadata } from 'next';
import Link from 'next/link';
import { HelpCircle, Phone } from 'lucide-react';
import PageHero from '@/components/layout/PageHero';
import FAQSchema from '@/components/seo/FAQSchema';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions (FAQ)',
  description:
    'Find answers to frequently asked questions about packers and movers charges in Nagpur, vehicle transport, fragile packing, booking checklists, and our Wadi office.',
  alternates: {
    canonical: '/faq',
  },
  openGraph: {
    title: 'Moving FAQs | Sunita Cargo Packers Movers Nagpur',
    description:
      'Answers on Nagpur shifting prices, car and bike transport, fragile packing, and booking checklists.',
    url: '/faq',
    images: ['/images/nagpur.webp'],
  },
};

const faqs = [
  {
    question: 'What affects the price of a move in Nagpur?',
    answer:
      'Share both PIN codes, a room-by-room inventory, the floors, and lift availability. Parking distance and furniture dismantling can also affect loading time and cost.',
  },
  {
    question: 'Can I move a car or bike with my household goods?',
    answer:
      'Ask for a separate vehicle estimate with the model, pickup point, and delivery date. Confirm whether the vehicle and household goods will arrive on different days.',
  },
  {
    question: 'How should I prepare fragile items?',
    answer:
      'Identify glass, artwork, and electronics during the survey. Ask about cushioning, corner guards, and crates for unusually shaped items. Keep an inventory with photos.',
  },
  {
    question: 'What should I check before booking?',
    answer:
      'Confirm dates, pickup access, packing materials, loading, unloading, taxes, and optional insurance in writing. Ask which charges could change if the inventory changes.',
  },
  {
    question: 'Where is the Nagpur office?',
    answer:
      'Plot No. 78 B, Sariputra Housing Society, Ganesh Nagar, Dawalameti, Amravati Road, Wadi, Nagpur 440023. Call +91 7387661300 to arrange a survey.',
  },
  {
    question: 'Do you provide intercity shifting from Nagpur?',
    answer:
      'Yes. We handle intercity moves from Nagpur to Pune, Mumbai, Bangalore, Hyderabad, Delhi, and major cities across India with written pickup and delivery windows.',
  },
];

export default function FAQPage() {
  return (
    <div className="w-full sm:pb-20">
      <FAQSchema faqs={faqs} />

      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]}
        badge={
          <>
            <HelpCircle size={14} /> Support Center
          </>
        }
        title={
          <>
            Frequently Asked <span className="text-primary">Questions</span>
          </>
        }
        description="Straightforward answers on moving costs, packing materials, vehicle transport, insurance, and scheduling from our Wadi, Nagpur team."
      />

      <section className="mx-auto max-w-[1344px] px-5 py-7 sm:py-16 lg:px-10">
        <div className="grid gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12 grid-cols-1">
          <div className="space-y-4 lg:col-span-8">
            <h2 className="mb-4 sm:mb-6 text-xl sm:text-2xl font-extrabold tracking-tight text-white">
              Common Moving Questions
            </h2>
            {faqs.map(({ question, answer }, index) => (
              <details
                key={question}
                open={index === 0}
                className="group rounded-2xl border border-white/10 bg-section p-4 transition-colors open:border-primary/40 sm:p-6"
              >
                <summary className="cursor-pointer list-none text-base font-bold text-white sm:text-lg flex items-center justify-between gap-4">
                  <span>{question}</span>
                  <span className="shrink-0 text-xl font-normal text-primary transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3.5 border-t border-white/10 pt-3.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {answer}
                </p>
              </details>
            ))}
          </div>

          <aside className="self-start lg:sticky lg:top-28 lg:col-span-4 space-y-4 sm:space-y-5">
            <div className="rounded-2xl border border-white/10 bg-section p-4 sm:p-8">
              <h2 className="text-xl font-bold text-white">Still have questions?</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                Our support team is available 24/7 to walk you through packing, pricing, or vehicle transport options.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href="/contact"
                  id="faq-cta-quote"
                  className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-6 text-sm font-bold text-white transition-colors hover:bg-blue-700 max-sm:px-4 max-sm:text-center"
                >
                  Get Free Quote
                </Link>
                <a
                  href="tel:+917387661300"
                  id="faq-cta-call"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-bold text-white transition-colors hover:border-primary/50 hover:bg-white/10 max-sm:px-4 max-sm:text-center"
                >
                  <Phone size={16} className="text-primary" /> +91 7387661300
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-section/60 p-4 sm:p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-primary">
                <li><Link href="/services" className="hover:underline">Compare all moving services</Link></li>
                <li><Link href="/packers-and-movers-nagpur" className="hover:underline">Packers &amp; movers in Nagpur</Link></li>
                <li><Link href="/blog" className="hover:underline">Read moving guides &amp; checklists</Link></li>
                <li><Link href="/track" className="hover:underline">Track an active shipment</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
