import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/layout/PageHero';

export const metadata: Metadata = {
  alternates: { canonical: '/terms' },
  title: 'Terms of Service',
  description: 'Terms of Service for Sunita Cargo Packers Movers in Nagpur.',
};

export default function TermsOfServicePage() {
  return (
    <div className="w-full">
      <PageHero
        showTruckArt={false}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Terms of Service' }]}
        badge="Legal Information"
        title="Terms of Service"
        description="Last updated: December 2026"
      />

      <section className="mx-auto max-w-[1344px] px-5 py-7 sm:py-10 lg:py-14 lg:px-10">
        <article className="max-w-3xl rounded-2xl border border-white/10 bg-section p-4 sm:p-10">
          <div className="prose prose-sm sm:prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-p:text-slate-300 [overflow-wrap:anywhere] max-sm:[&_table]:block max-sm:[&_table]:overflow-x-auto">
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using the services of Sunita Cargo Packers Movers, you agree to comply with and be bound by these Terms of Service.
            </p>

            <h2>2. Services Provided</h2>
            <p>
              We provide packing, moving, vehicle transportation, and storage services. All services are subject to availability and prior assessment.
            </p>

            <h2>3. Estimates and Pricing</h2>
            <p>
              Estimates provided online or over the phone are subject to confirmation based on the final inventory, floor access, and physical or video survey of the goods.
            </p>

            <h2>4. Liability and Insurance</h2>
            <p>
              While we take the utmost care in handling your belongings, we recommend purchasing transit insurance for comprehensive coverage during the move.
            </p>

            <h2>5. Contact</h2>
            <p>
              For any questions regarding these terms, please email{' '}
              <a href="mailto:info.sunitacargopackersmovers@gmail.com">
                info.sunitacargopackersmovers@gmail.com
              </a>{' '}
              or visit our <Link href="/contact">Contact page</Link>.
            </p>
          </div>
        </article>
      </section>
    </div>
  );
}
