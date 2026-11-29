export type Currency = 'inr' | 'usd';

export function formatPrice(inr: number, usd: number, currency: Currency = 'inr'): string {
  if (currency === 'inr') {
    return `₹${inr.toLocaleString('en-IN')}`;
  }
  return `$${usd.toLocaleString('en-US')}`;
}
