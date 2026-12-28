import Image from 'next/image';
import { ReactNode } from 'react';
import Breadcrumbs, { type BreadcrumbItem } from '@/components/seo/BreadcrumbSchema';

interface PageHeroProps {
  badge?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
  showTruckArt?: boolean;
  centered?: boolean;
  className?: string;
}

export default function PageHero({
  badge,
  title,
  description,
  breadcrumbs,
  actions,
  showTruckArt = true,
  centered = false,
  className = '',
}: PageHeroProps) {
  return (
    <section
      className={`relative w-full overflow-hidden border-b border-white/10 bg-background ${className}`}
      style={{
        backgroundImage: centered
          ? 'radial-gradient(ellipse 65% 60% at 50% 0%, rgba(37, 99, 235, 0.22), transparent 70%)'
          : 'radial-gradient(ellipse 55% 80% at 78% 45%, rgba(22, 55, 104, 0.65), transparent 68%)',
      }}
    >
      {showTruckArt && !centered && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[54%] max-w-[780px] lg:block"
          style={{
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, #000 32%, #000 92%, transparent 100%)',
            maskImage: 'linear-gradient(to right, transparent 0%, #000 32%, #000 92%, transparent 100%)',
          }}
        >
          <Image
            src="/images/nagpur.webp"
            alt=""
            fill
            priority
            sizes="55vw"
            className="object-contain object-right opacity-45"
          />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-[1344px] px-5 py-6 sm:py-16 lg:px-10 lg:py-20">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumbs
            items={breadcrumbs}
            className={`mb-4 sm:mb-6 ${centered ? 'justify-center' : ''}`}
          />
        )}

        <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl lg:max-w-[58%]'}>
          {badge && (
            <div
              className={`mb-3 sm:mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-300 backdrop-blur-sm ${
                centered ? 'mx-auto' : ''
              }`}
            >
              {badge}
            </div>
          )}

          <h1 className="text-balance text-[clamp(1.625rem,7.25vw,2.125rem)] font-extrabold leading-[1.16] sm:leading-[1.08] [overflow-wrap:anywhere] tracking-tight text-white sm:text-5xl lg:text-[56px]">
            {title}
          </h1>

          {description && (
            <p
              className={`mt-3 sm:mt-5 text-[15px] leading-relaxed text-slate-300 sm:text-lg ${
                centered ? 'mx-auto max-w-2xl' : 'max-w-xl'
              }`}
            >
              {description}
            </p>
          )}

          {actions && (
            <div className={`mt-5 flex flex-wrap gap-2 sm:mt-8 sm:gap-3.5 max-sm:[&>a]:grow max-sm:[&>a]:text-center max-sm:[&>a]:px-3 max-sm:[&>a]:text-[13px] ${centered ? 'justify-center' : ''}`}>
              {actions}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
