'use client';

import { useId, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Loader2, CheckCircle, ShieldCheck } from 'lucide-react';
import { API_BASE_URL } from '@/lib/api-config';

interface NagpurQuoteFormProps {
  originCity?: string;
  serviceType?: string;
  buttonLabel?: string;
}

export default function NagpurQuoteForm({
  originCity = 'Nagpur',
  serviceType = 'Nagpur Inquiry',
  buttonLabel = 'Request Free Quote',
}: NagpurQuoteFormProps) {
  const uid = useId();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    movingTo: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const response = await fetch(`${API_BASE_URL}/quotes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: formData.fullName.trim(),
          lastName: '',
          phone: formData.phone.trim(),
          movingFrom: originCity,
          movingTo: formData.movingTo.trim() || 'Not Specified',
          serviceType,
          message: `Requested from ${serviceType} (${originCity})`,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ fullName: '', phone: '', movingTo: '' });
      } else {
        const errorData = await response.json().catch(() => null);
        setErrorMsg(errorData?.message || 'Something went wrong. Please call +91 7387661300.');
      }
    } catch {
      setErrorMsg('Unable to reach the server right now. Please try again or call +91 7387661300.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="space-y-4 py-6 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/15">
          <CheckCircle size={28} className="text-emerald-400" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Quote Request Sent</h3>
          <p className="mt-1.5 text-sm text-slate-300">
            Our {originCity} team will contact you shortly with your estimate.
          </p>
        </div>
        <Button
          type="button"
          onClick={() => setSubmitted(false)}
          variant="outline"
          className="mt-2 h-10 rounded-lg border-white/20 px-5 text-xs font-semibold text-white hover:bg-white/10"
        >
          Submit Another Request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <label htmlFor={`${uid}-name`} className="block text-xs font-semibold text-slate-300">
          Full Name
        </label>
        <input
          id={`${uid}-name`}
          required
          type="text"
          autoComplete="name"
          value={formData.fullName}
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          className="h-12 w-full rounded-xl border border-white/15 bg-background px-4 text-sm font-medium text-white placeholder:text-slate-500 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          placeholder="Your full name"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`${uid}-phone`} className="block text-xs font-semibold text-slate-300">
          Phone Number
        </label>
        <input
          id={`${uid}-phone`}
          required
          type="tel"
          autoComplete="tel"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          className="h-12 w-full rounded-xl border border-white/15 bg-background px-4 text-sm font-medium text-white placeholder:text-slate-500 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          placeholder="+91 98765 43210"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`${uid}-to`} className="block text-xs font-semibold text-slate-300">
          Moving To (Area / City)
        </label>
        <input
          id={`${uid}-to`}
          required
          type="text"
          value={formData.movingTo}
          onChange={(e) => setFormData({ ...formData, movingTo: e.target.value })}
          className="h-12 w-full rounded-xl border border-white/15 bg-background px-4 text-sm font-medium text-white placeholder:text-slate-500 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          placeholder="e.g. Pune, Dharampeth, Mumbai"
        />
      </div>

      {errorMsg && (
        <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-300">
          {errorMsg}
        </p>
      )}

      <Button
        type="submit"
        disabled={loading}
        className="mt-1 h-12 w-full rounded-xl bg-blue-600 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 disabled:opacity-70"
      >
        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
        {buttonLabel}
      </Button>

      <p className="flex items-center justify-center gap-1.5 pt-1 text-[11px] font-medium text-slate-400">
        <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
        No spam &middot; Direct quote from our Wadi team
      </p>
    </form>
  );
}
