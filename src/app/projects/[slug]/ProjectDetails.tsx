import MobileList from '@/components/MobileList';
import Link from 'next/link';
import { CheckCircle2, MapPin, Phone } from 'lucide-react';
import type { Project } from '@/lib/projects';
import PageHero from '@/components/layout/PageHero';

export default function ProjectDetails({ project }: { project: Project }) {
  return (
    <div className="w-full">
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: project.title },
        ]}
        badge={
          <>
            <MapPin size={14} /> {project.category} &middot; {project.location}
          </>
        }
        title={project.title}
        description={project.description}
      />

      <div className="mx-auto max-w-[1344px] px-5 py-7 sm:py-10 lg:py-14 lg:px-10">
        <div className="grid gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12 grid-cols-1">
          <article className="space-y-6 sm:space-y-10 lg:col-span-8">
            <section className="rounded-2xl border border-white/10 bg-section p-4 sm:p-8">
              <h2 className="mb-5 text-xl sm:text-2xl font-extrabold text-white">What the move involves</h2>
              <MobileList as="ul" label="features" className="grid gap-3 sm:grid-cols-2 grid-cols-1">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 rounded-xl border border-white/10 bg-background p-4 text-sm font-medium text-slate-200">
                    <CheckCircle2 size={18} className="shrink-0 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </MobileList>
            </section>

            <section className="rounded-2xl border border-white/10 bg-section p-4 sm:p-8">
              <h2 className="mb-4 sm:mb-6 text-xl sm:text-2xl font-extrabold text-white">Moving Plan</h2>
              <MobileList as="ol" label="steps" className="space-y-4 sm:space-y-5">
                {project.process.map(({ step, detail }, idx) => (
                  <li key={step} className="flex gap-4 border-b border-white/10 pb-5 last:border-0 last:pb-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/15 text-sm font-extrabold text-primary">
                      {idx + 1}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-white">{step}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-300">{detail}</p>
                    </div>
                  </li>
                ))}
              </MobileList>
            </section>

            {project.challenges && project.challenges.length > 0 && (
              <section className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-8">
                <h2 className="mb-4 text-xl sm:text-2xl font-extrabold text-white">Challenge &amp; Solution</h2>
                <div className="space-y-4">
                  {project.challenges.map(({ challenge, solution }) => (
                    <div key={challenge}>
                      <h3 className="text-base font-bold text-blue-300">{challenge}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{solution}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </article>

          <aside className="self-start lg:sticky lg:top-28 lg:col-span-4 space-y-4 sm:space-y-5">
            <div className="rounded-2xl border border-white/10 bg-section p-4 sm:p-8">
              <h2 className="text-xl font-bold text-white">Planning a similar move?</h2>
              <p className="mt-2 text-sm text-slate-400">
                Tell us your pickup location, destination, and inventory for a custom written estimate.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <Link
                  href="/#quote"
                  className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-6 text-sm font-bold text-white hover:bg-blue-700 max-sm:px-4 max-sm:text-center"
                >
                  Request a Quote
                </Link>
                <a
                  href="tel:+917387661300"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-bold text-white hover:bg-white/10 max-sm:px-4 max-sm:text-center"
                >
                  <Phone size={16} className="text-primary" /> +91 7387661300
                </a>
              </div>
              <div className="mt-5 border-t border-white/10 pt-4 text-xs font-semibold text-primary">
                <Link href="/#gallery" className="hover:underline">
                  View other moving examples &rarr;
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
