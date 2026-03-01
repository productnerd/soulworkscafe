const currencySymbols: Record<string, string> = {
  USD: '$',
  EUR: '\u20AC',
  GBP: '\u00A3',
}

export function formatPrice(cents: number, currency = 'USD'): string {
  const symbol = currencySymbols[currency] ?? '$'
  return `${symbol}${(cents / 100).toFixed(2)}`
}
