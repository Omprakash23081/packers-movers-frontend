'use client';
import ReviewMessage from '@/components/ReviewMessage';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { API_BASE_URL } from '@/lib/api-config';

interface Review {
  _id: string;
  fullName: string;
  message: string;
  rating: number;
}

export default function ReviewsWidget() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    async function loadReviews() {
      try {
        const response = await fetch(API_BASE_URL + '/feedback', { signal: controller.signal });
        if (!response.ok) return;
        const data = await response.json();
        if (data.success && Array.isArray(data.feedbacks)) {
          setReviews(data.feedbacks.slice(0, 3));
        }
      } catch {
        // This optional section only appears when customer feedback is available.
      }
    }
    loadReviews();
    return () => controller.abort();
  }, []);

  if (!reviews.length) return null;
  return (
    <section className="mx-auto max-w-[1344px] px-5 pt-7 pb-2 sm:pt-10 sm:pb-5 lg:pt-14 lg:pb-7 lg:px-10">
      <h2 className="mb-4 text-xl sm:mb-6 font-bold sm:text-3xl">Customer feedback</h2>
      <div className="grid grid-cols-1 items-start gap-3 sm:gap-5 sm:grid-cols-2 md:grid-cols-3">
        {reviews.map(review => (
          <figure key={review._id} className="rounded-2xl border border-white/10 min-w-0 bg-section p-4 sm:p-6">
            <ReviewMessage message={review.message} />
            <figcaption className="mt-2 break-words text-xs text-slate-400 sm:mt-4 sm:text-sm">{review.fullName} / {review.rating}/5</figcaption>
          </figure>
        ))}
      </div>
      <Link className="mt-6 inline-block text-primary underline" href="/feedback">Read more or share feedback</Link>
    </section>
  );
}
