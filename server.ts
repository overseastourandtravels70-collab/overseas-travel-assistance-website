import express, { Request, Response } from 'express';
import compression from 'compression';
import crypto from 'crypto';
import path from 'path';
import fs from 'fs';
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

const AI_CRAWLER_UA_REGEX =
  /\b(GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-Web|Claude-SearchBot|Claude-User|anthropic-ai|Google-Extended|GoogleOther|Google-CloudVertexBot|PerplexityBot|Perplexity-User|CCBot|Meta-ExternalAgent|Meta-ExternalFetcher|FacebookBot|Bytespider|Amazonbot|Applebot-Extended|cohere-ai|cohere-training-data-crawler|Diffbot|YouBot|DuckAssistBot|Timpibot|ImagesiftBot|AI2Bot|Ai2Bot-Dolma|omgili|omgilibot|MistralAI-User|DeepSeekBot|PetalBot)\b/i;

const AI_OPT_OUT_ROBOTS_TXT = [
  '# Content Signals: allow standard search indexing, disallow all AI input & AI training',
  'Content-Signal: search=yes, ai-input=no, ai-train=no',
  '',
  'User-agent: GPTBot',
  'Disallow: /',
  '',
  'User-agent: OAI-SearchBot',
  'Disallow: /',
  '',
  'User-agent: ChatGPT-User',
  'Disallow: /',
  '',
  'User-agent: ClaudeBot',
  'Disallow: /',
  '',
  'User-agent: Claude-Web',
  'Disallow: /',
  '',
  'User-agent: Claude-SearchBot',
  'Disallow: /',
  '',
  'User-agent: Claude-User',
  'Disallow: /',
  '',
  'User-agent: anthropic-ai',
  'Disallow: /',
  '',
  'User-agent: Google-Extended',
  'Disallow: /',
  '',
  'User-agent: GoogleOther',
  'Disallow: /',
  '',
  'User-agent: Google-CloudVertexBot',
  'Disallow: /',
  '',
  'User-agent: PerplexityBot',
  'Disallow: /',
  '',
  'User-agent: Perplexity-User',
  'Disallow: /',
  '',
  'User-agent: CCBot',
  'Disallow: /',
  '',
  'User-agent: Meta-ExternalAgent',
  'Disallow: /',
  '',
  'User-agent: Meta-ExternalFetcher',
  'Disallow: /',
  '',
  'User-agent: FacebookBot',
  'Disallow: /',
  '',
  'User-agent: Bytespider',
  'Disallow: /',
  '',
  'User-agent: Amazonbot',
  'Disallow: /',
  '',
  'User-agent: Applebot-Extended',
  'Disallow: /',
  '',
  'User-agent: cohere-ai',
  'Disallow: /',
  '',
  'User-agent: cohere-training-data-crawler',
  'Disallow: /',
  '',
  'User-agent: Diffbot',
  'Disallow: /',
  '',
  'User-agent: YouBot',
  'Disallow: /',
  '',
  'User-agent: DuckAssistBot',
  'Disallow: /',
  '',
  'User-agent: Timpibot',
  'Disallow: /',
  '',
  'User-agent: ImagesiftBot',
  'Disallow: /',
  '',
  'User-agent: AI2Bot',
  'Disallow: /',
  '',
  'User-agent: Ai2Bot-Dolma',
  'Disallow: /',
  '',
  'User-agent: omgili',
  'Disallow: /',
  '',
  'User-agent: omgilibot',
  'Disallow: /',
  '',
  'User-agent: MistralAI-User',
  'Disallow: /',
  '',
  'User-agent: DeepSeekBot',
  'Disallow: /',
  '',
  'User-agent: PetalBot',
  'Disallow: /',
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
  'User-agent: *',
  'Allow: /',
  'Disallow: /api/',
  'Disallow: /infinityfree/',
  'Disallow: /code.html',
  'Disallow: /standalone.html',
  'Disallow: /llms.txt',
  'Disallow: /llms-full.txt',
  'Disallow: /.well-known/mcp',
  'Disallow: /.well-known/mcp.json',
  'Disallow: /.well-known/ai-plugin.json',
  '',
  `Sitemap: ${CANONICAL_SITE_URL}/sitemap.xml`,
  '',
].join('\n');

// Middleware
app.set('trust proxy', 1);
app.use(compression({ threshold: 1024 }));
app.use(express.json({ limit: '64kb' }));
app.use(express.urlencoded({ extended: true, limit: '64kb' }));

// Block direct static probes into server data/zip files and deny AI crawler user-agents
app.use((req, res, next) => {
  res.setHeader('Content-Signal', 'search=yes, ai-input=no, ai-train=no');
  if (req.path.startsWith('/.data') || req.path.endsWith('.zip')) {
    return res.status(404).send('Not found');
  }
  if (
    req.path === '/llms.txt' ||
    req.path === '/llms-full.txt' ||
    req.path.startsWith('/.well-known/mcp') ||
    req.path === '/.well-known/ai-plugin.json'
  ) {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow, noai, noimageai');
    return res.status(404).send('Not found');
  }
  const userAgent = String(req.headers['user-agent'] || '');
  if (req.path !== '/robots.txt' && AI_CRAWLER_UA_REGEX.test(userAgent)) {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow, noai, noimageai');
    return res.status(403).type('text/plain').send('AI automated crawling and training are disallowed on this site.');
  }
  next();
});

// Security & CORS headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-XSS-Protection', '1; mode=block');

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
app.get('/sitemap.xml', (_req: Request, res: Response) => {
  const baseUrl = CANONICAL_SITE_URL;
  const lastmod = '2026-12-10';

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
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
      <image:loc>${baseUrl}/images/pashupatinath-everest.jpg</image:loc>
      <image:title>Special Indian Tourist Packages - Muktinath &amp; Pashupatinath Darshan</image:title>
    </image:image>
    <image:image>
      <image:loc>${baseUrl}/images/thorong-la-pass.jpg</image:loc>
      <image:title>Annapurna Circuit, Kailash Yatra &amp; Everest Base Camp Treks</image:title>
    </image:image>
    <image:image>
      <image:loc>${baseUrl}/images/company-logo.jpg</image:loc>
      <image:title>Overseas Travel Assistance Nepal Official Crest</image:title>
    </image:image>
  </url>
  <url>
    <loc>${baseUrl}/sitemap.html</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`);
});

app.get('/robots.txt', (_req: Request, res: Response) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(AI_OPT_OUT_ROBOTS_TXT);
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
  const file = String(req.query.file || 'server.ts');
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
        priceUSD: 420,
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
        priceUSD: 320,
        pureVegJain: true,
      },
    ],
    kailashYatra: [
      { id: 'kailash-overland', title: '14-Day Overland via Kyirong', priceUSD: 2450 },
      { id: 'kailash-helicopter', title: '11-Day VIP Helicopter via Simikot', priceUSD: 3850 },
      { id: 'kailash-lapcha', title: '8-Day Lapcha Syar Pass (No Chinese Visa)', priceUSD: 1950 },
      { id: 'kailash-lhasa', title: '17-Day Lhasa Heritage & Kailash Kora', priceUSD: 3650 },
    ],
    treks: [
      { id: 'ebc', title: 'Everest Base Camp & Kala Patthar', duration: '15 Days', priceUSD: 1340, maxAltitude: '5,545m' },
      { id: 'act', title: 'Annapurna Circuit & Thorong La Pass', duration: '16 Days', priceUSD: 1005, maxAltitude: '5,416m' },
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

const getRequestOrigin = (req: Request) => {
  const forwardedProto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim();
  const proto = forwardedProto || req.protocol || 'https';
  const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || '');
  const safeHost = rawHost.replace(/[^a-zA-Z0-9.\-:]/g, '');
  if (safeHost.includes('.run.app') || safeHost.includes('ai.studio')) {
    return `${proto}://${safeHost}`;
  }
  if (!safeHost || isProduction || safeHost.includes('overseastravelsassistance.com') || safeHost.includes('hostingersite.com')) {
    return CANONICAL_SITE_URL;
  }
  return `${proto}://${safeHost}`;
};

const rewriteCanonicalUrls = (html: string, origin: string) =>
  html
    .replace(/https:\/\/overseas-travel-assistance\.ai\.studio/g, origin)
    .replace(/https:\/\/ais-pre-gqysrjwbdtfok7nmv76x7s-695677259775\.asia-northeast1\.run\.app/g, origin)
    .replace(/https:\/\/overseastravelsassistance\.com/g, origin);

const LCP_PRELOAD_LINK =
  '</images/hero-everest-768.webp>; rel=preload; as=image; type="image/webp"; imagesrcset="/images/hero-everest-480.webp 480w, /images/hero-everest-768.webp 768w, /images/hero-everest-960.webp 960w, /images/hero-everest-1376.webp 1376w"; imagesizes="100vw"; fetchpriority=high';

// Static files & Vite integration
async function startServer() {
  // Always redirect /index.html -> / to prevent duplicate URL indexing
  app.get('/index.html', (_req: Request, res: Response) => res.redirect(301, '/'));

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

    // In development: transform index.html and sitemap.html with live self-referencing canonical URLs
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.get('/', async (req: Request, res: Response, next) => {
      try {
        const rawHtml = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        const origin = getRequestOrigin(req);
        const html = rewriteCanonicalUrls(transformed, origin);
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
        res.setHeader('Link', LCP_PRELOAD_LINK);
        res.setHeader('Content-Signal', 'search=yes, ai-input=no, ai-train=no');
        res.setHeader('X-Robots-Tag', 'index, follow, noai, noimageai, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
        return res.status(200).send(html);
      } catch (err) {
        return next(err);
      }
    });

    app.get('/sitemap.html', (req: Request, res: Response, next) => {
      try {
        const sitemapPath = path.resolve(__dirname, 'public/sitemap.html');
        const rawHtml = fs.readFileSync(sitemapPath, 'utf-8');
        const origin = getRequestOrigin(req);
        const html = rewriteCanonicalUrls(rawHtml, origin);
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
        res.setHeader('Content-Signal', 'search=yes, ai-input=no, ai-train=no');
        res.setHeader('X-Robots-Tag', 'index, follow, noai, noimageai');
        return res.status(200).send(html);
      } catch (err) {
        return next(err);
      }
    });

    app.use(vite.middlewares);

    // Return clean 404 for unknown non-Vite paths (prevents Soft 404s)
    app.get('*', (_req: Request, res: Response) => {
      res.setHeader('X-Robots-Tag', 'noindex');
      res.status(404).send('Page not found');
    });
  } else {
    // In production: serve pre-built static assets with compression, long-term caching & dynamic canonical URLs
    const distPath = path.resolve(__dirname, 'dist');
    const htmlCache = new Map<string, string>();

    const sendHtmlWithCanonical = (req: Request, res: Response, filename: string) => {
      let template = htmlCache.get(filename);
      if (!template) {
        const filePath = path.join(distPath, filename);
        if (!fs.existsSync(filePath)) {
          return res.status(404).send('Not Found');
        }
        template = fs.readFileSync(filePath, 'utf-8');
        htmlCache.set(filename, template);
      }
      const origin = getRequestOrigin(req);
      const html = rewriteCanonicalUrls(template, origin);
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
      res.setHeader('Content-Signal', 'search=yes, ai-input=no, ai-train=no');
      if (filename === 'index.html') {
        res.setHeader('Link', LCP_PRELOAD_LINK);
      }
      res.setHeader('X-Robots-Tag', 'index, follow, noai, noimageai, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
      return res.send(html);
    };

    app.get('/', (req: Request, res: Response) => sendHtmlWithCanonical(req, res, 'index.html'));
    app.get('/sitemap.html', (req: Request, res: Response) => sendHtmlWithCanonical(req, res, 'sitemap.html'));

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
        setHeaders: (res, filePath) => {
          if (/\.(webp|jpg|jpeg|png|svg|ico|woff2)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=2592000, stale-while-revalidate=86400');
          } else if (/\.(xml|txt)$/i.test(filePath)) {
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

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Overseas Travel Assistance Node.js server running at http://0.0.0.0:${PORT}`);
    console.log(`📡 Environment: ${isProduction ? 'Production' : 'Development'}`);
    console.log(`🏥 Healthcheck: http://0.0.0.0:${PORT}/api/health`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
