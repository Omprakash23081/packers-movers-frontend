import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/layout/PageHero';

export const metadata: Metadata = {
  alternates: { canonical: '/privacy' },
  title: 'Privacy Policy',
  description: 'Privacy Policy for Sunita Cargo Packers Movers in Nagpur.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full sm:pb-20">
      <PageHero
        showTruckArt={false}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]}
        badge="Legal Information"
        title="Privacy Policy"
        description="Last updated: December 2026"
      />

      <section className="mx-auto max-w-[1344px] px-5 py-7 sm:py-16 lg:px-10">
        <article className="max-w-3xl rounded-2xl border border-white/10 bg-section p-4 sm:p-10">
          <div className="prose prose-sm sm:prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-p:text-slate-300 [overflow-wrap:anywhere] max-sm:[&_table]:block max-sm:[&_table]:overflow-x-auto">
            <h2>1. Introduction</h2>
            <p>
              At Sunita Cargo Packers Movers, we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information.
            </p>

            <h2>2. Information We Collect</h2>
            <p>
              We may collect personal information such as your name, email address, phone number, and moving details when you use our website or request an estimate.
            </p>

            <h2>3. How We Use Your Information</h2>
            <p>
              We use your information to provide moving estimates, coordinate your relocation, track shipments, and communicate with you about our services.
            </p>

            <h2>4. Data Security</h2>
            <p>
              We implement appropriate security measures to protect your personal information from unauthorized access, alteration, or disclosure.
            </p>

            <h2>5. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at{' '}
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
