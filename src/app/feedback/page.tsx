'use client';
import MobileList from '@/components/MobileList';
import ReviewMessage from '@/components/ReviewMessage';
import { useState, useEffect } from 'react';
import { Star, Send, ShieldCheck, HeartHandshake, Loader2, CheckCircle2, Phone } from 'lucide-react';
import NextImage from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import PageHero from '@/components/layout/PageHero';
import { API_BASE_URL } from '@/lib/api-config';

interface Feedback {
  _id: string;
  fullName: string;
  rating: number;
  message: string;
  createdAt: string;
  avatar?: string;
}

export default function FeedbackPage() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [loadingFeedbacks, setLoadingFeedbacks] = useState(true);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: '',
  });

  const fetchFeedbacks = async () => {
    setLoadingFeedbacks(true);
    try {
      const res = await fetch(`${API_BASE_URL}/feedback`);
      const contentType = res.headers.get('content-type');
      if (!res.ok) return;
      if (!contentType || contentType.indexOf('application/json') === -1) return;

      const data = await res.json();
      if (data.success && data.feedbacks?.length > 0) {
        setFeedbacks((prev) => {
          const newFeedbacks = data.feedbacks.filter(
            (df: Feedback) => !prev.some((p) => p._id === df._id)
          );
          return [...newFeedbacks, ...prev];
        });
      }
    } catch (error) {
      console.error('Failed to fetch feedbacks:', error);
    } finally {
      setLoadingFeedbacks(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (rating === 0) {
      setErrorMsg('Please select a star rating before submitting.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          rating,
        }),
      });

      const contentType = response.headers.get('content-type');
      if (response.ok) {
        const data = await response.json().catch(() => null);
        setSubmitted(true);
        setFormData({ fullName: '', email: '', phone: '', message: '' });
        setRating(0);

        if (data?.success && data.feedback) {
          setFeedbacks((prev) => {
            if (prev.some((p) => p._id === data.feedback._id)) return prev;
            return [data.feedback, ...prev];
          });
        } else {
          fetchFeedbacks();
        }
      } else if (contentType && contentType.indexOf('application/json') !== -1) {
        const errorData = await response.json();
        setErrorMsg(errorData?.message || 'Something went wrong. Please try again.');
      } else {
        setErrorMsg('The feedback service is temporarily unavailable. Please try again shortly.');
      }
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full sm:pb-20">
      <PageHero
        centered
        showTruckArt={false}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Feedback' }]}
        badge={
          <>
            <HeartHandshake size={14} /> We Value Your Opinion
          </>
        }
        title={
          <>
            How Was Your <span className="text-primary">Move?</span>
          </>
        }
        description="Your feedback helps us keep improving our packing, pickup, transit, and delivery standards across Nagpur and India."
      />

      <section className="mx-auto max-w-[1344px] px-5 py-7 sm:py-16 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-5 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Feedback Form */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl sm:rounded-3xl border border-white/10 bg-section p-4 shadow-2xl sm:p-10">
              {submitted ? (
                <div className="py-7 sm:py-12 text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/15 text-emerald-400">
                    <ShieldCheck size={32} />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white">Thank You!</h2>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-300">
                    We appreciate you taking the time to share your experience with Sunita Cargo Packers Movers.
                  </p>
                  <Button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    variant="outline"
                    className="mt-6 h-11 rounded-xl border-white/20 px-6 text-xs font-bold uppercase tracking-wider text-white hover:bg-white/10"
                  >
                    Submit Another Response
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                  {/* Star Rating */}
                  <div className="space-y-3 border-b border-white/10 pb-4 sm:pb-6 text-center">
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                      Rate Your Experience
                    </span>
                    <div className="flex justify-center gap-2" role="radiogroup" aria-label="Star rating">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          role="radio"
                          aria-checked={rating === star}
                          aria-label={`Rate ${star} out of 5 stars`}
                          className="rounded-lg p-1 transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary"
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => setRating(star)}
                        >
                          <Star
                            size={40}
                            className={`transition-colors ${
                              (hoverRating || rating) >= star
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-slate-600 hover:text-slate-400'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label htmlFor="fb-name" className="block text-xs font-semibold text-slate-300">
                        Full Name
                      </label>
                      <input
                        id="fb-name"
                        required
                        type="text"
                        autoComplete="name"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Enter full name"
                        className="h-12 w-full rounded-xl border border-white/15 bg-background px-4 text-sm font-medium text-white placeholder:text-slate-500 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="fb-email" className="block text-xs font-semibold text-slate-300">
                        Email Address (Optional)
                      </label>
                      <input
                        id="fb-email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@example.com"
                        className="h-12 w-full rounded-xl border border-white/15 bg-background px-4 text-sm font-medium text-white placeholder:text-slate-500 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="fb-phone" className="block text-xs font-semibold text-slate-300">
                      Phone Number
                    </label>
                    <input
                      id="fb-phone"
                      required
                      type="tel"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="h-12 w-full rounded-xl border border-white/15 bg-background px-4 text-sm font-medium text-white placeholder:text-slate-500 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="fb-message" className="block text-xs font-semibold text-slate-300">
                      Your Feedback
                    </label>
                    <textarea
                      id="fb-message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about packing quality, staff behavior, delivery timing..."
                      className="w-full resize-none rounded-xl border border-white/15 bg-background p-4 text-sm font-medium text-white placeholder:text-slate-500 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30"
                    />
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
                    className="h-12 w-full rounded-xl bg-blue-600 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 disabled:opacity-70"
                  >
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send size={16} className="mr-2" />}
                    Submit Feedback
                  </Button>
                </form>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-4 sm:space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-primary/20 bg-section p-4 sm:p-8">
              <h2 className="text-xl font-bold text-white">Why your feedback matters</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                Tell us what went well and where our team could improve packing, pickup, or delivery. Every review is read directly by our Nagpur supervisors.
              </p>
              <div className="mt-5 flex items-center gap-2.5 text-xs font-bold text-emerald-400">
                <ShieldCheck size={18} />
                <span>Private contact details are never shared</span>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-section/60 p-4 sm:p-6">
              <h3 className="text-base font-bold text-white">Need urgent help with a move?</h3>
              <p className="mt-1.5 text-sm text-slate-400">
                Speak directly with our Wadi office manager.
              </p>
              <div className="mt-4 flex flex-col gap-2.5">
                <a
                  href="tel:+917387661300"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white/5 border border-white/15 text-sm font-bold text-white hover:border-primary/50"
                >
                  <Phone size={15} className="text-primary" /> +91 7387661300
                </a>
                <Link href="/track" className="text-center text-xs font-semibold text-primary hover:underline pt-1">
                  Track your shipment &rarr;
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Display Submitted Feedback */}
        <div className="mt-8 sm:mt-16 border-t border-white/10 pt-7 sm:pt-14">
          <div className="mb-5 sm:mb-10 text-center">
            <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-3xl">
              What Our Customers Say
            </h2>
            <p className="mt-2 text-sm text-slate-400">Real feedback from recent relocations</p>
          </div>

          {loadingFeedbacks ? (
            <div className="flex items-center justify-center py-8 sm:py-16">
              <Loader2 className="animate-spin text-primary" size={36} />
            </div>
          ) : feedbacks.length > 0 ? (
            <MobileList label="reviews" className="grid grid-cols-1 items-start gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {feedbacks.map((fb) => (
                <article
                  key={fb._id}
                  className="flex h-full flex-col rounded-2xl border border-white/10 bg-section p-4 sm:p-6"
                >
                  <div className="mb-4 flex items-center gap-3.5">
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-primary/30">
                      <NextImage
                        src={
                          fb.avatar ||
                          `https://ui-avatars.com/api/?name=${encodeURIComponent(fb.fullName)}&background=1d4ed8&color=fff`
                        }
                        alt={fb.fullName}
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3 className="truncate text-sm font-bold text-white">{fb.fullName}</h3>
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      </div>
                      <p className="text-xs text-slate-400">
                        {new Date(fb.createdAt || Date.now()).toLocaleDateString('en-IN', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="mb-3 flex gap-0.5 text-yellow-400" aria-label={`${fb.rating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        size={14}
                        fill={i <= fb.rating ? 'currentColor' : 'none'}
                        className={i <= fb.rating ? '' : 'text-slate-600'}
                      />
                    ))}
                  </div>

                  <ReviewMessage message={fb.message} />
                </article>
              ))}
            </MobileList>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/15 bg-section/40 py-7 sm:py-14 text-center">
              <p className="text-sm text-slate-400">
                No customer reviews loaded yet. Be the first to share your experience above!
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
