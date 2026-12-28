import { API_ENDPOINTS } from './api-config';

// Coalesce concurrent requests without keeping outdated prices between visits.
let pending: Promise<Response> | undefined;

export async function fetchPrices() {
  pending ??= fetch(API_ENDPOINTS.PRICING).finally(() => { pending = undefined; });
  const response = await pending;
  if (!response.ok) throw new Error('Could not load prices');
  return response.clone();
}
