declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __GA_INITIALIZED__?: boolean;
  }
}

const DEFAULT_GA_ID = 'G-T8BZFFCMHX';
const GA_MEASUREMENT_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID || DEFAULT_GA_ID).trim();
const VALID_GA_ID = /^G-[A-Z0-9]+$/i.test(GA_MEASUREMENT_ID);

let initialized = false;

/**
 * Ensures Google Analytics 4 is active using VITE_GA_MEASUREMENT_ID or the configured default.
 * Avoids injecting a duplicate gtag.js script when index.html has already loaded it.
 */
export function initAnalytics(): void {
  if (initialized || !VALID_GA_ID || typeof window === 'undefined') return;
  initialized = true;

  if (window.__GA_INITIALIZED__ && typeof window.gtag === 'function') {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.__GA_INITIALIZED__ = true;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
  document.head.appendChild(script);

  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, {
    send_page_view: true,
    anonymize_ip: true,
  });
}

export function trackEvent(eventName: string, params?: Record<string, string | number>): void {
  if (!VALID_GA_ID || typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, params || {});
}
