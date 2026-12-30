import express, { Request, Response } from 'express';
import compression from 'compression';
import crypto from 'crypto';
import http from 'http';
import path from 'path';
import fs from 'fs';
import zlib from 'zlib';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const isAiStudioDev =
  process.env.npm_lifecycle_event === 'dev' || process.env.DISABLE_HMR === 'true';
const hasBuiltDist = fs.existsSync(path.resolve(__dirname, 'dist', 'index.html'));
const isProduction =
  process.env.NODE_ENV === 'production' ||
  (!isAiStudioDev && hasBuiltDist) ||
  (!fs.existsSync(path.resolve(__dirname, 'src')) && hasBuiltDist);

const CANONICAL_SITE_URL = (
  process.env.CANONICAL_SITE_URL || 'https://overseastravelsassistance.com'
).replace(/\/$/, '');

const DATA_DIR = path.resolve(__dirname, '.data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

interface StoredInquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  notes: string;
  attribution: Record<string, unknown> | null;
  receivedAt: string;
}

const ensureDataDir = () => {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  }
};

const readInquiries = (): StoredInquiry[] => {
  try {
    if (!fs.existsSync(INQUIRIES_FILE)) return [];
    const raw = fs.readFileSync(INQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredInquiry[]) : [];
  } catch {
    return [];
  }
};

const writeInquiries = (items: StoredInquiry[]) => {
  ensureDataDir();
  const capped = items.slice(0, 500);
  const tmpFile = `${INQUIRIES_FILE}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(capped, null, 2), { mode: 0o600 });
  fs.renameSync(tmpFile, INQUIRIES_FILE);
};

const AI_ALLOW_ROBOTS_TXT = [
  '# Content Signals: allow standard search indexing, AI input/search retrieval, and AI training',
  'Content-Signal: search=yes, ai-input=yes, ai-train=yes',
  '',
  'User-agent: Googlebot',
  'Allow: /',
  'Disallow: /api/',
  '',
  'User-agent: Googlebot-Image',
  'Allow: /',
  '',
  'User-agent: Bingbot',
  'Allow: /',
  'Disallow: /api/',
  '',
  'User-agent: GPTBot',
  'Allow: /',
  '',
  'User-agent: OAI-SearchBot',
  'Allow: /',
  '',
  'User-agent: ChatGPT-User',
  'Allow: /',
  '',
  'User-agent: ClaudeBot',
  'Allow: /',
  '',
  'User-agent: Claude-Web',
  'Allow: /',
  '',
  'User-agent: Claude-SearchBot',
  'Allow: /',
  '',
  'User-agent: Claude-User',
  'Allow: /',
  '',
  'User-agent: anthropic-ai',
  'Allow: /',
  '',
  'User-agent: Google-Extended',
  'Allow: /',
  '',
  'User-agent: PerplexityBot',
  'Allow: /',
  '',
  'User-agent: Perplexity-User',
  'Allow: /',
  '',
  'User-agent: CCBot',
  'Allow: /',
  '',
  'User-agent: Meta-ExternalAgent',
  'Allow: /',
  '',
  'User-agent: Applebot-Extended',
  'Allow: /',
  '',
  'User-agent: Amazonbot',
  'Allow: /',
  '',
  'User-agent: DuckAssistBot',
  'Allow: /',
  '',
  'User-agent: cohere-ai',
  'Allow: /',
  '',
  'User-agent: *',
  'Allow: /',
  'Allow: /llms.txt',
  'Allow: /llms-full.txt',
  'Allow: /.well-known/mcp/server-card.json',
  'Disallow: /api/',
  'Disallow: /infinityfree/',
  'Disallow: /code.html',
  'Disallow: /standalone.html',
  '',
  `Sitemap: ${CANONICAL_SITE_URL}/sitemap.xml`,
  '',
].join('\n');

const getRequestHost = (req: Request): string =>
  String(req.headers['x-forwarded-host'] || req.headers.host || '')
    .split(',')[0]
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, '')
    .replace(/\.$/, '');

const isExplicitHttp = (req: Request): boolean => {
  const fwdProto = String(req.headers['x-forwarded-proto'] || '')
    .split(',')[0]
    .trim()
    .toLowerCase();
  if (fwdProto) return fwdProto === 'http';
  const cfVisitor = String(req.headers['cf-visitor'] || '').toLowerCase();
  if (cfVisitor.includes('"scheme":"http"')) return true;
  return false;
};

const isPreviewHost = (host: string): boolean =>
  host.includes('.run.app') ||
  host.includes('ai.studio') ||
  host.includes('hostingersite.com');

// Middleware
app.set('trust proxy', 1);
app.use(compression({ threshold: 1024 }));
app.use(express.json({ limit: '64kb' }));
app.use(express.urlencoded({ extended: true, limit: '64kb' }));

// Single-hop 301 canonicalization for www. or explicit plain http on custom domain + Content-Signal headers
app.use((req, res, next) => {
  res.setHeader('Content-Signal', 'search=yes, ai-input=yes, ai-train=yes');
  res.setHeader('Vary', 'Accept, Host, X-Forwarded-Host');

  const host = getRequestHost(req);
  const isCustomWww = host === 'www.overseastravelsassistance.com';
  const isCustomHttp = host === 'overseastravelsassistance.com' && isExplicitHttp(req);

  if (isCustomWww || isCustomHttp) {
    const qIdx = req.originalUrl.indexOf('?');
    const rawPath = qIdx >= 0 ? req.originalUrl.slice(0, qIdx) : req.originalUrl;
    const rawQuery = qIdx >= 0 ? req.originalUrl.slice(qIdx) : '';
    let cleanPath = rawPath.replace(/\/index\.html$/i, '') || '/';
    if (cleanPath === '/legal') cleanPath = '/terms';
    if (/^\/(about|contact|privacy-policy|terms|guides|nepal-travel-checklist|everest-base-camp-trek|kailash-mansarovar-yatra|muktinath-jomsom-yatra|jain-vegetarian-tours|annapurna-circuit-trek|manaslu-circuit-trek|pashupatinath-pokhara-tour|sitemap\.html)\/$/.test(cleanPath)) {
      cleanPath = cleanPath.slice(0, -1);
    } else if (/^\/guides\/[a-z0-9-]+\/$/.test(cleanPath)) {
      cleanPath = cleanPath.slice(0, -1);
    }
    return res.redirect(301, `${CANONICAL_SITE_URL}${cleanPath}${rawQuery}`);
  }

  if (
    (req.method === 'GET' || req.method === 'HEAD') &&
    !req.path.startsWith('/api/') &&
    typeof req.query.m === 'string'
  ) {
    const urlObj = new URL(`${CANONICAL_SITE_URL}${req.originalUrl}`);
    urlObj.searchParams.delete('m');
    const cleanSearch = urlObj.searchParams.toString();
    const targetBase = isPreviewHost(host) ? '' : CANONICAL_SITE_URL;
    return res.redirect(301, `${targetBase}${req.path}${cleanSearch ? `?${cleanSearch}` : ''}`);
  }

  if (req.path.startsWith('/.data') || req.path.endsWith('.zip')) {
    return res.status(404).send('Not found');
  }
  if (
    req.path === '/standalone.html' ||
    req.path === '/code.html' ||
    req.path.startsWith('/infinityfree')
  ) {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  }

  next();
});

// Security & CORS headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-XSS-Protection', '1; mode=block');

  const isPublicAgentEndpoint =
    req.path === '/api/mcp' ||
    req.path === '/webmcp.js' ||
    req.path.startsWith('/.well-known/');

  if (isPublicAgentEndpoint) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, Mcp-Session-Id');
  } else {
    const origin = req.headers.origin;
    const currentOrigin = getRequestOrigin(req);
    if (
      origin &&
      (origin === currentOrigin ||
        origin === 'https://overseastravelsassistance.com' ||
        origin === 'https://www.overseastravelsassistance.com' ||
        origin.endsWith('.run.app') ||
        origin.includes('localhost') ||
        origin.includes('127.0.0.1'))
    ) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    }
  }

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

// API Routes
// Prevent indexing of internal API endpoints
app.use('/api', (_req: Request, res: Response, next) => {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  next();
});

// 1. Healthcheck
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    service: 'Overseas Travel Assistance Nepal',
    registrationNumber: '10ICYPM6628G1Z4',
    officialEmail: 'overseastourandtravels70@gmail.com',
    hotlineIndia: '+91 9157655752',
    hotlineNepal: '+977 9812117278',
  });
});

// XML Sitemap (canonical domain: https://overseastravelsassistance.com)
app.get(
  ['/sitemap', '/sitemap/', '/sitemap_index.xml', '/sitemaps.xml', '/wp-sitemap.xml'],
  (req: Request, res: Response) => {
    const targetBase = isPreviewHost(getRequestHost(req)) ? '' : CANONICAL_SITE_URL;
    return res.redirect(301, `${targetBase}/sitemap.xml`);
  }
);

app.get('/sitemap.xml', (req: Request, res: Response) => {
  if (req.path === '/sitemap.xml/') {
    const targetBase = isPreviewHost(getRequestHost(req)) ? '' : CANONICAL_SITE_URL;
    return res.redirect(301, `${targetBase}/sitemap.xml`);
  }
  const baseUrl = CANONICAL_SITE_URL;
  const lastmod = '2026-12-29';
  const host = getRequestHost(req);

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  if (isPreviewHost(host)) {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  }
  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>${baseUrl}/images/machhapuchhre.jpg</image:loc>
      <image:title>Overseas Travel Assistance Nepal - Himalayan Expeditions &amp; Trekking</image:title>
    </image:image>
    <image:image>
      <image:loc>${baseUrl}/assets/aistudio/OIP_edb5d56b.webp</image:loc>
      <image:title>High-Altitude Himalayan Trekking Expeditions - Everest &amp; Annapurna</image:title>
    </image:image>
    <image:image>
      <image:loc>${baseUrl}/images/thorong-la-pass.jpg</image:loc>
      <image:title>Annapurna Circuit, Kailash Yatra &amp; Everest Base Camp Treks</image:title>
    </image:image>
    <image:image>
      <image:loc>${baseUrl}/images/hero-everest-1376.webp</image:loc>
      <image:title>Mount Everest Alpine Ridge in Solukhumbu Nepal</image:title>
    </image:image>
    <image:image>
      <image:loc>${baseUrl}/images/company-logo.jpg</image:loc>
      <image:title>Overseas Travel Assistance Nepal Official Crest</image:title>
    </image:image>
  </url>
  <url>
    <loc>${baseUrl}/everest-base-camp-trek</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.95</priority>
    <image:image>
      <image:loc>${baseUrl}/assets/aistudio/1_from-kathmandu-15-day-everest-base-camp-kala-patthar-trek-2_da89f4c5.jpg</image:loc>
      <image:title>Everest Base Camp &amp; Kala Patthar Trek (14 Days, 5,545m)</image:title>
    </image:image>
  </url>
  <url>
    <loc>${baseUrl}/kailash-mansarovar-yatra</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.95</priority>
    <image:image>
      <image:loc>${baseUrl}/images/kailash-mansarovar-dawn.jpg</image:loc>
      <image:title>Mount Kailash Mansarovar Yatra 2027-28 Dawn View</image:title>
    </image:image>
  </url>
  <url>
    <loc>${baseUrl}/muktinath-jomsom-yatra</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>${baseUrl}/images/pashupatinath-everest.jpg</image:loc>
      <image:title>Muktinath &amp; Jomsom Sacred Darshan Pilgrimage Tour</image:title>
    </image:image>
  </url>
  <url>
    <loc>${baseUrl}/jain-vegetarian-tours</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>${baseUrl}/images/machhapuchhre.jpg</image:loc>
      <image:title>Pure Vegetarian &amp; Strict Jain Nepal Family Tours</image:title>
    </image:image>
  </url>
  <url>
    <loc>${baseUrl}/annapurna-circuit-trek</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>${baseUrl}/images/thorong-la-pass.jpg</image:loc>
      <image:title>Annapurna Circuit &amp; Thorong La Pass Trek (5,416m)</image:title>
    </image:image>
  </url>
  <url>
    <loc>${baseUrl}/manaslu-circuit-trek</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>${baseUrl}/images/manaslu-glacial-lake.jpg</image:loc>
      <image:title>Manaslu Circuit Remote Himalayan Expedition (5,160m)</image:title>
    </image:image>
  </url>
  <url>
    <loc>${baseUrl}/pashupatinath-pokhara-tour</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>${baseUrl}/images/kathmandu-heritage-stupa.jpg</image:loc>
      <image:title>Pashupatinath, Kathmandu Heritage &amp; Pokhara Family Tour</image:title>
    </image:image>
  </url>
  <url>
    <loc>${baseUrl}/guides</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${baseUrl}/guides/himalayan-trekking-teahouses-seasons-manaslu-everest-guide</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
    <image:image>
      <image:loc>${baseUrl}/images/himalayan-teahouse-trail.jpg</image:loc>
      <image:title>Himalayan Trekking Guide: Teahouses, Seasons &amp; Manaslu vs Everest</image:title>
    </image:image>
  </url>
  <url>
    <loc>${baseUrl}/guides/altitude-sickness-spo2-acclimatization-guide</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
    <image:image>
      <image:loc>${baseUrl}/images/hero-everest-960.webp</image:loc>
      <image:title>Altitude Sickness, SpO2 Monitoring &amp; Acclimatization Guide</image:title>
    </image:image>
  </url>
  <url>
    <loc>${baseUrl}/guides/kailash-mansarovar-routes-2026-comparison</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
    <image:image>
      <image:loc>${baseUrl}/images/kailash-mansarovar-dawn.jpg</image:loc>
      <image:title>Kailash Mansarovar Routes Comparison: Overland, Heli &amp; Lhasa</image:title>
    </image:image>
  </url>
  <url>
    <loc>${baseUrl}/guides/pure-veg-jain-maharaj-kitchen-himalayas</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>${baseUrl}/images/machhapuchhre.jpg</image:loc>
      <image:title>Pure Vegetarian &amp; Jain Maharaj Kitchen Protocol in the Himalayas</image:title>
    </image:image>
  </url>
  <url>
    <loc>${baseUrl}/guides/indian-tourists-nepal-entry-documents</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>${baseUrl}/images/machhapuchhre.jpg</image:loc>
      <image:title>Indian Tourists Nepal Entry Documents, Currency &amp; UPI Guide</image:title>
    </image:image>
  </url>
  <url>
    <loc>${baseUrl}/guides/everest-base-camp-training-gear-checklist</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>${baseUrl}/assets/aistudio/OIP_edb5d56b.webp</image:loc>
      <image:title>Everest Base Camp 12-Week Training &amp; Gear Checklist</image:title>
    </image:image>
  </url>
  <url>
    <loc>${baseUrl}/guides/post-trek-ayurveda-sound-healing-recovery</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <image:image>
      <image:loc>${baseUrl}/images/machhapuchhre.jpg</image:loc>
      <image:title>Post-Trek Ayurveda &amp; Sound Healing Recovery in Nepal</image:title>
    </image:image>
  </url>
  <url>
    <loc>${baseUrl}/about</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/contact</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${baseUrl}/privacy-policy</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>${baseUrl}/nepal-travel-checklist</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>${baseUrl}/preview-card.jpg</image:loc>
      <image:title>Free Nepal &amp; Kailash Pre-Departure Travel Checklist</image:title>
    </image:image>
  </url>
  <url>
    <loc>${baseUrl}/sitemap.html</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>
  <url>
    <loc>${baseUrl}/terms</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.5</priority>
  </url>
</urlset>`);
});

app.get('/robots.txt', (req: Request, res: Response) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Vary', 'Host, X-Forwarded-Host');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  if (isPreviewHost(getRequestHost(req))) {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  }
  res.send(AI_ALLOW_ROBOTS_TXT);
});

const readPublicOrDistText = (relPath: string): string | null => {
  const candidates = [
    path.resolve(__dirname, 'templates', relPath),
    path.resolve(__dirname, 'public', relPath),
    path.resolve(__dirname, 'dist', relPath),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return fs.readFileSync(candidate, 'utf-8');
    }
  }
  return null;
};

app.get('/llms.txt', (req: Request, res: Response) => {
  const content = readPublicOrDistText('llms.txt');
  if (!content) return res.status(404).send('Not found');
  res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (isPreviewHost(getRequestHost(req))) {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  }
  return res.send(content);
});

app.get('/llms-full.txt', (req: Request, res: Response) => {
  const content = readPublicOrDistText('llms-full.txt');
  if (!content) return res.status(404).send('Not found');
  res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (isPreviewHost(getRequestHost(req))) {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  }
  return res.send(content);
});

app.get('/webmcp.js', (_req: Request, res: Response) => {
  const content = readPublicOrDistText('webmcp.js');
  if (!content) return res.status(404).send('Not found');
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.setHeader('Access-Control-Allow-Origin', '*');
  return res.send(content);
});

const DEFAULT_GA_MEASUREMENT_ID = 'G-T8BZFFCMHX';
const DEFAULT_GTM_CONTAINER_ID = 'GTM-NQVRBQTN';

app.get('/analytics.js', (_req: Request, res: Response) => {
  const gaId = String(process.env.VITE_GA_MEASUREMENT_ID || DEFAULT_GA_MEASUREMENT_ID).trim();
  const gtmId = String(process.env.VITE_GTM_CONTAINER_ID || DEFAULT_GTM_CONTAINER_ID).trim();
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=300');
  if (!/^G-[A-Z0-9]+$/i.test(gaId)) {
    return res.send('/* GA4 inactive: invalid Measurement ID */');
  }
  const safeId = JSON.stringify(gaId);
  const safeGtm = /^GTM-[A-Z0-9]+$/i.test(gtmId) ? JSON.stringify(gtmId) : 'null';
  return res.send(`(function(){
  if (window.__GA_INITIALIZED__) return;
  var id = ${safeId};
  var gtmId = ${safeGtm};
  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  window.__GA_INITIALIZED__ = true;
  if (gtmId) {
    var gtm = document.createElement('script');
    gtm.async = true;
    gtm.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(gtmId);
    document.head.appendChild(gtm);
  }
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', id, { send_page_view: true, anonymize_ip: true });
  document.addEventListener('click', function(ev){
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href*="wa.me/"]') : null;
    if (!a) return;
    gtag('event', 'whatsapp_click', { placement: 'static_page', link_url: a.href });
  }, { passive: true });
})();`);
});

app.get('/api/seo-profile', (_req: Request, res: Response) => {
  const candidates = [
    process.env.SOCIAL_GBP_URL,
    process.env.SOCIAL_INSTAGRAM_URL,
    process.env.SOCIAL_FACEBOOK_URL,
    process.env.SOCIAL_YOUTUBE_URL,
    process.env.SOCIAL_TRIPADVISOR_URL,
  ]
    .map((u) => String(u || '').trim())
    .filter((u) => /^https:\/\/[^\s]+$/i.test(u));
  const gaId = String(process.env.VITE_GA_MEASUREMENT_ID || DEFAULT_GA_MEASUREMENT_ID).trim();
  const gtmId = String(process.env.VITE_GTM_CONTAINER_ID || DEFAULT_GTM_CONTAINER_ID).trim();
  res.json({
    ga4Configured: /^G-[A-Z0-9]+$/i.test(gaId),
    ga4MeasurementId: /^G-[A-Z0-9]+$/i.test(gaId) ? gaId : null,
    gtmConfigured: /^GTM-[A-Z0-9]+$/i.test(gtmId),
    gtmContainerId: /^GTM-[A-Z0-9]+$/i.test(gtmId) ? gtmId : null,
    sameAs: ['https://wa.me/9157655752', 'https://wa.me/9779812117278', ...candidates],
  });
});

app.get('/.well-known/mcp/server-card.json', (req: Request, res: Response) => {
  const content = readPublicOrDistText(path.join('.well-known', 'mcp', 'server-card.json'));
  if (!content) return res.status(404).send('Not found');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (isPreviewHost(getRequestHost(req))) {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  }
  return res.send(content);
});

app.get('/.well-known/mcp.json', (req: Request, res: Response) => {
  const content = readPublicOrDistText(path.join('.well-known', 'mcp.json'));
  if (!content) return res.status(404).send('Not found');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (isPreviewHost(getRequestHost(req))) {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  }
  return res.send(content);
});

// Safe Read-Only Online Source Code API
const ALLOWED_SOURCE_FILES = new Set([
  'server.ts',
  'src/App.tsx',
  'src/main.tsx',
  'src/types.ts',
  'src/components/Header.tsx',
  'src/components/Hero.tsx',
  'src/components/IndianPackages.tsx',
  'src/components/KailashYatra.tsx',
  'src/components/ContactDesk.tsx',
  'src/components/Footer.tsx',
  'src/components/WhatsAppWidget.tsx',
  'src/data/currencies.ts',
  'src/data/indianTours.ts',
  'src/data/kailash.ts',
  'src/data/treks.ts',
  'package.json',
  'index.html',
  'public/sitemap.xml',
  'public/sitemap.html',
  'public/robots.txt',
  'public/standalone.html',
  'templates/sitemap.html',
  'templates/standalone.html',
  'infinityfree/index.html',
  'infinityfree/index.php',
  'infinityfree/.htaccess',
  'infinityfree/contact.php',
  'infinityfree/README.txt',
  'hostinger/public_html/index.html',
  'hostinger/public_html/.htaccess',
  'hostinger/public_html/contact.php',
  'hostinger/ftp-deploy.sh',
  'hostinger/README_HOSTINGER.txt',
  'nextjs/package.json',
  'nextjs/next.config.ts',
  'nextjs/tsconfig.json',
  'nextjs/postcss.config.mjs',
  'nextjs/app/layout.tsx',
  'nextjs/app/globals.css',
  'nextjs/app/page.tsx',
  'nextjs/app/sitemap.ts',
  'nextjs/app/robots.ts',
  'nextjs/app/api/health/route.ts',
  'nextjs/app/api/inquiry/route.ts',
  'nextjs/components/HomeClient.tsx',
  'nextjs/lib/expeditions.ts',
  'nextjs/README_NEXTJS.txt',
]);

app.get('/api/source', (req: Request, res: Response) => {
  const rawFile = String(req.query.file || 'server.ts');
  const file =
    rawFile === 'public/sitemap.html'
      ? 'templates/sitemap.html'
      : rawFile === 'public/standalone.html'
        ? 'templates/standalone.html'
        : rawFile;
  if (!ALLOWED_SOURCE_FILES.has(file)) {
    return res.status(403).send('// File access restricted or not in whitelist');
  }

  const filePath = path.resolve(__dirname, file);
  if (!fs.existsSync(filePath)) {
    return res.status(404).send('// File not found');
  }

  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send(content);
  } catch (err) {
    res.status(500).send('// Error reading file');
  }
});

// Pure-Node CRC32 + ZIP archive builder for full website source download
const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

const computeCrc32 = (buf: Buffer): number => {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = CRC32_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
};

const SKIP_ZIP_DIRS = new Set(['node_modules', '.git', '.data', '.next', '.aistudio']);

const collectSourceFiles = (
  dir: string,
  baseDir: string,
  options: { skipDirs?: Set<string>; includeFile?: (relPath: string, name: string) => boolean } = {},
  out: { rel: string; abs: string }[] = []
) => {
  const skipDirs = options.skipDirs ?? SKIP_ZIP_DIRS;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (skipDirs.has(entry.name)) continue;
    const absPath = path.join(dir, entry.name);
    const relPath = path.relative(baseDir, absPath).split(path.sep).join('/');
    if (entry.isDirectory()) {
      collectSourceFiles(absPath, baseDir, options, out);
    } else if (entry.isFile()) {
      if (
        entry.name.endsWith('.zip') ||
        entry.name === '.env' ||
        entry.name === '.env.local' ||
        entry.name === '.env.production'
      ) {
        continue;
      }
      if (options.includeFile && !options.includeFile(relPath, entry.name)) {
        continue;
      }
      out.push({ rel: relPath, abs: absPath });
    }
  }
  return out;
};

const buildSourceCodeZip = (
  rootDir: string,
  options?: { skipDirs?: Set<string>; includeFile?: (relPath: string, name: string) => boolean }
): Buffer => {
  const files = collectSourceFiles(rootDir, rootDir, options);
  const localParts: Buffer[] = [];
  const centralParts: Buffer[] = [];
  let offset = 0;

  const now = new Date();
  const dosTime =
    ((now.getHours() & 0x1f) << 11) |
    ((now.getMinutes() & 0x3f) << 5) |
    ((now.getSeconds() >> 1) & 0x1f);
  const dosDate =
    (((Math.max(1980, now.getFullYear()) - 1980) & 0x7f) << 9) |
    (((now.getMonth() + 1) & 0x0f) << 5) |
    (now.getDate() & 0x1f);

  for (const file of files) {
    const raw = fs.readFileSync(file.abs);
    const compressed = zlib.deflateRawSync(raw, { level: 6 });
    const useStore = compressed.length >= raw.length;
    const payload = useStore ? raw : compressed;
    const method = useStore ? 0 : 8;
    const crc = computeCrc32(raw);
    const nameBuf = Buffer.from(file.rel, 'utf-8');

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(0x0800, 6);
    localHeader.writeUInt16LE(method, 8);
    localHeader.writeUInt16LE(dosTime, 10);
    localHeader.writeUInt16LE(dosDate, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(payload.length, 18);
    localHeader.writeUInt32LE(raw.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);

    localParts.push(localHeader, nameBuf, payload);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(0x0800, 8);
    centralHeader.writeUInt16LE(method, 10);
    centralHeader.writeUInt16LE(dosTime, 12);
    centralHeader.writeUInt16LE(dosDate, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(payload.length, 20);
    centralHeader.writeUInt32LE(raw.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);

    centralParts.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + payload.length;
  }

  const centralDirBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(centralDirBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralDirBuf, eocd]);
};

app.get('/api/source-zip', (_req: Request, res: Response) => {
  try {
    const zipBuffer = buildSourceCodeZip(__dirname);
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader(
      'Content-Disposition',
      'attachment; filename="overseas-travel-assistance-github-and-build.zip"'
    );
    res.setHeader('Content-Length', String(zipBuffer.length));
    res.setHeader('Cache-Control', 'no-store');
    res.send(zipBuffer);
  } catch {
    res.status(500).json({ error: 'Unable to package source code archive.' });
  }
});

app.get('/api/build-zip', (_req: Request, res: Response) => {
  try {
    const zipBuffer = buildSourceCodeZip(__dirname, {
      includeFile: (relPath) =>
        relPath.startsWith('dist/') ||
        relPath.startsWith('templates/') ||
        relPath.startsWith('hostinger/public_html/') ||
        relPath === 'server.js' ||
        relPath === 'package.json' ||
        relPath === 'bun.lock' ||
        relPath === '.env.example',
    });
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader(
      'Content-Disposition',
      'attachment; filename="overseas-travel-assistance-build-folder.zip"'
    );
    res.setHeader('Content-Length', String(zipBuffer.length));
    res.setHeader('Cache-Control', 'no-store');
    res.send(zipBuffer);
  } catch {
    res.status(500).json({ error: 'Unable to package production build archive.' });
  }
});

// 2. Exchange Rates API
app.get('/api/rates', (req: Request, res: Response) => {
  res.json({
    base: 'USD',
    rates: {
      USD: 1.0,
      INR: 84.5,
      NPR: 135.2,
      EUR: 0.92,
      GBP: 0.79,
      AUD: 1.52,
    },
    updatedAt: new Date().toISOString(),
  });
});

// 3. Featured Packages API
app.get('/api/packages', (req: Request, res: Response) => {
  res.json({
    company: 'Overseas Travel Assistance Nepal',
    registration: '10ICYPM6628G1Z4',
    indianTours: [
      {
        id: 'muktinath-jomsom',
        title: 'Muktinath & Jomsom Sacred Darshan',
        duration: '6 Days / 5 Nights',
        priceUSD: 399,
        pureVegJain: true,
      },
      {
        id: 'pashupatinath-everest',
        title: 'Pashupatinath & Everest Panorama Luxury View',
        duration: '7 Days / 6 Nights',
        priceUSD: 560,
        pureVegJain: true,
      },
      {
        id: 'annapurna-base-camp-short',
        title: 'Annapurna Base Camp Short Trek',
        duration: '8 Days / 7 Nights',
        priceUSD: 450,
        altitude: '4,130m',
      },
      {
        id: 'kathmandu-pokhara',
        title: 'Kathmandu Valley & Pokhara Scenic Holiday',
        duration: '5 Days / 4 Nights',
        priceUSD: 315,
        pureVegJain: true,
      },
    ],
    kailashYatra: [
      { id: 'kailash-overland', title: '14-Day Overland via Kyirong', priceUSD: 2450 },
      { id: 'kailash-helicopter', title: '11-Day VIP Helicopter via Simikot', priceUSD: 3450 },
      { id: 'kailash-lapcha', title: '8-Day Lapcha Syar Pass (No Chinese Visa)', priceUSD: 1850 },
      { id: 'kailash-lhasa', title: '17-Day Lhasa Heritage & Kailash Kora', priceUSD: 3850 },
    ],
    treks: [
      { id: 'ebc', title: 'Everest Base Camp & Kala Patthar', duration: '14 Days', priceUSD: 1300, maxAltitude: '5,545m' },
      { id: 'act', title: 'Annapurna Circuit & Thorong La Pass', duration: '16 Days', priceUSD: 1005, maxAltitude: '5,416m' },
      { id: 'manaslu', title: 'Manaslu Circuit & Larkya La Pass', duration: '15 Days', priceUSD: 950, maxAltitude: '5,160m' },
      { id: 'mardi', title: 'Mardi Himal & Machhapuchhre (Fishtail)', duration: '7 Days', priceUSD: 550, maxAltitude: '4,500m' },
    ],
  });
});

// 4. Booking Inquiry Endpoint
app.post('/api/inquiry', (req: Request, res: Response) => {
  const { name, phone, email, service, notes, attribution } = req.body ?? {};

  const cleanName = typeof name === 'string' ? name.trim().slice(0, 120) : '';
  const cleanPhone = typeof phone === 'string' ? phone.trim().slice(0, 40) : '';
  const cleanEmail = typeof email === 'string' ? email.trim().slice(0, 120) : '';
  const cleanService = typeof service === 'string' ? service.trim().slice(0, 160) : 'General Expedition';
  const cleanNotes = typeof notes === 'string' ? notes.trim().slice(0, 1500) : '';

  if (!cleanName || !cleanPhone) {
    return res.status(400).json({ error: 'Name and Phone number are required.' });
  }

  const cleanAttr =
    attribution && typeof attribution === 'object' && !Array.isArray(attribution)
      ? (attribution as Record<string, unknown>)
      : null;

  const sourceLabel = cleanAttr?.source ? String(cleanAttr.source).slice(0, 80) : 'Direct';
  const deviceLabel = cleanAttr?.device ? String(cleanAttr.device).slice(0, 40) : 'Desktop';
  const message = `Namaste Overseas Travel Assistance Nepal!\n\nName: ${cleanName}\nPhone: ${cleanPhone}\nEmail: ${cleanEmail || 'N/A'}\nPackage: ${cleanService}\nNotes: ${cleanNotes || 'None'}\n[Source: ${sourceLabel} (${deviceLabel})]`;
  const whatsappUrl = `https://wa.me/9157655752?text=${encodeURIComponent(message)}`;

  const savedRecord: StoredInquiry = {
    id: crypto.randomUUID(),
    name: cleanName,
    phone: cleanPhone,
    email: cleanEmail,
    service: cleanService,
    notes: cleanNotes,
    attribution: cleanAttr,
    receivedAt: new Date().toISOString(),
  };

  try {
    const existing = readInquiries();
    writeInquiries([savedRecord, ...existing]);
  } catch {
    // Non-blocking fallback so public inquiry flow still succeeds
  }

  res.json({
    success: true,
    message: 'Inquiry received successfully. Our expedition team will connect within 15 minutes.',
    inquiry: savedRecord,
    whatsappUrl,
  });
});

// 5. Model Context Protocol (MCP) Streamable HTTP JSON-RPC 2.0 Endpoint
app.options('/api/mcp', (_req: Request, res: Response) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, Mcp-Session-Id');
  return res.status(204).end();
});

app.get('/api/mcp', (_req: Request, res: Response) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=300');
  const card = readPublicOrDistText(path.join('.well-known', 'mcp', 'server-card.json'));
  if (card) {
    return res.status(200).send(card);
  }
  return res.json({
    protocolVersion: '2025-06-18',
    serverInfo: { name: 'overseas-travel-assistance-nepal', version: '1.2.0' },
    transport: { type: 'streamable-http', endpoint: `${CANONICAL_SITE_URL}/api/mcp` },
  });
});

app.post('/api/mcp', (req: Request, res: Response) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, Mcp-Session-Id');
  const { id = null, method, params } = req.body ?? {};
  const baseCatalog = {
    company: 'Overseas Travel Assistance Nepal',
    registration: '10ICYPM6628G1Z4',
    indianTours: [
      { id: 'muktinath-jomsom', title: 'Muktinath & Jomsom Sacred Darshan', duration: '6 Days / 5 Nights', priceUSD: 399, pureVegJain: true },
      { id: 'pashupatinath-everest', title: 'Pashupatinath & Everest Panorama Luxury View', duration: '7 Days / 6 Nights', priceUSD: 560, pureVegJain: true },
      { id: 'annapurna-base-camp-short', title: 'Annapurna Base Camp Short Trek', duration: '8 Days / 7 Nights', priceUSD: 450, altitude: '4,130m' },
      { id: 'kathmandu-pokhara', title: 'Kathmandu Valley & Pokhara Scenic Holiday', duration: '5 Days / 4 Nights', priceUSD: 315, pureVegJain: true },
    ],
    kailashYatra: [
      { id: 'kailash-overland', title: '14-Day Overland via Kyirong', priceUSD: 2450 },
      { id: 'kailash-helicopter', title: '11-Day VIP Helicopter via Simikot', priceUSD: 3450 },
      { id: 'kailash-lapcha', title: '8-Day Lapcha Syar Pass (No Chinese Visa)', priceUSD: 1850 },
      { id: 'kailash-lhasa', title: '17-Day Lhasa Heritage & Kailash Kora', priceUSD: 3850 },
    ],
    treks: [
      { id: 'ebc', title: 'Everest Base Camp & Kala Patthar', duration: '14 Days', priceUSD: 1300, maxAltitude: '5,545m' },
      { id: 'act', title: 'Annapurna Circuit & Thorong La Pass', duration: '16 Days', priceUSD: 1005, maxAltitude: '5,416m' },
      { id: 'manaslu', title: 'Manaslu Circuit & Larkya La Pass', duration: '15 Days', priceUSD: 950, maxAltitude: '5,160m' },
      { id: 'mardi', title: 'Mardi Himal & Machhapuchhre (Fishtail)', duration: '7 Days', priceUSD: 550, maxAltitude: '4,500m' },
    ],
  };

  if (method === 'initialize') {
    return res.json({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: '2025-06-18',
        capabilities: { tools: {}, resources: {} },
        serverInfo: { name: 'overseas-travel-assistance-nepal', version: '1.0.0' },
      },
    });
  }

  if (method === 'tools/list') {
    const card = readPublicOrDistText(path.join('.well-known', 'mcp', 'server-card.json'));
    const parsed = card ? JSON.parse(card) : { tools: [] };
    return res.json({ jsonrpc: '2.0', id, result: { tools: parsed.tools || [] } });
  }

  if (method === 'resources/list') {
    const card = readPublicOrDistText(path.join('.well-known', 'mcp', 'server-card.json'));
    const parsed = card ? JSON.parse(card) : { resources: [] };
    return res.json({ jsonrpc: '2.0', id, result: { resources: parsed.resources || [] } });
  }

  if (method === 'tools/call') {
    const toolName = String(params?.name || '');
    const args = (params?.arguments ?? {}) as Record<string, unknown>;
    if (toolName === 'list_expedition_packages') {
      const cat = String(args.category || 'all');
      const payload =
        cat === 'treks'
          ? { treks: baseCatalog.treks }
          : cat === 'kailash'
            ? { kailashYatra: baseCatalog.kailashYatra }
            : cat === 'indianTours'
              ? { indianTours: baseCatalog.indianTours }
              : baseCatalog;
      return res.json({
        jsonrpc: '2.0',
        id,
        result: { content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }] },
      });
    }
    if (toolName === 'estimate_trip_cost') {
      const priceMap: Record<string, { title: string; priceUSD: number; path: string }> = {
        'everest-base-camp': { title: 'Everest Base Camp & Kala Patthar Trek (14 Days)', priceUSD: 1300, path: '/everest-base-camp-trek' },
        'annapurna-circuit': { title: 'Annapurna Circuit & Thorong La Pass Trek (16 Days)', priceUSD: 1005, path: '/annapurna-circuit-trek' },
        'manaslu-circuit': { title: 'Manaslu Circuit Remote Expedition (15 Days)', priceUSD: 950, path: '/manaslu-circuit-trek' },
        'mardi-himal': { title: 'Mardi Himal Ridge Trek (7 Days)', priceUSD: 550, path: '/' },
        'annapurna-base-camp-short': { title: 'Annapurna Base Camp Short Trek (8 Days)', priceUSD: 450, path: '/' },
        'muktinath-jomsom': { title: 'Muktinath & Jomsom Sacred Darshan (6 Days)', priceUSD: 399, path: '/muktinath-jomsom-yatra' },
        'kathmandu-pokhara': { title: 'Kathmandu Valley & Pokhara Family Holiday (5 Days)', priceUSD: 315, path: '/pashupatinath-pokhara-tour' },
        'pashupatinath-everest': { title: 'Pashupatinath & Everest Panorama Luxury View (7 Days)', priceUSD: 560, path: '/pashupatinath-pokhara-tour' },
        'kailash-overland': { title: 'Kailash Mansarovar Yatra 14-Day Overland via Kyirong', priceUSD: 2450, path: '/kailash-mansarovar-yatra' },
        'kailash-helicopter': { title: 'Kailash Mansarovar Yatra 11-Day VIP Helicopter via Simikot', priceUSD: 3450, path: '/kailash-mansarovar-yatra' },
        'kailash-lapcha': { title: 'Kailash Darshan 8-Day Lapcha Syar Pass (No Chinese Visa)', priceUSD: 1850, path: '/kailash-mansarovar-yatra' },
        'kailash-lhasa': { title: 'Kailash Mansarovar 17-Day Lhasa Heritage & Kora', priceUSD: 3850, path: '/kailash-mansarovar-yatra' },
      };
      const rates: Record<string, number> = { USD: 1.0, INR: 84.5, NPR: 135.2, EUR: 0.92, GBP: 0.79, AUD: 1.52 };
      const pkgId = String(args.packageId || 'everest-base-camp');
      const pkg = priceMap[pkgId];
      if (!pkg) {
        return res.status(400).json({ jsonrpc: '2.0', id, error: { code: -32602, message: `Unknown packageId: ${pkgId}` } });
      }
      const travelers = Math.max(1, Math.min(50, Math.round(Number(args.travelers) || 1)));
      const currency = String(args.currency || 'USD').toUpperCase();
      const rate = rates[currency] ?? 1.0;
      const perPersonAmount = Math.round(pkg.priceUSD * rate * 100) / 100;
      const payload = {
        packageId: pkgId,
        title: pkg.title,
        travelers,
        currency: rates[currency] ? currency : 'USD',
        perPersonAmount,
        estimatedTotal: Math.round(perPersonAmount * travelers * 100) / 100,
        basePriceUSD: pkg.priceUSD,
        pageUrl: `${CANONICAL_SITE_URL}${pkg.path}`,
      };
      return res.json({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }], structuredContent: payload } });
    }
    if (toolName === 'search_field_guides') {
      const guides = [
        { title: 'Trekking in the Himalayas: Teahouses, Seasons & Manaslu vs Everest', category: 'Trekking Guides', url: `${CANONICAL_SITE_URL}/guides/himalayan-trekking-teahouses-seasons-manaslu-everest-guide` },
        { title: 'Altitude Sickness Prevention & SpO2 Acclimatization Science', category: 'Altitude Medicine', url: `${CANONICAL_SITE_URL}/guides/altitude-sickness-spo2-acclimatization-guide` },
        { title: 'Kailash Mansarovar Yatra 2027-28 Route Comparison', category: 'Kailash & Pilgrimage', url: `${CANONICAL_SITE_URL}/guides/kailash-mansarovar-routes-2026-comparison` },
        { title: 'Pure Vegetarian & Jain Food in the Himalayas: Maharaj Kitchen Protocol', category: 'Nepal Travel Tips', url: `${CANONICAL_SITE_URL}/guides/pure-veg-jain-maharaj-kitchen-himalayas` },
        { title: 'Nepal Entry Rules for Indian Citizens: Passport, Voter ID & Currency', category: 'Nepal Travel Tips', url: `${CANONICAL_SITE_URL}/guides/indian-tourists-nepal-entry-documents` },
        { title: 'Everest Base Camp & Annapurna 8-Week Fitness & Layering Checklist', category: 'Trekking Guides', url: `${CANONICAL_SITE_URL}/guides/everest-base-camp-training-gear-checklist` },
        { title: 'Post-Trek Himalayan Recovery: Ayurveda Abhyanga & Sound Healing', category: 'Trekking Guides', url: `${CANONICAL_SITE_URL}/guides/post-trek-ayurveda-sound-healing-recovery` },
      ];
      const q = String(args.query || '').toLowerCase().trim();
      const matches = q ? guides.filter((g) => g.title.toLowerCase().includes(q) || g.category.toLowerCase().includes(q) || g.url.toLowerCase().includes(q)) : guides;
      const payload = { query: q || 'all', count: matches.length, guides: matches };
      return res.json({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }], structuredContent: payload } });
    }
    if (toolName === 'get_nepal_entry_requirements') {
      const dest = String(args.destination || 'nepal-general');
      const info: Record<string, Record<string, unknown>> = {
        'nepal-general': {
          indianCitizens: 'Zero visa required. Enter with valid Indian Passport or original Election Commission Voter ID card.',
          otherNationalities: 'Visa on arrival available at Tribhuvan International Airport (KTM) and major land borders.',
          currency: 'Clean INR 100 & 200 notes accepted at 1 INR = 1.60 NPR; cross-border UPI supported at major hotels.',
        },
        everest: { permits: ['Khumbu Pasang Lhamu Rural Municipality Permit', 'Sagarmatha National Park Entry Permit'] },
        annapurna: { permits: ['Annapurna Conservation Area Permit (ACAP)', 'TIMS Card'] },
        manaslu: { permits: ['Restricted Area Permit (RAP)', 'MCAP', 'ACAP exit permit'], groupRule: 'Minimum 2 trekkers and a licensed Nepali guide.' },
        'kailash-tibet': { documents: 'Passport with 6+ months validity required.', permits: 'Tibet Travel Permit and Chinese Group Visa processed by our team.' },
        'lapcha-nepal': { documents: 'Stays inside Nepal — zero Chinese visa required. Indian Passport or Voter ID accepted.' },
      };
      const payload = { destination: dest, details: info[dest] ?? info['nepal-general'] };
      return res.json({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }], structuredContent: payload } });
    }
    if (toolName === 'get_exchange_rates') {
      return res.json({
        jsonrpc: '2.0',
        id,
        result: {
          content: [
            {
              type: 'text',
              text: JSON.stringify({ base: 'USD', rates: { USD: 1.0, INR: 84.5, NPR: 135.2, EUR: 0.92, GBP: 0.79, AUD: 1.52 } }),
            },
          ],
        },
      });
    }
    if (toolName === 'get_contact_info') {
      return res.json({
        jsonrpc: '2.0',
        id,
        result: {
          content: [
            {
              type: 'text',
              text: JSON.stringify({
                company: 'Overseas Travel Assistance Nepal',
                registrationNumber: '10ICYPM6628G1Z4',
                officialEmail: 'overseastourandtravels70@gmail.com',
                hotlineIndia: '+91 9157655752',
                whatsappIndia: 'https://wa.me/9157655752',
                hotlineNepal: '+977 9812117278',
                whatsappNepal: 'https://wa.me/9779812117278',
              }),
            },
          ],
        },
      });
    }
    if (toolName === 'submit_travel_inquiry') {
      const cleanName = typeof args.name === 'string' ? args.name.trim().slice(0, 120) : '';
      const cleanPhone = typeof args.phone === 'string' ? args.phone.trim().slice(0, 40) : '';
      if (!cleanName || !cleanPhone) {
        return res.status(400).json({ jsonrpc: '2.0', id, error: { code: -32602, message: 'name and phone are required' } });
      }
      const savedRecord: StoredInquiry = {
        id: crypto.randomUUID(),
        name: cleanName,
        phone: cleanPhone,
        email: typeof args.email === 'string' ? args.email.trim().slice(0, 120) : '',
        service: typeof args.service === 'string' ? args.service.trim().slice(0, 160) : 'General Expedition',
        notes: typeof args.notes === 'string' ? args.notes.trim().slice(0, 1500) : '',
        attribution: { source: 'MCP Agent', device: 'Agent' },
        receivedAt: new Date().toISOString(),
      };
      try {
        writeInquiries([savedRecord, ...readInquiries()]);
      } catch {
        // Non-blocking fallback
      }
      return res.json({
        jsonrpc: '2.0',
        id,
        result: {
          content: [{ type: 'text', text: JSON.stringify({ success: true, inquiryId: savedRecord.id }) }],
        },
      });
    }
    return res.status(400).json({ jsonrpc: '2.0', id, error: { code: -32601, message: `Unsupported tool: ${toolName}` } });
  }

  return res.status(400).json({ jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found' } });
});

const getRequestOrigin = (req: Request) => {
  const host = getRequestHost(req);
  if (!host || isPreviewHost(host) || host.includes('overseastravelsassistance.com')) {
    return CANONICAL_SITE_URL;
  }
  const proto =
    String(req.headers['x-forwarded-proto'] || '')
      .split(',')[0]
      .trim()
      .toLowerCase() ||
    req.protocol ||
    'https';
  const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || '').replace(
    /[^a-zA-Z0-9.\-:]/g,
    ''
  );
  return `${proto}://${rawHost}`;
};

const applySeoDirectives = (html: string, req: Request) => {
  const canonicalOrigin = CANONICAL_SITE_URL;
  let output = html
    .replace(/https:\/\/overseas-travel-assistance\.ai\.studio/g, canonicalOrigin)
    .replace(/https:\/\/ais-pre-gqysrjwbdtfok7nmv76x7s-695677259775\.asia-northeast1\.run\.app/g, canonicalOrigin);

  const host = getRequestHost(req);
  if (isPreviewHost(host)) {
    output = output.replace(
      /<meta\s+name=["']robots["']\s+content=["'][^"']*["']\s*\/?>/i,
      '<meta name="robots" content="noindex, nofollow" />'
    );
  }
  return output;
};

const getRobotsHeader = (req: Request, defaultValue: string) =>
  isPreviewHost(getRequestHost(req)) ? 'noindex, nofollow' : defaultValue;

const prefersMarkdown = (req: Request): boolean => {
  if (req.query.format === 'markdown' || req.path.endsWith('.md')) return true;
  const accept = String(req.headers.accept || '').toLowerCase();
  if (!accept) return false;
  const mdIdx = accept.indexOf('text/markdown');
  const xMdIdx = accept.indexOf('text/x-markdown');
  const targetIdx = mdIdx >= 0 ? mdIdx : xMdIdx;
  if (targetIdx < 0) return false;
  const htmlIdx = accept.indexOf('text/html');
  return htmlIdx < 0 || targetIdx < htmlIdx;
};

const getMarkdownForRoute = (routePath: string): string => {
  switch (routePath) {
    case '/about':
      return `# About Overseas Travel Assistance Nepal

**Government of India Registration**: 10ICYPM6628G1Z4
**Website**: https://overseastravelsassistance.com/about

Overseas Travel Assistance Nepal integrates certified Sherpa mountain leadership, physician-guided high-altitude acclimatization protocols, Kailash Mansarovar Yatra 2027-28 logistics, and dedicated Pure Vegetarian & Jain Maharaj hospitality across India, Nepal, and Tibet.

- **India Operations Desk**: Ground Floor, Bldg No. 00, Shrikhandi Bhitta, Bhithamore, Sitamarhi, Bihar – 843331 (+91 9157655752)
- **Nepal Hub**: Kathmandu, Nepal (+977 9812117278)
- **Associations**: TAAN, Nepal Tourism Board (NTB), Nepal Mountaineering Association (NMA), PATA Nepal Chapter
- **Contact**: [Contact Operations Desk](https://overseastravelsassistance.com/contact)
`;
    case '/contact':
      return `# Contact Overseas Travel Assistance Nepal

- **India Operations Desk (Sitamarhi, Bihar – 843331)**: +91 9157655752 (https://wa.me/9157655752)
- **Nepal Hub (Kathmandu)**: +977 9812117278 (https://wa.me/9779812117278)
- **Official Email**: overseastourandtravels70@gmail.com
- **Hours**: Open 24/7 Monday – Sunday
- **Govt. of India Regd.**: 10ICYPM6628G1Z4
`;
    case '/privacy-policy':
      return `# Privacy Policy — Overseas Travel Assistance Nepal

Overseas Travel Assistance Nepal collects traveler inquiry details (name, phone/WhatsApp, email, expedition preference, dietary needs) solely to coordinate requested Nepal/Tibet itineraries, permits, and medical safety logistics. We never sell personal data to third-party advertisers.

Contact: overseastourandtravels70@gmail.com | +91 9157655752
`;
    case '/terms':
      return `# Terms, Cancellation & Legal Governance

- **Registration**: Govt. of India Regd. 10ICYPM6628G1Z4
- **Permits**: Indian citizens may enter Nepal with a valid Passport or Voter ID; Kailash Mansarovar (Tibet) requires a passport with 6+ months validity.
- **Medical & Evacuation**: High-altitude treks require compliance with daily SpO2 checks and high-altitude rescue insurance.
- **Payments**: MasterCard, VISA, Direct Bank Wire Transfer, UPI (USD, INR, NPR, EUR, GBP, AUD).
`;
    case '/everest-base-camp-trek':
      return `# Everest Base Camp & Kala Patthar Trek (14–15 Days)\n\n- **Tariff**: From $1,300 USD\n- **Max Altitude**: 5,545m (Kala Patthar)\n- **Highlights**: Double acclimatization at Namche (3,440m) and Dingboche (4,410m), twice-daily SpO2 monitoring, licensed Sherpa guides, and optional Pure Veg/Jain support.\n- **URL**: https://overseastravelsassistance.com/everest-base-camp-trek\n`;
    case '/kailash-mansarovar-yatra':
      return `# Kailash Mansarovar Yatra 2027–28\n\n- **14-Day Overland via Kyirong**: $2,450 USD\n- **11-Day VIP Helicopter via Simikot**: $3,450 USD\n- **8-Day Lapcha Syar Pass (No Chinese Visa)**: $1,850 USD\n- **17-Day Lhasa Heritage & Kora**: $3,850 USD\n- **URL**: https://overseastravelsassistance.com/kailash-mansarovar-yatra\n`;
    case '/muktinath-jomsom-yatra':
      return `# Muktinath & Jomsom Sacred Darshan (6 Days)\n\n- **Tariff**: $399 USD\n- **Highlights**: 108 Mukti Dhara spouts, Tatopani hot springs, Pokhara lakeside, pure veg/Jain meals, and Indian Passport or Voter ID entry.\n- **URL**: https://overseastravelsassistance.com/muktinath-jomsom-yatra\n`;
    case '/jain-vegetarian-tours':
      return `# Pure Vegetarian & Jain Nepal Tours (Maharaj Kitchen)\n\n- **Starting Tariff**: $315 USD\n- **Standards**: Separate cookware, zero onion/garlic/root vegetables, early Chauvihar dinner option, and boiled water across Muktinath, Pokhara, Kathmandu, and Kailash.\n- **URL**: https://overseastravelsassistance.com/jain-vegetarian-tours\n`;
    case '/annapurna-circuit-trek':
      return `# Annapurna Circuit & Thorong La Pass Trek (16 Days)\n\n- **Tariff**: $1,005 USD\n- **Max Altitude**: 5,416m (Thorong La Pass)\n- **Highlights**: Manang acclimatization, Muktinath shrine, Tatopani hot springs, Poon Hill sunrise, ACAP & TIMS permits.\n- **URL**: https://overseastravelsassistance.com/annapurna-circuit-trek\n`;
    case '/manaslu-circuit-trek':
      return `# Manaslu Circuit Remote Expedition (15 Days)\n\n- **Tariff**: $950 USD\n- **Max Altitude**: 5,160m (Larkya La Pass)\n- **Highlights**: Restricted Area Permit handling (min. 2 trekkers), satellite InReach comms, Samagaun & Birendra Lake.\n- **URL**: https://overseastravelsassistance.com/manaslu-circuit-trek\n`;
    case '/pashupatinath-pokhara-tour':
      return `# Pashupatinath, Kathmandu & Pokhara Family Tours\n\n- **5-Day Family Holiday**: $315 USD\n- **7-Day Everest Panorama Luxury View**: $560 USD\n- **Highlights**: Private AC vehicle, Maha Aarti, Sarangkot sunrise, Phewa Lake, Indian Voter ID welcome.\n- **URL**: https://overseastravelsassistance.com/pashupatinath-pokhara-tour\n`;
    case '/nepal-travel-checklist':
      return `# Free Nepal & Kailash Pre-Departure Travel Checklist\n\nInteractive checklist generator for Muktinath, Pashupatinath, Kailash Mansarovar Yatra 2027–28, Everest Base Camp, and Annapurna/Manaslu treks. Covers entry documents (Indian Passport/Voter ID vs international VoA), INR 100/200 & UPI currency tips, Pure Veg/Jain dining prep, altitude medical items, and packing gear — shareable via WhatsApp with zero sign-up.\n\n- **URL**: https://overseastravelsassistance.com/nepal-travel-checklist\n`;
    default:
      return readPublicOrDistText('llms.txt') || '# Overseas Travel Assistance Nepal\n\nhttps://overseastravelsassistance.com/\n';
  }
};

const AGENT_DISCOVERY_LINKS = [
  '</llms.txt>; rel="alternate"; type="text/markdown"',
  '</.well-known/mcp/server-card.json>; rel="mcp-server-card"; type="application/json"',
  '</webmcp.js>; rel="webmcp"; type="application/javascript"',
];

const LCP_PRELOAD_LINK =
  '</images/hero-everest-768.webp>; rel=preload; as=image; type="image/webp"; imagesrcset="/images/hero-everest-480.webp 480w, /images/hero-everest-768.webp 768w, /images/hero-everest-960.webp 960w, /images/hero-everest-1376.webp 1376w"; imagesizes="100vw"; fetchpriority=high';

const sendMarkdownIfRequested = (req: Request, res: Response, routePath: string): boolean => {
  if (!prefersMarkdown(req)) return false;
  res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
  res.setHeader('Vary', 'Accept');
  res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
  res.setHeader('Content-Signal', 'search=yes, ai-input=yes, ai-train=yes');
  res.setHeader('Link', AGENT_DISCOVERY_LINKS);
  res.setHeader('X-Robots-Tag', getRobotsHeader(req, 'index, follow'));
  res.status(200).send(getMarkdownForRoute(routePath));
  return true;
};

// Static files & Vite integration
async function startServer() {
  // Always redirect /index.html -> / to prevent duplicate URL indexing
  app.get('/index.html', (req: Request, res: Response) => {
    const qIdx = req.originalUrl.indexOf('?');
    const rawQuery = qIdx >= 0 ? req.originalUrl.slice(qIdx) : '';
    const targetBase = isPreviewHost(getRequestHost(req)) ? '' : CANONICAL_SITE_URL;
    return res.redirect(301, `${targetBase}/${rawQuery}`);
  });

  app.get('/legal', (req: Request, res: Response) => {
    const targetBase = isPreviewHost(getRequestHost(req)) ? '' : CANONICAL_SITE_URL;
    return res.redirect(301, `${targetBase}/terms`);
  });

  const handleStaticPage = (req: Request, res: Response, routePath: string, relFile: string) => {
    if (sendMarkdownIfRequested(req, res, routePath)) return;
    const rawHtml = readPublicOrDistText(relFile);
    if (!rawHtml) return res.status(404).send('Not Found');
    const html = applySeoDirectives(rawHtml, req);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Vary', 'Accept, Host, X-Forwarded-Host');
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    res.setHeader('Content-Signal', 'search=yes, ai-input=yes, ai-train=yes');
    res.setHeader('Link', AGENT_DISCOVERY_LINKS);
    res.setHeader('X-Robots-Tag', getRobotsHeader(req, 'index, follow'));
    return res.status(200).send(html);
  };

  // Redirect trailing-slash & /index.html duplicates to exact canonical subpage paths (prevents Page with redirect / Alternate canonical warnings)
  const CANONICAL_SUBPAGES = [
    { route: '/everest-base-camp-trek', file: path.join('everest-base-camp-trek', 'index.html') },
    { route: '/kailash-mansarovar-yatra', file: path.join('kailash-mansarovar-yatra', 'index.html') },
    { route: '/muktinath-jomsom-yatra', file: path.join('muktinath-jomsom-yatra', 'index.html') },
    { route: '/jain-vegetarian-tours', file: path.join('jain-vegetarian-tours', 'index.html') },
    { route: '/annapurna-circuit-trek', file: path.join('annapurna-circuit-trek', 'index.html') },
    { route: '/manaslu-circuit-trek', file: path.join('manaslu-circuit-trek', 'index.html') },
    { route: '/pashupatinath-pokhara-tour', file: path.join('pashupatinath-pokhara-tour', 'index.html') },
    { route: '/guides', file: path.join('guides', 'index.html') },
    { route: '/guides/himalayan-trekking-teahouses-seasons-manaslu-everest-guide', file: path.join('guides', 'himalayan-trekking-teahouses-seasons-manaslu-everest-guide', 'index.html') },
    { route: '/guides/altitude-sickness-spo2-acclimatization-guide', file: path.join('guides', 'altitude-sickness-spo2-acclimatization-guide', 'index.html') },
    { route: '/guides/kailash-mansarovar-routes-2026-comparison', file: path.join('guides', 'kailash-mansarovar-routes-2026-comparison', 'index.html') },
    { route: '/guides/pure-veg-jain-maharaj-kitchen-himalayas', file: path.join('guides', 'pure-veg-jain-maharaj-kitchen-himalayas', 'index.html') },
    { route: '/guides/indian-tourists-nepal-entry-documents', file: path.join('guides', 'indian-tourists-nepal-entry-documents', 'index.html') },
    { route: '/guides/everest-base-camp-training-gear-checklist', file: path.join('guides', 'everest-base-camp-training-gear-checklist', 'index.html') },
    { route: '/guides/post-trek-ayurveda-sound-healing-recovery', file: path.join('guides', 'post-trek-ayurveda-sound-healing-recovery', 'index.html') },
    { route: '/nepal-travel-checklist', file: path.join('nepal-travel-checklist', 'index.html') },
    { route: '/about', file: path.join('about', 'index.html') },
    { route: '/contact', file: path.join('contact', 'index.html') },
    { route: '/privacy-policy', file: path.join('privacy-policy', 'index.html') },
    { route: '/terms', file: path.join('terms', 'index.html') },
  ];

  for (const { route, file } of CANONICAL_SUBPAGES) {
    app.get(`${route}/index.html`, (req: Request, res: Response) => {
      const qIdx = req.originalUrl.indexOf('?');
      const rawQuery = qIdx >= 0 ? req.originalUrl.slice(qIdx) : '';
      const targetBase = isPreviewHost(getRequestHost(req)) ? '' : CANONICAL_SITE_URL;
      return res.redirect(301, `${targetBase}${route}${rawQuery}`);
    });
    app.get(route, (req: Request, res: Response) => {
      if (req.path === `${route}/`) {
        const qIdx = req.originalUrl.indexOf('?');
        const rawQuery = qIdx >= 0 ? req.originalUrl.slice(qIdx) : '';
        const targetBase = isPreviewHost(getRequestHost(req)) ? '' : CANONICAL_SITE_URL;
        return res.redirect(301, `${targetBase}${route}${rawQuery}`);
      }
      return handleStaticPage(req, res, route, file);
    });
  }

  const httpServer = http.createServer(app);

  if (!isProduction) {
    // Serve public images and uploaded media assets with Range/caching support before Vite middleware in dev
    app.use(
      '/images',
      express.static(path.resolve(__dirname, 'public/images'), {
        maxAge: '1d',
      })
    );
    app.use(
      '/assets',
      express.static(path.resolve(__dirname, 'public/assets'), {
        maxAge: '1d',
      })
    );

    // When HMR is explicitly disabled (e.g. DISABLE_HMR=true), serve a clean no-op Vite client shim
    // so Vite 8's default client does not attempt a WebSocket connection to :24678 and throw Unhandled Rejection.
    if (process.env.DISABLE_HMR === 'true') {
      app.get('/@vite/client', (_req: Request, res: Response) => {
        res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        res.send(`export function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    decline() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}
export function updateStyle(id, content) {
  let style = document.querySelector('style[data-vite-dev-id="' + id + '"]');
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('data-vite-dev-id', id);
    document.head.appendChild(style);
  }
  style.textContent = content;
}
export function removeStyle(id) {
  const style = document.querySelector('style[data-vite-dev-id="' + id + '"]');
  if (style) style.remove();
}
export function injectQuery(url) {
  return url;
}
`);
      });
    }

    // In development: transform index.html and sitemap.html with strict canonical URLs & preview noindex
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: {
        middlewareMode: true,
        ws: process.env.DISABLE_HMR === 'true' ? false : { server: httpServer },
      },
      appType: 'custom',
    });

    app.get('/', async (req: Request, res: Response, next) => {
      if (sendMarkdownIfRequested(req, res, '/')) return;
      try {
        const rawHtml = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        const html = applySeoDirectives(transformed, req);
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Vary', 'Accept, Host, X-Forwarded-Host');
        res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
        res.setHeader('Link', [LCP_PRELOAD_LINK, ...AGENT_DISCOVERY_LINKS]);
        res.setHeader('Content-Signal', 'search=yes, ai-input=yes, ai-train=yes');
        res.setHeader(
          'X-Robots-Tag',
          getRobotsHeader(req, 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')
        );
        return res.status(200).send(html);
      } catch (err) {
        return next(err);
      }
    });

    app.get('/sitemap.html', (req: Request, res: Response, next) => {
      if (req.path === '/sitemap.html/') {
        const qIdx = req.originalUrl.indexOf('?');
        const rawQuery = qIdx >= 0 ? req.originalUrl.slice(qIdx) : '';
        const targetBase = isPreviewHost(getRequestHost(req)) ? '' : CANONICAL_SITE_URL;
        return res.redirect(301, `${targetBase}/sitemap.html${rawQuery}`);
      }
      if (sendMarkdownIfRequested(req, res, '/sitemap.html')) return;
      try {
        const rawHtml = readPublicOrDistText('sitemap.html');
        if (!rawHtml) return res.status(404).send('Not Found');
        const html = applySeoDirectives(rawHtml, req);
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Vary', 'Accept, Host, X-Forwarded-Host');
        res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
        res.setHeader('Content-Signal', 'search=yes, ai-input=yes, ai-train=yes');
        res.setHeader('Link', AGENT_DISCOVERY_LINKS);
        res.setHeader('X-Robots-Tag', getRobotsHeader(req, 'index, follow'));
        return res.status(200).send(html);
      } catch (err) {
        return next(err);
      }
    });

    app.get(['/standalone.html', '/code.html'], (req: Request, res: Response) => {
      const file = req.path === '/standalone.html' ? 'standalone.html' : 'code.html';
      const content = readPublicOrDistText(file);
      if (!content) return res.status(404).send('Not Found');
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
      res.setHeader('X-Robots-Tag', 'noindex, nofollow');
      return res.status(200).send(content);
    });

    app.use(vite.middlewares);

    // Return clean 404 for unknown non-Vite paths (prevents Soft 404s)
    app.get('*', (_req: Request, res: Response) => {
      res.setHeader('X-Robots-Tag', 'noindex');
      res.status(404).send('Page not found');
    });
  } else {
    // In production: serve pre-built static assets with compression, long-term caching & strict apex canonicals
    const distPath = path.resolve(__dirname, 'dist');
    const htmlCache = new Map<string, string>();

    const sendHtmlWithCanonical = (req: Request, res: Response, filename: string, routePath: string) => {
      if (sendMarkdownIfRequested(req, res, routePath)) return;
      let template = htmlCache.get(filename);
      if (!template) {
        const filePath = path.join(distPath, filename);
        if (!fs.existsSync(filePath)) {
          return res.status(404).send('Not Found');
        }
        template = fs.readFileSync(filePath, 'utf-8');
        htmlCache.set(filename, template);
      }
      const html = applySeoDirectives(template, req);
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Vary', 'Accept, Host, X-Forwarded-Host');
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
      res.setHeader('Content-Signal', 'search=yes, ai-input=yes, ai-train=yes');
      if (filename === 'index.html') {
        res.setHeader('Link', [LCP_PRELOAD_LINK, ...AGENT_DISCOVERY_LINKS]);
      } else {
        res.setHeader('Link', AGENT_DISCOVERY_LINKS);
      }
      res.setHeader(
        'X-Robots-Tag',
        getRobotsHeader(
          req,
          filename === 'sitemap.html'
            ? 'index, follow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        )
      );
      return res.send(html);
    };

    app.get('/', (req: Request, res: Response) => sendHtmlWithCanonical(req, res, 'index.html', '/'));
    app.get('/sitemap.html', (req: Request, res: Response) => {
      if (req.path === '/sitemap.html/') {
        const qIdx = req.originalUrl.indexOf('?');
        const rawQuery = qIdx >= 0 ? req.originalUrl.slice(qIdx) : '';
        const targetBase = isPreviewHost(getRequestHost(req)) ? '' : CANONICAL_SITE_URL;
        return res.redirect(301, `${targetBase}/sitemap.html${rawQuery}`);
      }
      if (sendMarkdownIfRequested(req, res, '/sitemap.html')) return;
      const rawHtml = readPublicOrDistText('sitemap.html');
      if (!rawHtml) return res.status(404).send('Not Found');
      const html = applySeoDirectives(rawHtml, req);
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Vary', 'Accept, Host, X-Forwarded-Host');
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
      res.setHeader('Content-Signal', 'search=yes, ai-input=yes, ai-train=yes');
      res.setHeader('Link', AGENT_DISCOVERY_LINKS);
      res.setHeader('X-Robots-Tag', getRobotsHeader(req, 'index, follow'));
      return res.status(200).send(html);
    });
    app.get(['/standalone.html', '/code.html'], (req: Request, res: Response) => {
      const file = req.path === '/standalone.html' ? 'standalone.html' : 'code.html';
      const content = readPublicOrDistText(file);
      if (!content) return res.status(404).send('Not Found');
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
      res.setHeader('X-Robots-Tag', 'noindex, nofollow');
      return res.status(200).send(content);
    });

    app.use(
      '/assets',
      express.static(path.join(distPath, 'assets'), {
        maxAge: '1y',
        immutable: true,
      })
    );

    app.use(
      express.static(distPath, {
        index: false,
        redirect: false,
        setHeaders: (res, filePath) => {
          if (/\.(webp|jpg|jpeg|png|svg|ico|woff2)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=2592000, stale-while-revalidate=86400');
          } else if (/\.(xml|txt|json)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=3600');
          }
        },
      })
    );

    // Return clean 404 for unknown paths (prevents Google Soft 404 indexing issues)
    app.get('*', (_req: Request, res: Response) => {
      res.setHeader('X-Robots-Tag', 'noindex');
      res.status(404).send('Page not found');
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Overseas Travel Assistance Node.js server running at http://0.0.0.0:${PORT}`);
    console.log(`📡 Environment: ${isProduction ? 'Production' : 'Development'}`);
    console.log(`🏥 Healthcheck: http://0.0.0.0:${PORT}/api/health`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
