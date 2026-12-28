import MobileList from '@/components/MobileList';
import Link from 'next/link';
import { CheckCircle2, Phone, ShieldCheck, ArrowUpRight, type LucideIcon } from 'lucide-react';
import PageHero from '@/components/layout/PageHero';
import ServiceSchema from '@/components/seo/ServiceSchema';
import FAQSchema from '@/components/seo/FAQSchema';
import NagpurQuoteForm from '@/components/forms/NagpurQuoteForm';

export interface ServiceFeature {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface ServiceStep {
  title: string;
  desc: string;
}

export interface ServicePricingCard {
  label: string;
  subtitle?: string;
  price: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

interface ServicePageTemplateProps {
  slug: string;
  badgeText: string;
  badgeIcon: LucideIcon;
  title: React.ReactNode;
  plainTitle: string;
  description: string;
  primaryCtaLabel: string;
  introHeading: string;
  introText: string;
  features: ServiceFeature[];
  stepsHeading?: string;
  steps?: ServiceStep[];
  checklistHeading?: string;
  checklist?: string[];
  pricingHeading?: string;
  pricingCards?: ServicePricingCard[];
  pricingNote?: string;
  callout?: {
    title: string;
    text: string;
    ctaLabel: string;
    ctaHref: string;
  };
  guarantee?: {
    title: string;
    text: string;
    badge: string;
  };
  faqs: ServiceFAQ[];
  sidebarTitle: string;
  sidebarText: string;
}

const ALL_SERVICES = [
  { label: 'House Shifting', slug: 'house-shifting' },
  { label: 'Office Relocation', slug: 'office-relocation' },
  { label: 'Car Transport', slug: 'car-transport' },
  { label: 'Bike Transport', slug: 'bike-transport' },
  { label: 'Local Shifting', slug: 'local-shifting' },
  { label: 'Packing & Unpacking', slug: 'packing-unpacking' },
  { label: 'Loading & Unloading', slug: 'loading-unloading' },
  { label: 'Warehouse Storage', slug: 'warehouse-storage' },
];

export default function ServicePageTemplate({
  slug,
  badgeText,
  badgeIcon: BadgeIcon,
  title,
  plainTitle,
  description,
  primaryCtaLabel,
  introHeading,
  introText,
  features,
  stepsHeading,
  steps,
  checklistHeading,
  checklist,
  pricingHeading,
  pricingCards,
  pricingNote,
  callout,
  guarantee,
  faqs,
  sidebarTitle,
  sidebarText,
}: ServicePageTemplateProps) {
  const relatedServices = ALL_SERVICES.filter((s) => s.slug !== slug);

  return (
    <div className="w-full sm:pb-20">
      <ServiceSchema
        name={plainTitle}
        description={description}
        url={`/services/${slug}`}
        areaServed="Nagpur, Maharashtra, India"
      />
      <FAQSchema faqs={faqs} />

      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: plainTitle },
        ]}
        badge={
          <>
            <BadgeIcon size={14} /> {badgeText}
          </>
        }
        title={title}
        description={description}
        actions={
          <>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-7 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-700 max-sm:px-4 max-sm:text-center"
            >
              {primaryCtaLabel}
            </Link>
            <a
              href="tel:+917387661300"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-bold text-white transition-colors hover:border-primary/50 hover:bg-white/10 max-sm:px-4 max-sm:text-center"
            >
              <Phone size={16} className="text-primary" /> +91 73876 61300
            </a>
          </>
        }
      />

      <section className="mx-auto max-w-[1344px] px-5 py-7 sm:py-16 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Main Column */}
          <div className="space-y-6 sm:space-y-12 lg:col-span-8">
            {/* Overview & Features */}
            <div className="space-y-4 sm:space-y-6">
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {introHeading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-300">{introText}</p>
              </div>

              <MobileList label="features" className="grid gap-4 sm:grid-cols-2 grid-cols-1">
                {features.map(({ icon: Icon, title: fTitle, desc }) => (
                  <div
                    key={fTitle}
                    className="rounded-2xl border border-white/10 bg-section p-4 sm:p-6 transition-colors hover:border-primary/40"
                  >
                    <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                      <Icon size={22} />
                    </span>
                    <h3 className="text-base font-bold text-white">{fTitle}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{desc}</p>
                  </div>
                ))}
              </MobileList>
            </div>

            {/* Process Steps */}
            {steps && steps.length > 0 && (
              <div className="rounded-2xl border border-white/10 bg-section p-4 sm:p-8">
                <h2 className="mb-4 sm:mb-7 text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                  {stepsHeading || 'Our Process'}
                </h2>
                <MobileList as="ol" label="steps" className="space-y-4 sm:space-y-6">
                  {steps.map((step, i) => (
                    <li
                      key={step.title}
                      className="flex gap-4 border-b border-white/10 pb-4 sm:pb-6 last:border-0 last:pb-0"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/15 text-sm font-extrabold text-primary">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-white">{step.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-300">{step.desc}</p>
                      </div>
                    </li>
                  ))}
                </MobileList>
              </div>
            )}

            {/* Checklist Grid */}
            {checklist && checklist.length > 0 && (
              <div className="rounded-2xl border border-white/10 bg-section p-4 sm:p-8">
                <h2 className="mb-5 text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                  {checklistHeading || 'What Is Included'}
                </h2>
                <MobileList label="items" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 grid-cols-1">
                  {checklist.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-background px-4 py-3 text-sm font-medium text-slate-200"
                    >
                      <CheckCircle2 size={16} className="shrink-0 text-primary" />
                      <span>{item}</span>
                    </div>
                  ))}
                </MobileList>
              </div>
            )}

            {/* Pricing Cards */}
            {pricingCards && pricingCards.length > 0 && (
              <div className="rounded-2xl border border-primary/25 bg-primary/5 p-4 sm:p-8">
                <h2 className="mb-4 sm:mb-6 text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                  {pricingHeading || 'Estimated Charges'}
                </h2>
                <div className="grid gap-4 sm:grid-cols-3 grid-cols-1">
                  {pricingCards.map((card) => (
                    <div
                      key={card.label}
                      className="rounded-xl border border-white/10 bg-background p-4 sm:p-5"
                    >
                      <h3 className="text-base font-bold text-white">{card.label}</h3>
                      {card.subtitle && (
                        <p className="mt-0.5 text-xs text-slate-400">{card.subtitle}</p>
                      )}
                      <p className="mt-3 text-xl font-extrabold text-primary">{card.price}</p>
                    </div>
                  ))}
                </div>
                {pricingNote && (
                  <p className="mt-5 text-xs text-slate-400">{pricingNote}</p>
                )}
              </div>
            )}

            {/* Callout Card */}
            {callout && (
              <div className="flex flex-col items-start justify-between gap-4 sm:gap-6 rounded-2xl border border-primary/25 bg-section p-4 sm:flex-row sm:items-center sm:p-8">
                <div>
                  <h2 className="text-xl font-extrabold text-white">{callout.title}</h2>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
                    {callout.text}
                  </p>
                </div>
                {callout.ctaHref.startsWith('tel:') ? (
                  <a
                    href={callout.ctaHref}
                    className="inline-flex h-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 px-6 text-sm font-bold text-white hover:bg-blue-700 whitespace-nowrap max-sm:px-4 max-sm:text-center"
                  >
                    {callout.ctaLabel}
                  </a>
                ) : (
                  <Link
                    href={callout.ctaHref}
                    className="inline-flex h-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 px-6 text-sm font-bold text-white hover:bg-blue-700 whitespace-nowrap max-sm:px-4 max-sm:text-center"
                  >
                    {callout.ctaLabel}
                  </Link>
                )}
              </div>
            )}

            {/* Guarantee Card */}
            {guarantee && (
              <div className="rounded-2xl border border-white/10 bg-section p-4 sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <ShieldCheck size={26} />
                  </span>
                  <div>
                    <h2 className="text-xl font-extrabold text-white">{guarantee.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{guarantee.text}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
                      <ShieldCheck size={14} /> {guarantee.badge}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* FAQs */}
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                Frequently Asked Questions
              </h2>
              {faqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  open={idx === 0}
                  className="group rounded-2xl border border-white/10 bg-section p-5 open:border-primary/40"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-white">
                    <span>{faq.question}</span>
                    <span className="shrink-0 text-xl font-normal text-primary transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 border-t border-white/10 pt-3 text-sm leading-relaxed text-slate-300">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          {/* Sticky Sidebar */}
          <aside className="self-start space-y-4 sm:space-y-5 lg:sticky lg:top-28 lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-primary/25 bg-section shadow-2xl">
              <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 to-primary" />
              <div className="p-4 sm:p-7">
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">{sidebarTitle}</h2>
                <p className="mb-4 sm:mb-6 mt-1.5 text-sm leading-relaxed text-slate-400">{sidebarText}</p>
                <NagpurQuoteForm originCity="Nagpur" serviceType={plainTitle} />
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-section/60 p-4 sm:p-6">
              <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-slate-400">
                Other Services
              </h3>
              <MobileList as="ul" label="services" className="space-y-2">
                {relatedServices.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/services/${item.slug}`}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={15} className="text-primary" />
                    </Link>
                  </li>
                ))}
              </MobileList>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
