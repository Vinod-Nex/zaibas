import lt from './lt.json';
import en from './en.json';

export type Locale = 'lt' | 'en';
export const SUPPORTED_LOCALES: Locale[] = ['lt', 'en'];
export const DEFAULT_LOCALE: Locale = 'lt';

const dictionaries = { lt, en } as const;

export type TranslationDict = typeof lt;

export function normalizeLocale(raw?: string | null): Locale {
  return raw === 'en' ? 'en' : 'lt';
}

export function getTranslations(locale?: string | null): TranslationDict {
  return dictionaries[normalizeLocale(locale)];
}

/**
 * Resolve localized URL path preserving current route while switching /lt/... <-> /en/...
 */
export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const stripped = clean.replace(/^\/(lt|en)(\/|$)/, '/');
  return stripped === '/' ? `/${targetLocale}/` : `/${targetLocale}${stripped}`;
}

export function localePath(locale: Locale, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (clean === '/') return `/${locale}/`;
  return `/${locale}${clean}`;
}

/**
 * Format EUR with Lithuanian number formatting (e.g. 3,50 EUR / 3,50 €)
 */
export function formatEurPrice(amount: number, useCode = false): string {
  const formatted = new Intl.NumberFormat('lt-LT', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
  return useCode ? `${formatted} EUR` : `${formatted} €`;
}

/**
 * Format date/time using lt-LT or en-GB locale
 */
export function formatLocalizedDateTime(date: Date | number | string, locale: Locale = 'lt'): string {
  const d = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale === 'lt' ? 'lt-LT' : 'en-GB', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
}

/**
 * Lithuanian 3-form pluralization helper:
 * - one: 1, 21, 31... (not 11) -> "1 porcija"
 * - few: 2..9, 22..29... (not 12..19) -> "2 porcijos"
 * - many: 0, 10..20, 30... -> "10 porcijų"
 */
export function pluralizeLt(n: number, one: string, few: string, many: string): string {
  const abs = Math.abs(Math.floor(n));
  const mod10 = abs % 10;
  const mod100 = abs % 100;

  if (mod10 === 1 && mod100 !== 11) return `${n} ${one}`;
  if (mod10 >= 2 && mod10 <= 9 && (mod100 < 10 || mod100 >= 20)) return `${n} ${few}`;
  return `${n} ${many}`;
}

export function formatPortions(n: number, locale: Locale): string {
  if (locale === 'en') {
    return n === 1 ? `${n} portion` : `${n} portions`;
  }
  return pluralizeLt(n, 'porcija', 'porcijos', 'porcijų');
}

export function formatOffersCount(n: number, locale: Locale): string {
  if (locale === 'en') {
    return n === 1 ? `${n} offer` : `${n} offers`;
  }
  return pluralizeLt(n, 'pasiūlymas', 'pasiūlymai', 'pasiūlymų');
}

export function formatItemsCount(n: number, locale: Locale): string {
  if (locale === 'en') {
    return n === 1 ? `${n} item` : `${n} items`;
  }
  return pluralizeLt(n, 'prekė', 'prekės', 'prekių');
}

export function formatStopsCount(n: number, locale: Locale): string {
  if (locale === 'en') {
    return n === 1 ? `${n} stop` : `${n} stops`;
  }
  return pluralizeLt(n, 'stotelė', 'stotelės', 'stotelių');
}
