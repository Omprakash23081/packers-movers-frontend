'use client';
import { useState, useEffect } from 'react';
import { Home, Building2, Car, Loader2, Route } from 'lucide-react';
import { fetchPrices } from '@/lib/pricing';

const services = [
  { id: 'house', short: 'House', label: 'House Shifting', icon: <Home size={18} /> },
  { id: 'office', short: 'Office', label: 'Office Relocation', icon: <Building2 size={18} /> },
  { id: 'vehicle', short: 'Car & Bike', label: 'Car & Bike', icon: <Car size={18} /> }
];

const distances = [
  { key: 'upTo50km', label: 'Up to 50 km', sub: 'Local' },
  { key: 'upTo500km', label: 'Up to 500 km', sub: 'Short' },
  { key: 'upTo1000km', label: 'Up to 1,000 km', sub: 'Medium' },
  { key: 'upTo1500km', label: 'Up to 1,500 km', sub: 'Long' },
  { key: 'upTo2500km', label: 'Up to 2,500 km', sub: 'Express' },
] as const;

interface IPricingTier {
  type: string;
  costs: {
    upTo50km: string;
    upTo500km: string;
    upTo1000km: string;
    upTo1500km: string;
    upTo2500km: string;
  };
}

export default function PricingGuide() {
  const [distanceIndex, setDistanceIndex] = useState(0);
  const [tierIndex, setTierIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('house');
  const [pricingData, setPricingData] = useState<Record<string, IPricingTier[]> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPricing = async () => {
      try {
        const response = await fetchPrices();
        const data = await response.json();
        const formattedData: Record<string, IPricingTier[]> = {};
        data.forEach((item: { category: string; tiers: IPricingTier[] }) => {
          formattedData[item.category] = item.tiers;
        });
        setPricingData(formattedData);
      } catch {
        setPricingData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPricing();
  }, []);

  const currentData = pricingData?.[activeTab] ?? [];
  const selected = services.find(service => service.id === activeTab)!;

  return (
    <section aria-labelledby="pricing-heading" className="bg-muted/20 py-7 sm:py-10 lg:py-14">
      <div className="mx-auto max-w-[1344px] px-4 sm:px-6 lg:px-10">
        <div className="text-center">
          <span className="inline-block rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[.12em] text-blue-300 sm:text-xs">
            Pricing transparency
          </span>
          <h2 id="pricing-heading" className="mt-3 text-[clamp(1.5rem,7.6vw,2rem)] font-extrabold leading-tight tracking-tight sm:text-[clamp(1.625rem,3.1vw,2.625rem)]">
            <span className="hidden sm:inline">Simple, Honest </span>
            <span className="sm:text-blue-400">Moving <span className="text-blue-400">Estimates</span></span>
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-balance text-sm leading-6 text-slate-300 sm:text-base">
            Compare estimated costs by distance. Final prices depend on the size of your move.
          </p>
          <div role="group" aria-label="Moving service" className="mx-auto mt-5 lg:mt-7 grid max-w-[540px] grid-cols-3 gap-1 rounded-xl border border-white/10 bg-white/5 p-1">
            {services.map(service => (
              <button
                key={service.id}
                type="button"
                aria-pressed={activeTab === service.id}
                onClick={() => {
                  if (activeTab !== service.id) setTierIndex(0);
                  setActiveTab(service.id);
                }}
                className={`flex min-h-11 flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-xs font-semibold leading-4 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-300 sm:flex-row sm:gap-2 sm:text-sm ${activeTab === service.id
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'}`}
              >
                {service.icon}
                <span className="hidden sm:inline">{service.label}</span>
                <span className="sm:hidden">{service.short}</span>
              </button>
            ))}
          </div>
        </div>

        <div aria-busy={loading} className="mt-3 sm:mt-6 lg:mt-8">
          {loading ? (
            <div role="status" className="flex items-center justify-center gap-2 py-8 text-sm text-slate-300">
              <Loader2 className="animate-spin text-blue-400" size={20} /> Loading estimates...
            </div>
          ) : currentData.length === 0 ? (
            <p className="py-6 text-center text-sm text-slate-300">
              Estimates are unavailable. <a href="#quote" className="text-blue-300 underline">Request a quote</a>
            </p>
          ) : (
            <>
              <div className="hidden overflow-hidden rounded-2xl border border-slate-600/60 bg-[#101827] shadow-xl shadow-black/15 min-[1200px]:block">
                <table className="w-full table-fixed text-sm xl:text-[15px]">
                  <caption className="sr-only">{selected.label} estimates by distance</caption>
                  <thead className="bg-[#172338]">
                    <tr>
                      <th scope="col" className="w-[18%] border-r border-white/10 bg-black px-5 text-left">
                        <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-300">
                          <Route size={18} className="text-blue-400" aria-hidden /> Shifting type
                        </span>
                      </th>
                      {distances.map((dist, index) => {
                        const active = distanceIndex === index;
                        return (
                          <th key={dist.key} scope="col" className="p-0">
                            <button
                              type="button"
                              aria-pressed={active}
                              onClick={() => setDistanceIndex(index)}
                              className={`w-full py-5 font-semibold transition-colors focus-visible:outline focus-visible:-outline-offset-4 focus-visible:outline-blue-300 ${active
                                ? 'bg-blue-600/25 text-white shadow-[inset_0_3px_0_#60a5fa]'
                                : 'text-slate-200 hover:bg-white/5'}`}
                            >
                              <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-blue-300">{dist.sub}</span>
                              <span className="mt-1 block text-base">{dist.label}</span>
                            </button>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {currentData.map(row => (
                      <tr key={row.type} className="group border-t border-white/10 even:bg-white/[0.025] hover:bg-blue-400/10">
                        <th scope="row" className="border-r border-white/10 bg-black px-5 py-5 text-left font-semibold text-white">
                          <span className="flex items-center gap-3">
                            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-blue-500/15 text-blue-400 group-hover:bg-blue-600 group-hover:text-white">
                              {selected.icon}
                            </span>
                            <span className="min-w-0 break-words">{row.type}</span>
                          </span>
                        </th>
                        {distances.map((dist, index) => (
                          <td
                            key={dist.key}
                            className={`px-1 py-5 text-center tabular-nums transition-colors ${distanceIndex === index
                              ? 'bg-blue-600/15 font-semibold text-blue-200'
                              : 'font-medium text-slate-100'}`}
                          >
                            {row.costs[dist.key]}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="rounded-2xl border border-white/10 bg-section p-2 sm:grid sm:grid-cols-2 sm:gap-4 sm:border-0 sm:bg-transparent sm:p-0 min-[1200px]:hidden">
                <div role="group" aria-label={selected.label + ' options'} className="flex gap-1 overflow-x-auto rounded-xl bg-background/80 p-1 sm:hidden">
                  {currentData.map((row, index) => (
                    <button
                      type="button"
                      key={row.type}
                      aria-label={row.type}
                      aria-pressed={tierIndex === index}
                      onClick={() => setTierIndex(index)}
                      className={`min-h-11 min-w-[3.5rem] flex-1 rounded-lg px-0.5 text-xs font-semibold leading-4 focus-visible:outline focus-visible:outline-blue-300 ${tierIndex === index
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-300 hover:bg-white/10'}`}
                    >
                      {row.type.match(/^\d+\s*BHK/i)?.[0] ?? row.type}
                    </button>
                  ))}
                </div>
                {currentData.map((row, index) => (
                  <article key={row.type} className={`min-w-0 rounded-xl bg-section sm:block sm:border sm:border-white/10 ${tierIndex === index ? 'block' : 'hidden'}`}>
                    <h3 className="flex items-center gap-2 px-3 py-3 text-sm font-semibold text-blue-300 sm:rounded-t-xl sm:bg-primary/10 sm:px-4 sm:text-base">
                      {selected.icon} {row.type}
                    </h3>
                    <dl className="divide-y divide-white/10 px-3 text-[13px] min-[375px]:text-sm sm:px-4">
                      {distances.map(dist => (
                        <div key={dist.key} className="grid grid-cols-[auto_1fr] items-center gap-2 py-3">
                          <dt className="text-slate-300">{dist.label}</dt>
                          <dd className="text-right font-semibold tabular-nums text-white">{row.costs[dist.key]}</dd>
                        </div>
                      ))}
                    </dl>
                  </article>
                ))}
              </div>
              <p className="mt-4 text-center text-xs leading-5 text-slate-300 sm:text-sm">
                GST (18%) and insurance are extra where applicable.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
