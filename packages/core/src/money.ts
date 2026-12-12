import type { CurrencyCode } from './types.ts';

/** NPR per one unit. Nepal Rastra Bank reference rates, 11 Dec 2026. Static: replace with a rates service. */
export const RATES: Record<CurrencyCode, number> = { NPR: 1, USD: 148.7, GBP: 193, EUR: 161.6, INR: 1.6 };
export const RATES_AS_OF = '11 Dec 2026';
export const CURRENCIES: { code: CurrencyCode; label: string; sign: string }[] = [
  { code: 'NPR', label: 'Rs NPR', sign: 'Rs ' }, { code: 'USD', label: '$ USD', sign: '$' },
  { code: 'GBP', label: '£ GBP', sign: '£' }, { code: 'EUR', label: '€ EUR', sign: '€' }, { code: 'INR', label: '₹ INR', sign: '₹' },
];

export function convert(npr: number, to: CurrencyCode): number { return npr / RATES[to]; }

export function formatMoney(npr: number, to: CurrencyCode = 'NPR'): string {
  const sign = CURRENCIES.find(c => c.code === to)!.sign;
  const v = convert(npr, to);
  const whole = to === 'NPR' || to === 'INR';
  return sign + (whole ? Math.round(v).toLocaleString('en') : v.toFixed(2));
}
