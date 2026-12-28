'use client';
import OfficeMap, { officeAddress, directions } from '@/components/OfficeMap';
import { useState } from 'react';
import { MapPin, Phone, Mail, Loader2, CheckCircle, Clock, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import PageHero from '@/components/layout/PageHero';
import { API_BASE_URL } from '@/lib/api-config';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: '',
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
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          firstName: formData.fullName.trim(),
          lastName: '',
          movingFrom: 'Contact Page',
          movingTo: 'Contact Page',
          serviceType: 'Inquiry',
          message: formData.message.trim() || 'General Inquiry via Contact Page',
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ fullName: '', email: '', phone: '', message: '' });
      } else {
        const errorData = await response.json().catch(() => null);
        setErrorMsg(errorData?.message || 'Something went wrong. Please call +91 7387661300.');
      }
    } catch {
      setErrorMsg('Failed to connect to the server. Please try again or call +91 7387661300.');
    } finally {
      setLoading(false);
    }
  };

  const contactItems = [
    {
      icon: MapPin,
      title: 'Head Office (Nagpur)',
      detail: officeAddress,
      href: directions,
    },
    {
      icon: Phone,
      title: '24/7 Helpline',
      detail: '+91 7387661300',
      href: 'tel:+917387661300',
    },
    {
      icon: Mail,
      title: 'Email Address',
      detail: 'info.sunitacargopackersmovers@gmail.com',
      href: 'mailto:info.sunitacargopackersmovers@gmail.com',
    },
    {
      icon: Clock,
      title: 'Working Hours',
      detail: 'Open 24 Hours, 7 Days a Week (Survey by appointment)',
    },
  ];

  return (
    <div className="w-full sm:pb-20">
      <PageHero
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
        badge={
          <>
            <Phone size={14} /> 24/7 Relocation Support
          </>
        }
        title={
          <>
            Get in <span className="text-primary">Touch</span>
          </>
        }
        description="Drop us a message or call our Wadi, Nagpur office for a free pre-move survey, written quote, or shipment support."
        actions={
          <>
            <a
              href="#contact-form"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-7 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-700 max-sm:px-4 max-sm:text-center"
            >
              Send a Message
            </a>
            <a
              href="tel:+917387661300"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-bold text-white transition-colors hover:border-primary/50 hover:bg-white/10 max-sm:px-4 max-sm:text-center"
            >
              <Phone size={16} className="text-primary" /> Call +91 7387661300
            </a>
          </>
        }
      />

      <section className="mx-auto max-w-[1344px] px-5 py-7 sm:py-16 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contact Details */}
          <div id="contact-details" className="space-y-4 sm:space-y-6 lg:col-span-5">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-3xl">
                Contact Information
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">
                Reach out for house shifting, office relocation, vehicle transport, or updates on an active shipment.
              </p>
            </div>

            <div className="space-y-4">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const inner = (
                  <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-section p-4 sm:p-5 transition-colors hover:border-primary/50">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                      <Icon size={20} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        {item.title}
                      </h3>
                      <p className="mt-1 break-words text-sm font-semibold leading-relaxed text-white sm:text-base">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a key={item.title} href={item.href} className="block">
                    {inner}
                  </a>
                ) : (
                  <div key={item.title}>{inner}</div>
                );
              })}
            </div>
            <OfficeMap compact />
          </div>

          {/* Contact Form */}
          <div id="contact-form" className="scroll-mt-28 lg:col-span-7">
            <div className="rounded-2xl sm:rounded-3xl border border-white/10 bg-section p-4 shadow-2xl sm:p-10">
              <h2 className="mb-2 text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                Send Us a Message
              </h2>
              <p className="mb-4 sm:mb-7 text-sm text-slate-400">
                Share your contact details and our Nagpur team will get back to you promptly.
              </p>

              {submitted ? (
                <div className="space-y-4 sm:space-y-5 py-10 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/15">
                    <CheckCircle size={32} className="text-emerald-400" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white">Message Sent!</h3>
                    <p className="mx-auto max-w-sm text-sm text-slate-300">
                      Thank you for contacting Sunita Cargo. Our Nagpur team will reach out to you soon.
                    </p>
                  </div>
                  <Button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    variant="outline"
                    className="h-11 rounded-xl border-white/20 px-6 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 grid-cols-1">
                    <div className="space-y-1.5 sm:col-span-2">
                      <label htmlFor="fullName" className="block text-xs font-semibold text-slate-300">
                        Full Name
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="h-12 w-full rounded-xl border border-white/15 bg-background px-4 text-sm font-medium text-white placeholder:text-slate-500 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="email" className="block text-xs font-semibold text-slate-300">
                        Email Address
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="h-12 w-full rounded-xl border border-white/15 bg-background px-4 text-sm font-medium text-white placeholder:text-slate-500 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="block text-xs font-semibold text-slate-300">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="h-12 w-full rounded-xl border border-white/15 bg-background px-4 text-sm font-medium text-white placeholder:text-slate-500 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30"
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <label htmlFor="message" className="block text-xs font-semibold text-slate-300">
                        Moving Details (Optional)
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        placeholder="Pickup area, destination, shifting date, home size or vehicle model..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full resize-none rounded-xl border border-white/15 bg-background p-4 text-sm font-medium text-white placeholder:text-slate-500 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30"
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs font-medium text-red-300"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <Button
                    type="submit"
                    disabled={loading}
                    className="h-12 w-full rounded-xl bg-blue-600 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-colors hover:bg-blue-700 disabled:opacity-70"
                  >
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Send Message
                  </Button>

                  <p className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
                    <ShieldCheck size={14} className="text-emerald-400" />
                    Direct response from our Wadi, Nagpur team
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
