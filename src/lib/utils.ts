/**
 * Utility functions for Zaibas marketplace
 */

export function formatPrice(priceInEur: number): string {
  return new Intl.NumberFormat('lt-LT', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(priceInEur);
}

export function calculateSavings(originalPrice: number, discountedPrice: number): number {
  return Math.max(0, originalPrice - discountedPrice);
}

export function calculateDiscountPercent(originalPrice: number, discountedPrice: number): number {
  if (originalPrice <= 0) return 0;
  return Math.round(((originalPrice - discountedPrice) / originalPrice) * 100);
}

export function formatTimeLeft(expiryDateStr: string): string {
  const target = new Date(expiryDateStr).getTime();
  const now = new Date().getTime();
  const diffMs = target - now;

  if (diffMs <= 0) return 'Pasibaigė';

  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const hours = Math.floor(diffMinutes / 60);
  const minutes = diffMinutes % 60;

  if (hours > 0) {
    return `${hours} val. ${minutes} min.`;
  }
  return `${minutes} min.`;
}
