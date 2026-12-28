'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle, Phone } from 'lucide-react';
import { API_ENDPOINTS } from '@/lib/api-config';

const services = [
  'House Shifting',
  'Office Relocation',
  'Vehicle Transport',
  'Local Shifting',
  'Packing & Unpacking',
  'Loading & Unloading',
  'Warehouse Storage',
];

export default function HeroForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;
    const data = new FormData(e.currentTarget);
    const details = Object.fromEntries(Array.from(data, ([key, value]) => [key, String(value).trim()]));
    setStatus('sending');
    try {
      const response = await fetch(API_ENDPOINTS.QUOTES, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...details, lastName: '' }),
      });
      setStatus(response.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div
      id="quote"
      aria-labelledby="quote-title"
      className="scroll-mt-24 w-full rounded-2xl border border-white/25 bg-[#0b1120]/45 p-3.5 shadow-[0_18px_50px_rgba(0,0,0,0.4)] backdrop-blur-[4px] sm:p-6"
    >
      <div className="mb-2 flex items-center justify-between gap-2 sm:mb-4 sm:flex-wrap">
        <h2
          id="quote-title"
          className="text-base font-extrabold tracking-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] sm:text-xl"
        >
          Get a free <span className="hidden sm:inline">moving </span>quote
        </h2>
        <a
          href="tel:+917387661300"
          aria-label="Call +91 73876 61300"
          className="inline-flex min-h-10 items-center gap-1.5 sm:min-h-0 rounded-full border border-white/20 bg-[#0b1120]/50 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:border-blue-400 hover:text-blue-300"
        >
          <Phone size={13} className="text-blue-400" /> <span className="sm:hidden">Call</span><span className="hidden sm:inline">+91 73876 61300</span>
        </a>
      </div>

      {status === 'sent' ? (
        <div
          role="status"
          className="flex flex-col items-center gap-3 rounded-xl border border-emerald-400/30 bg-[#0b1120]/60 px-4 py-8 text-center text-white"
        >
          <CheckCircle size={32} className="text-emerald-400" />
          <p className="text-sm font-semibold sm:text-base">
            Request received. Our team will call you shortly to discuss your move.
          </p>
        </div>
      ) : (
        <form onSubmit={submit} className="grid grid-cols-2 gap-2 sm:gap-3">
          <label className="block min-w-0 max-[359px]:col-span-full">
            <span className="mb-1 block text-xs font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">
              Full name
            </span>
            <input
              name="firstName"
              autoComplete="name"
              placeholder="Your name"
              pattern=".*\S.*"
              maxLength={100}
              required
              className="h-11 w-full rounded-lg border border-white/30 bg-[#0b1120]/40 px-2 sm:px-3 text-base text-white placeholder:text-slate-200/80 shadow-inner transition-colors focus:border-blue-400 focus:bg-[#0b1120]/70 focus:outline-none focus:ring-2 focus:ring-blue-400/40 sm:text-sm"
            />
          </label>

          <label className="block min-w-0 max-[359px]:col-span-full">
            <span className="mb-1 block text-xs font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">
              Phone number
            </span>
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              placeholder="10 digits"
              pattern="(?:\+?91[ ]?)?[0-9]{10}"
              title="Enter 10 digits, optionally preceded by +91"
              required
              className="h-11 w-full rounded-lg border border-white/30 bg-[#0b1120]/40 px-2 sm:px-3 text-base text-white placeholder:text-slate-200/80 shadow-inner transition-colors focus:border-blue-400 focus:bg-[#0b1120]/70 focus:outline-none focus:ring-2 focus:ring-blue-400/40 sm:text-sm"
            />
          </label>

          <label className="block min-w-0">
            <span className="mb-1 block text-xs font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">
              Moving from
            </span>
            <input
              name="movingFrom"
              defaultValue="Nagpur"
              pattern=".*\S.*"
              maxLength={120}
              required
              className="h-11 w-full rounded-lg border border-white/30 bg-[#0b1120]/40 px-2 sm:px-3 text-base text-white placeholder:text-slate-200/80 shadow-inner transition-colors focus:border-blue-400 focus:bg-[#0b1120]/70 focus:outline-none focus:ring-2 focus:ring-blue-400/40 sm:text-sm"
            />
          </label>

          <label className="block min-w-0">
            <span className="mb-1 block text-xs font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">
              Moving to
            </span>
            <input
              name="movingTo"
              placeholder="To city"
              pattern=".*\S.*"
              maxLength={120}
              required
              className="h-11 w-full rounded-lg border border-white/30 bg-[#0b1120]/40 px-2 sm:px-3 text-base text-white placeholder:text-slate-200/80 shadow-inner transition-colors focus:border-blue-400 focus:bg-[#0b1120]/70 focus:outline-none focus:ring-2 focus:ring-blue-400/40 sm:text-sm"
            />
          </label>

          <label className="block min-w-0 col-span-full">
            <span className="mb-1 block text-xs font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">
              Service
            </span>
            <select
              name="serviceType"
              className="h-11 w-full rounded-lg border border-white/30 bg-[#0b1120]/50 px-3 text-base text-white shadow-inner transition-colors focus:border-blue-400 focus:bg-[#0b1120]/75 focus:outline-none focus:ring-2 focus:ring-blue-400/40 sm:text-sm"
            >
              {services.map((s) => (
                <option key={s} className="bg-[#0b1120] text-white">
                  {s}
                </option>
              ))}
            </select>
          </label>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="moving-btn sm:mt-1 w-full shadow-lg shadow-blue-600/30 disabled:opacity-70 col-span-full"
          >
            {status === 'sending' ? 'Sending...' : 'Request quote'} <ArrowRight size={17} />
          </button>

          {status === 'error' && (
            <p
              role="alert"
              className="rounded-lg border border-red-400/40 bg-red-950/70 px-3 py-2 text-xs text-red-200 col-span-full"
            >
              We couldn&apos;t confirm your request. Please try again or call{' '}
              <a href="tel:+917387661300" className="font-bold underline">
                7387661300
              </a>
              .
            </p>
          )}
        </form>
      )}
    </div>
  );
}
