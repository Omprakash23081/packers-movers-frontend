'use client';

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
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="mb-8 text-3xl font-bold">Customer feedback</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {reviews.map(review => (
          <figure key={review._id} className="rounded-2xl border border-border bg-section p-6">
            <blockquote className="break-words">{review.message}</blockquote>
            <figcaption className="mt-4 text-muted-foreground">{review.fullName} / {review.rating}/5</figcaption>
          </figure>
        ))}
      </div>
      <Link className="mt-6 inline-block text-primary underline" href="/feedback">Read more or share feedback</Link>
    </section>
  );
}
