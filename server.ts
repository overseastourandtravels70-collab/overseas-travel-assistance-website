import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Security & CORS headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-XSS-Protection', '1; mode=block');

  const origin = req.headers.origin;
  if (origin && (origin.endsWith('.run.app') || origin.includes('localhost'))) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  }

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

// API Routes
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
  const { name, phone, email, service, notes } = req.body;

  if (!name || !phone) {
    return res.status(400).json({ error: 'Name and Phone number are required.' });
  }

  // Pre-generate WhatsApp direct link
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const message = `Namaste Overseas Travel Assistance Nepal!\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email || 'N/A'}\nPackage: ${service || 'General Expedition'}\nNotes: ${notes || 'None'}`;
  const whatsappUrl = `https://wa.me/9157655752?text=${encodeURIComponent(message)}`;

  res.json({
    success: true,
    message: 'Inquiry received successfully. Our expedition team will connect within 15 minutes.',
    inquiry: {
      name,
      phone,
      email,
      service,
      notes,
      receivedAt: new Date().toISOString(),
    },
    whatsappUrl,
  });
});

// Static files & Vite integration
async function startServer() {
  if (!isProduction) {
    // In development: mount Vite middleware for instant HMR & fast TypeScript compilation
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // In production: serve pre-built static assets from dist
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));

    // Fallback to index.html for SPA client-side routing
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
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
