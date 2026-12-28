'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle, Phone } from 'lucide-react';
import { API_ENDPOINTS } from '@/lib/api-config';

const services = ['House Shifting', 'Office Relocation', 'Vehicle Transport', 'Local Shifting',
  'Packing & Unpacking', 'Loading & Unloading', 'Warehouse Storage'];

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
    <section className="moving-wrap moving-contact" id="quote" aria-labelledby="quote-title">
      <div className="moving-sheet">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 id="quote-title" className="text-2xl font-bold">Get a free moving quote</h2>
          <a href="tel:+917387661300" className="flex items-center gap-2 text-sm font-semibold">
            <Phone size={16} color="#60a5fa" /> 24/7 helpline &nbsp; +91 73876 61300
          </a>
        </div>
        {status === 'sent' ? (
          <p role="status" className="flex gap-3 py-4"><CheckCircle /> Request received. Our team will call you to discuss your move.</p>
        ) : (
          <form onSubmit={submit}>
            <label>Full name<input name="firstName" autoComplete="name" placeholder="Your name" pattern=".*\S.*" maxLength={100} required /></label>
            <label>Phone number<input type="tel" name="phone" autoComplete="tel" placeholder="10-digit mobile" pattern="(?:\+?91[ ]?)?[0-9]{10}" title="Enter 10 digits, optionally preceded by +91" required /></label>
            <label>Moving from<input name="movingFrom" defaultValue="Nagpur" pattern=".*\S.*" maxLength={120} required /></label>
            <label>Moving to<input name="movingTo" placeholder="Destination city" pattern=".*\S.*" maxLength={120} required /></label>
            <label>Service<select name="serviceType">{services.map(s => <option key={s}>{s}</option>)}</select></label>
            <button disabled={status === 'sending'} className="moving-btn">
              {status === 'sending' ? 'Sending...' : 'Request quote'} <ArrowRight size={17} />
            </button>
            {status === 'error' && <p role="alert" className="col-span-full text-red-300">We couldn&apos;t confirm your request. Please try again or call <a href="tel:+917387661300" className="underline">7387661300</a>.</p>}
          </form>
        )}
      </div>
    </section>
  );
}
