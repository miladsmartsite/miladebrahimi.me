/**
 * How dates are written in each language (roadmap 47). Persian pages use the
 * Persian (solar hijri) calendar that Persian readers use day to day; Arabic
 * pages use the Gregorian calendar with Arabic-Indic digits; English uses
 * the Gregorian calendar. To show Gregorian dates on Persian pages instead,
 * change fa to 'fa-IR-u-ca-gregory'. Used by articles, the resume, the
 * 40-day plan and the Balance Wheel image.
 */
import type { Lang } from './locales';

export const DATE_LOCALE: Record<Lang, string> = {
  en: 'en-GB',
  fa: 'fa-IR-u-ca-persian',
  ar: 'ar-OM-u-ca-gregory-nu-arab',
};
