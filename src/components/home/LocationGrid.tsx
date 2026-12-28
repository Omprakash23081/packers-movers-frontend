'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { MapPin, Search } from 'lucide-react';

import { cities as citySlugs } from '@/lib/locations';
import { cityData, getCityTrait } from '@/lib/city-data';

const cities = citySlugs.map(slug => getCityTrait(slug).name);
const DEFAULT_CITIES = ['Nagpur', ...Object.keys(cityData)
  .filter(slug => slug !== 'nagpur')
  .map(slug => cityData[slug].name)];

export default function LocationGrid() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const filteredCities = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (query) {
      return cities.filter(city => city.toLowerCase().includes(query));
    }
    if (showAll) return cities;
    return DEFAULT_CITIES;
  }, [searchQuery, showAll]);

  return (
    <section className="pt-4 pb-4 sm:pt-6 sm:pb-16 bg-background relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="mx-auto w-full max-w-[1344px] px-5 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5 sm:gap-6 sm:mb-8">
          <div className="flex-1">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-2 tracking-tight">
              Our <span className="text-primary">Service Network</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base md:text-lg font-medium max-w-2xl">
              Find us in every major city across India. Providing reliable shifting solutions wherever you go.
            </p>
          </div>

          <div className="relative w-full md:w-80 lg:w-96 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
            <input
              type="text"
              placeholder="Search city name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-11 pr-4 rounded-xl bg-white/5 border border-white/15 text-base sm:text-sm text-white focus:outline-none focus:border-primary/60 focus:bg-white/10 transition-all placeholder:text-slate-400"
            />
          </div>
        </div>

        {filteredCities.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {filteredCities.map((city, index) => (
              <Link
                key={city}
                href={`/packers-and-movers-${city.toLowerCase().replace(/\s/g, '')}`}
                className={index >= 5 && !showAll && !searchQuery.trim() ? 'hidden' : 'group'}
              >
                <div className="flex items-center gap-3 p-3.5 sm:p-4 rounded-xl bg-section border border-white/10 hover:border-primary/50 hover:bg-white/5 transition-all duration-300">
                  <div className="p-2 rounded-lg bg-primary/15 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 shrink-0">
                    <MapPin size={15} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wide text-slate-300 group-hover:text-white transition-colors min-w-0 truncate">
                    <span className="hidden sm:inline">Packers &amp; Movers </span>
                    <span className="sm:hidden">Moving in </span>
                    <span className="text-primary">{city}</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-14 px-4 rounded-2xl bg-section/50 border border-dashed border-white/15">
            <p className="text-slate-400 text-base">No cities found matching &quot;{searchQuery}&quot;</p>
          </div>
        )}

        {!showAll && !searchQuery.trim() && (
          <div className="mt-5 sm:mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="px-7 py-3 rounded-full border border-primary/40 text-primary font-bold hover:bg-primary/10 transition-all text-sm whitespace-nowrap"
            >
              View All Serviceable Areas
            </button>
          </div>
        )}

        {showAll && !searchQuery.trim() && (
          <div className="mt-5 sm:mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll(false)}
              className="px-7 py-3 rounded-full border border-white/15 text-slate-300 hover:text-white hover:bg-white/5 transition-all text-sm whitespace-nowrap"
            >
              Show Less
            </button>
          </div>
        )}
      </div>
    </section>
  );
}


