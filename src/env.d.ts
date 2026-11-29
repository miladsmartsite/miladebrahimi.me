/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Public Google Analytics 4 measurement id ("G-…"), not a secret.
   * Overrides ANALYTICS.gaMeasurementId in src/lib/site.ts when set (see Analytics.astro). */
  readonly PUBLIC_GA_MEASUREMENT_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Window {
  /** Present only when Google Analytics is configured and the page is on the real domain. */
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
}
