import { Currency } from '../types.ts';

export const currencies: Currency[] = [
  { code: 'USD', symbol: '$', rateToUSD: 1 },
  { code: 'EUR', symbol: '€', rateToUSD: 0.92 },
  { code: 'GBP', symbol: '£', rateToUSD: 0.79 },
  { code: 'AUD', symbol: 'A$', rateToUSD: 1.52 },
  { code: 'INR', symbol: '₹', rateToUSD: 86.5 },
  { code: 'NPR', symbol: 'Rs', rateToUSD: 138.5 },
];
