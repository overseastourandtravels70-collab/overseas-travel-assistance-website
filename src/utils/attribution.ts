export interface LeadAttribution {
  source: string;
  medium: string;
  campaign: string;
  referrer: string;
  landingPath: string;
  device: 'Mobile' | 'Tablet' | 'Desktop';
  preferredCurrency: string;
  capturedAt: string;
}

export interface UserPreferences {
  currencyCode?: string;
  region?: string;
  difficulty?: string;
  duration?: string;
}

const ATTRIBUTION_KEY = 'ota_attribution_v1';
const PREFERENCES_KEY = 'ota_preferences_v1';

function detectDevice(): 'Mobile' | 'Tablet' | 'Desktop' {
  if (typeof window === 'undefined') return 'Desktop';
  const width = window.innerWidth;
  if (width < 640) return 'Mobile';
  if (width < 1024) return 'Tablet';
  return 'Desktop';
}

function classifyReferrer(rawReferrer: string): { source: string; medium: string } {
  if (!rawReferrer) return { source: 'Direct', medium: 'direct' };
  try {
    const refUrl = new URL(rawReferrer);
    const host = refUrl.hostname.toLowerCase();
    if (typeof window !== 'undefined' && host === window.location.hostname.toLowerCase()) {
      return { source: 'Direct', medium: 'internal' };
    }
    if (host.includes('google.')) return { source: 'Google Search', medium: 'organic' };
    if (host.includes('bing.')) return { source: 'Bing Search', medium: 'organic' };
    if (host.includes('yahoo.')) return { source: 'Yahoo Search', medium: 'organic' };
    if (host.includes('facebook.') || host.includes('fb.')) return { source: 'Facebook', medium: 'social' };
    if (host.includes('instagram.')) return { source: 'Instagram', medium: 'social' };
    if (host.includes('youtube.') || host.includes('youtu.be')) return { source: 'YouTube', medium: 'social' };
    if (host.includes('wa.me') || host.includes('whatsapp.')) return { source: 'WhatsApp', medium: 'messaging' };
    return { source: host.replace(/^www\./, ''), medium: 'referral' };
  } catch {
    return { source: 'Direct', medium: 'direct' };
  }
}

export function captureAttribution(): LeadAttribution {
  const fallback: LeadAttribution = {
    source: 'Direct',
    medium: 'direct',
    campaign: '',
    referrer: '',
    landingPath: '/',
    device: 'Desktop',
    preferredCurrency: 'USD',
    capturedAt: new Date().toISOString(),
  };

  if (typeof window === 'undefined') return fallback;

  const prefs = loadUserPreferences();

  try {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get('utm_source')?.trim();
    const utmMedium = params.get('utm_medium')?.trim();
    const utmCampaign = params.get('utm_campaign')?.trim() || '';
    const hasGclid = params.has('gclid');
    const hasFbclid = params.has('fbclid');

    const existingRaw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    const hasNewCampaignParams = Boolean(utmSource || utmMedium || utmCampaign || hasGclid || hasFbclid);

    if (existingRaw && !hasNewCampaignParams) {
      const parsed = JSON.parse(existingRaw) as LeadAttribution;
      return {
        ...parsed,
        preferredCurrency: prefs.currencyCode || parsed.preferredCurrency || 'USD',
      };
    }

    const refInfo = classifyReferrer(document.referrer || '');
    const resolvedSource =
      utmSource ||
      (hasGclid ? 'Google Ads' : hasFbclid ? 'Meta Ads' : refInfo.source);
    const resolvedMedium =
      utmMedium ||
      (hasGclid || hasFbclid ? 'cpc' : refInfo.medium);

    const record: LeadAttribution = {
      source: resolvedSource,
      medium: resolvedMedium,
      campaign: utmCampaign,
      referrer: document.referrer || 'Direct',
      landingPath: `${window.location.pathname}${window.location.search}` || '/',
      device: detectDevice(),
      preferredCurrency: prefs.currencyCode || 'USD',
      capturedAt: new Date().toISOString(),
    };

    window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(record));
    return record;
  } catch {
    return fallback;
  }
}

export function getAttribution(): LeadAttribution {
  return captureAttribution();
}

export function loadUserPreferences(): UserPreferences {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(PREFERENCES_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as UserPreferences;
  } catch {
    return {};
  }
}

export function saveUserPreferences(patch: Partial<UserPreferences>): void {
  if (typeof window === 'undefined') return;
  try {
    const current = loadUserPreferences();
    const next = { ...current, ...patch };
    window.localStorage.setItem(PREFERENCES_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}
