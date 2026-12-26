import { WebMcpToolDefinition } from '../types.ts';

interface WebMcpRegistrationOptions {
  onSelectSection: (sectionId: string) => void;
  onSelectCurrency: (currencyCode: string) => void;
  onFilterTreks: (region: string, difficulty: string, duration: string) => void;
  onOpenInquiry: (subject?: string) => void;
}

const RATES_FALLBACK: Record<string, number> = {
  USD: 1.0,
  INR: 84.5,
  NPR: 135.2,
  EUR: 0.92,
  GBP: 0.79,
  AUD: 1.52,
};

const PACKAGE_PRICES_USD: Record<string, { title: string; priceUSD: number; path: string }> = {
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

const FIELD_GUIDES = [
  {
    title: 'Trekking in the Himalayas: Teahouses, Seasons & Manaslu vs Everest',
    category: 'Trekking Guides',
    path: '/guides/himalayan-trekking-teahouses-seasons-manaslu-everest-guide',
    summary: 'Teahouse expectations, Spring vs Autumn windows, and Manaslu Circuit vs Everest Base Camp comparison.',
  },
  {
    title: 'Altitude Sickness Prevention & SpO2 Acclimatization Science',
    category: 'Altitude Medicine',
    path: '/guides/altitude-sickness-spo2-acclimatization-guide',
    summary: 'Twice-daily pulse oximetry thresholds, Lake Louise scoring, acclimatization pacing, and helicopter medevac criteria.',
  },
  {
    title: 'Kailash Mansarovar Yatra 2027-28 Route Comparison',
    category: 'Kailash & Pilgrimage',
    path: '/guides/kailash-mansarovar-routes-2026-comparison',
    summary: 'Side-by-side comparison of Kyirong Overland, Simikot Helicopter, Lapcha Syar Pass, and Lhasa Heritage routes.',
  },
  {
    title: 'Pure Vegetarian & Jain Food in the Himalayas: Maharaj Kitchen Protocol',
    category: 'Nepal Travel Tips',
    path: '/guides/pure-veg-jain-maharaj-kitchen-himalayas',
    summary: 'Separate cookware SOP, zero onion/garlic/root vegetable guarantees, Chauvihar timing, and high-altitude menus.',
  },
  {
    title: 'Nepal Entry Rules for Indian Citizens: Passport, Voter ID & Currency',
    category: 'Nepal Travel Tips',
    path: '/guides/indian-tourists-nepal-entry-documents',
    summary: 'Passport and Voter ID rules, INR 100/200 note acceptance, UPI payments, and Sitamarhi/Raxaul/Sunauli border pickups.',
  },
  {
    title: 'Everest Base Camp & Annapurna 8-Week Fitness & Layering Checklist',
    category: 'Trekking Guides',
    path: '/guides/everest-base-camp-training-gear-checklist',
    summary: 'Cardio and stair-climb preparation plan plus layering, boot, and sleeping bag checklist for 5,000m+ passes.',
  },
  {
    title: 'Post-Trek Himalayan Recovery: Ayurveda Abhyanga & Sound Healing',
    category: 'Trekking Guides',
    path: '/guides/post-trek-ayurveda-sound-healing-recovery',
    summary: 'Guided post-expedition recovery in Pokhara and Kathmandu combining Abhyanga massage and Himalayan singing bowls.',
  },
];

const toToolResult = (payload: unknown) => ({
  content: [
    {
      type: 'text',
      text: typeof payload === 'string' ? payload : JSON.stringify(payload, null, 2),
    },
  ],
  structuredContent:
    typeof payload === 'object' && payload !== null ? payload : { value: payload },
});

const buildWebMcpTools = (options: WebMcpRegistrationOptions): WebMcpToolDefinition[] => [
  {
    name: 'list_expedition_packages',
    title: 'List Expedition & Pilgrimage Packages',
    description:
      'Retrieve Himalayan trekking expeditions (Everest Base Camp, Annapurna Circuit, Manaslu), Kailash Mansarovar Yatra 2027-28 routes, and Pure Veg/Jain Indian tourist packages with USD pricing.',
    annotations: {
      readOnlyHint: true,
      consequentialHint: false,
      idempotentHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        category: {
          type: 'string',
          enum: ['all', 'treks', 'kailash', 'indianTours'],
          description: 'Optional package category filter',
        },
      },
    },
    execute: async (input) => {
      const res = await fetch('/api/packages');
      const data = await res.json();
      const cat = String(input?.category || 'all');
      const out =
        cat === 'treks'
          ? { treks: data.treks }
          : cat === 'kailash'
            ? { kailashYatra: data.kailashYatra }
            : cat === 'indianTours'
              ? { indianTours: data.indianTours }
              : data;
      return toToolResult(out);
    },
  },
  {
    name: 'estimate_trip_cost',
    title: 'Estimate Package Tariff by Group Size & Currency',
    description:
      'Calculate an instant estimated total tariff in USD, INR, NPR, EUR, GBP, or AUD for any Himalayan trek, Kailash Yatra route, or Indian pilgrimage package.',
    annotations: {
      readOnlyHint: true,
      consequentialHint: false,
      idempotentHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['packageId'],
      properties: {
        packageId: {
          type: 'string',
          enum: Object.keys(PACKAGE_PRICES_USD),
          description: 'Package identifier to price',
        },
        travelers: {
          type: 'integer',
          minimum: 1,
          maximum: 50,
          description: 'Number of travelers (defaults to 1)',
        },
        currency: {
          type: 'string',
          enum: ['USD', 'INR', 'NPR', 'EUR', 'GBP', 'AUD'],
          description: 'Quote currency (defaults to USD)',
        },
      },
    },
    execute: (input) => {
      const pkgId = String(input?.packageId || 'everest-base-camp');
      const pkg = PACKAGE_PRICES_USD[pkgId];
      if (!pkg) {
        return toToolResult({ error: 'Unknown packageId', availableIds: Object.keys(PACKAGE_PRICES_USD) });
      }
      const count = Math.max(1, Math.min(50, Math.round(Number(input?.travelers) || 1)));
      const curr = String(input?.currency || 'USD').toUpperCase();
      const rate = RATES_FALLBACK[curr] ?? 1.0;
      const perPerson = Math.round(pkg.priceUSD * rate * 100) / 100;
      return toToolResult({
        packageId: pkgId,
        title: pkg.title,
        travelers: count,
        currency: RATES_FALLBACK[curr] ? curr : 'USD',
        perPersonAmount: perPerson,
        estimatedTotal: Math.round(perPerson * count * 100) / 100,
        basePriceUSD: pkg.priceUSD,
        pageUrl: `https://overseastravelsassistance.com${pkg.path}`,
      });
    },
  },
  {
    name: 'search_field_guides',
    title: 'Search Himalayan Field Guides',
    description:
      'Search physician-reviewed Nepal trekking, altitude sickness (SpO2), Kailash route comparison, Jain kitchen protocol, and Indian entry requirement guides.',
    annotations: {
      readOnlyHint: true,
      consequentialHint: false,
      idempotentHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        query: {
          type: 'string',
          description: 'Optional keyword filter such as altitude, jain, kailash, voter id, gear, or manaslu',
        },
      },
    },
    execute: (input) => {
      const q = String(input?.query || '').toLowerCase().trim();
      const matches = FIELD_GUIDES.filter((g) => {
        if (!q) return true;
        return (
          g.title.toLowerCase().includes(q) ||
          g.category.toLowerCase().includes(q) ||
          g.summary.toLowerCase().includes(q)
        );
      }).map((g) => ({
        title: g.title,
        category: g.category,
        summary: g.summary,
        url: `https://overseastravelsassistance.com${g.path}`,
      }));
      return toToolResult({ query: q || 'all', count: matches.length, guides: matches });
    },
  },
  {
    name: 'get_nepal_entry_requirements',
    title: 'Get Nepal & Tibet Entry Rules',
    description:
      'Retrieve entry document rules, visa status, currency/UPI tips, and trekking permit requirements for Nepal and Kailash Mansarovar (Tibet).',
    annotations: {
      readOnlyHint: true,
      consequentialHint: false,
      idempotentHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        destination: {
          type: 'string',
          enum: ['nepal-general', 'everest', 'annapurna', 'manaslu', 'kailash-tibet', 'lapcha-nepal'],
          description: 'Target destination or route',
        },
      },
    },
    execute: (input) => {
      const dest = String(input?.destination || 'nepal-general');
      const info: Record<string, Record<string, unknown>> = {
        'nepal-general': {
          indianCitizens: 'Zero visa required. Enter with valid Indian Passport or original Election Commission Voter ID card.',
          otherNationalities: 'Visa on arrival available at Tribhuvan International Airport (KTM) and major land borders.',
          currency: 'Clean INR 100 & 200 notes accepted at 1 INR = 1.60 NPR; cross-border UPI supported at major hotels.',
        },
        everest: {
          permits: ['Khumbu Pasang Lhamu Rural Municipality Permit', 'Sagarmatha National Park Entry Permit'],
          medicalNote: 'Acclimatization days built in at Namche (3,440m) and Dingboche (4,410m) with twice-daily SpO2 checks.',
        },
        annapurna: {
          permits: ['Annapurna Conservation Area Permit (ACAP)', 'TIMS Card'],
          access: 'Overland trailhead access via Besisahar to Dharapani (no mountain flight required).',
        },
        manaslu: {
          permits: ['Restricted Area Permit (RAP)', 'Manaslu Conservation Area Permit (MCAP)', 'ACAP exit permit'],
          groupRule: 'Minimum 2 trekkers and a licensed Nepali guide required by Nepal regulations.',
        },
        'kailash-tibet': {
          documents: 'Passport with 6+ months validity required for all nationalities including Indian citizens.',
          permits: 'Tibet Travel Permit and Chinese Group Visa processed by Overseas Travel Assistance Nepal.',
        },
        'lapcha-nepal': {
          documents: 'Stays entirely inside Nepal — zero Chinese visa required. Indian Passport or Voter ID accepted.',
          highlight: 'Remote Humla route offering sacred Mount Kailash and Lake Mansarovar views from Lapcha Syar Pass.',
        },
      };
      return toToolResult({ destination: dest, details: info[dest] ?? info['nepal-general'] });
    },
  },
  {
    name: 'get_exchange_rates',
    title: 'Get Multi-Currency Exchange Rates',
    description:
      'Fetch reference exchange rates for USD, INR, NPR, EUR, GBP, and AUD used for expedition tariff quotes.',
    annotations: {
      readOnlyHint: true,
      consequentialHint: false,
      idempotentHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {},
    },
    execute: async () => {
      const res = await fetch('/api/rates');
      return toToolResult(await res.json());
    },
  },
  {
    name: 'get_contact_info',
    title: 'Get Operations Desk Contact Info',
    description:
      'Retrieve verified 24/7 India (Sitamarhi) and Nepal (Kathmandu) WhatsApp hotlines, official email, address, and Govt. of India registration details.',
    annotations: {
      readOnlyHint: true,
      consequentialHint: false,
      idempotentHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {},
    },
    execute: async () => {
      const res = await fetch('/api/health');
      const data = await res.json();
      return toToolResult({
        company: data.service,
        registrationNumber: data.registrationNumber,
        officialEmail: data.officialEmail,
        hotlineIndia: data.hotlineIndia,
        whatsappIndia: 'https://wa.me/9157655752',
        hotlineNepal: data.hotlineNepal,
        whatsappNepal: 'https://wa.me/9779812117278',
        indiaOffice:
          'Ground Floor, Bldg No. 00, Shrikhandi Bhitta, Bhithamore, Sitamarhi, Bihar 843331',
        nepalHub: 'Thamel Operations Hub, Kathmandu 44600, Nepal',
      });
    },
  },
  {
    name: 'convert_package_currency',
    title: 'Switch Tariff Display Currency',
    description:
      'Switch displayed expedition tariff currency on the page across USD, INR, NPR, EUR, GBP, and AUD.',
    annotations: {
      readOnlyHint: false,
      consequentialHint: false,
      idempotentHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['currencyCode'],
      properties: {
        currencyCode: {
          type: 'string',
          enum: ['USD', 'INR', 'NPR', 'EUR', 'GBP', 'AUD'],
          description: 'Three-letter currency code',
        },
      },
    },
    execute: async (input) => {
      const code = String(input?.currencyCode || 'USD').toUpperCase();
      options.onSelectCurrency(code);
      const res = await fetch('/api/rates');
      const rates = await res.json();
      return toToolResult({
        activeCurrency: code,
        rateToUSD: rates?.rates?.[code] ?? 1,
      });
    },
  },
  {
    name: 'filter_trek_catalog',
    title: 'Filter Himalayan Trek Catalog',
    description:
      'Filter the Himalayan trek catalog by region, difficulty level, and duration and scroll to the catalog.',
    annotations: {
      readOnlyHint: true,
      consequentialHint: false,
      idempotentHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        region: {
          type: 'string',
          enum: ['all', 'Everest', 'Annapurna', 'Mardi', 'Manaslu', 'Langtang', 'Mustang'],
          description: 'Himalayan trekking region filter',
        },
        difficulty: {
          type: 'string',
          enum: ['all', 'Moderate', 'Challenging', 'Strenuous'],
          description: 'Trek difficulty filter',
        },
        duration: {
          type: 'string',
          enum: ['all', 'short', 'medium', 'long'],
          description: 'Duration bucket: short (1-7d), medium (8-12d), long (13-17d)',
        },
      },
    },
    execute: (input) => {
      const region = String(input?.region || 'all');
      const difficulty = String(input?.difficulty || 'all');
      const duration = String(input?.duration || 'all');
      options.onFilterTreks(region, difficulty, duration);
      options.onSelectSection('treks');
      return toToolResult({ filtered: true, region, difficulty, duration });
    },
  },
  {
    name: 'open_package_page',
    title: 'Open Dedicated Package or Guide Page',
    description:
      'Navigate the browser directly to a dedicated Himalayan trek, Kailash Yatra, Muktinath, Jain tours, or field guide page.',
    annotations: {
      readOnlyHint: true,
      consequentialHint: false,
      idempotentHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['path'],
      properties: {
        path: {
          type: 'string',
          enum: [
            '/',
            '/everest-base-camp-trek',
            '/annapurna-circuit-trek',
            '/manaslu-circuit-trek',
            '/kailash-mansarovar-yatra',
            '/muktinath-jomsom-yatra',
            '/jain-vegetarian-tours',
            '/pashupatinath-pokhara-tour',
            '/guides',
            '/guides/himalayan-trekking-teahouses-seasons-manaslu-everest-guide',
            '/guides/altitude-sickness-spo2-acclimatization-guide',
            '/guides/kailash-mansarovar-routes-2026-comparison',
            '/guides/pure-veg-jain-maharaj-kitchen-himalayas',
            '/guides/indian-tourists-nepal-entry-documents',
            '/guides/everest-base-camp-training-gear-checklist',
            '/guides/post-trek-ayurveda-sound-healing-recovery',
            '/about',
            '/contact',
          ],
          description: 'Canonical site path to open',
        },
      },
    },
    execute: (input) => {
      const target = String(input?.path || '/');
      if (target.startsWith('/') && !target.startsWith('//')) {
        window.location.href = target;
        return toToolResult({ navigatingTo: target });
      }
      return toToolResult({ error: 'Invalid path' });
    },
  },
  {
    name: 'navigate_to_section',
    title: 'Scroll to Homepage Section',
    description:
      'Scroll smoothly to a key page section or open the inquiry modal for a specific expedition.',
    annotations: {
      readOnlyHint: true,
      consequentialHint: false,
      idempotentHint: true,
      destructiveHint: false,
      openWorldHint: false,
    },
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['sectionId'],
      properties: {
        sectionId: {
          type: 'string',
          enum: [
            'kailash-mansarovar',
            'indian-tourists',
            'treks',
            'price-list',
            'medical',
            'wellness',
            'medical-tourism',
            'blog',
            'contact',
          ],
          description: 'Target DOM section identifier',
        },
        openInquirySubject: {
          type: 'string',
          description: 'Optional expedition subject to prefill in the inquiry modal',
        },
      },
    },
    execute: (input) => {
      const sectionId = String(input?.sectionId || 'treks');
      options.onSelectSection(sectionId);
      if (input?.openInquirySubject) {
        options.onOpenInquiry(String(input.openInquirySubject));
      }
      return toToolResult({ navigatedTo: sectionId });
    },
  },
  {
    name: 'submit_travel_inquiry',
    title: 'Submit Travel & Expedition Inquiry',
    description:
      'Submit a custom expedition, Kailash Mansarovar Yatra 2027-28, or Indian Darshan package inquiry to Overseas Travel Assistance Nepal.',
    annotations: {
      readOnlyHint: false,
      consequentialHint: true,
      idempotentHint: false,
      destructiveHint: false,
      openWorldHint: true,
    },
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['name', 'phone'],
      properties: {
        name: { type: 'string', description: 'Traveler full name' },
        phone: { type: 'string', description: 'WhatsApp or phone number with country code' },
        email: { type: 'string', description: 'Optional email address' },
        service: { type: 'string', description: 'Package or trek name' },
        notes: { type: 'string', description: 'Dates, group size, Pure Veg/Jain food notes' },
      },
    },
    execute: async (input) => {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input ?? {}),
      });
      return toToolResult(await res.json());
    },
  },
];

function applyToolsToContext(
  mc: NonNullable<Navigator['modelContext']>,
  tools: WebMcpToolDefinition[]
) {
  if (typeof mc.registerTool === 'function') {
    const existingNames = new Set<string>();
    if (typeof mc.getTools === 'function') {
      try {
        for (const t of mc.getTools() || []) {
          if (t && typeof t.name === 'string') existingNames.add(t.name);
        }
      } catch {
        // Ignore if getTools throws
      }
    }
    for (const tool of tools) {
      if (existingNames.has(tool.name) && typeof mc.unregisterTool === 'function') {
        try {
          mc.unregisterTool(tool.name);
        } catch {
          // Ignore if unregister fails
        }
      }
      try {
        mc.registerTool(tool);
      } catch {
        try {
          mc.registerTool({
            name: tool.name,
            description: tool.description,
            inputSchema: tool.inputSchema,
            execute: tool.execute,
          });
        } catch {
          // Ignore duplicate tool errors in locked contexts
        }
      }
    }
    return;
  }
  if (typeof mc.provideContext === 'function') {
    mc.provideContext({ tools });
  }
}

export function registerWebMcpTools(options: WebMcpRegistrationOptions): () => void {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return () => {};
  }

  const tools = buildWebMcpTools(options);

  try {
    const existingDoc = typeof document !== 'undefined' ? document.modelContext : undefined;
    const existingNav = navigator.modelContext;
    if (!existingDoc && !existingNav) {
      const registered = new Map<string, WebMcpToolDefinition>();
      const listeners = new Set<(evt: Event) => void>();
      const notify = () => {
        const evt = new Event('toolchange');
        listeners.forEach((fn) => {
          try {
            fn(evt);
          } catch {
            // ignore
          }
        });
      };
      const shared = {
        provideContext: (ctx: { tools: WebMcpToolDefinition[] }) => {
          registered.clear();
          for (const tool of ctx.tools) registered.set(tool.name, tool);
          notify();
        },
        registerTool: (tool: WebMcpToolDefinition, opts?: { signal?: AbortSignal }) => {
          registered.set(tool.name, tool);
          opts?.signal?.addEventListener(
            'abort',
            () => {
              registered.delete(tool.name);
              notify();
            },
            { once: true }
          );
          notify();
        },
        unregisterTool: (name: string) => {
          if (registered.delete(name)) notify();
        },
        clearContext: () => {
          registered.clear();
          notify();
        },
        getTools: () => Array.from(registered.values()),
        addEventListener: (type: string, listener: (evt: Event) => void) => {
          if (type === 'toolchange') listeners.add(listener);
        },
        removeEventListener: (type: string, listener: (evt: Event) => void) => {
          if (type === 'toolchange') listeners.delete(listener);
        },
      };
      if (typeof document !== 'undefined') {
        Object.defineProperty(document, 'modelContext', {
          configurable: true,
          enumerable: true,
          writable: true,
          value: shared,
        });
      }
      Object.defineProperty(navigator, 'modelContext', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: shared,
      });
    }

    if (typeof document !== 'undefined' && document.modelContext) {
      applyToolsToContext(document.modelContext, tools);
    }
    if (navigator.modelContext && navigator.modelContext !== document.modelContext) {
      applyToolsToContext(navigator.modelContext, tools);
    }
    window.dispatchEvent(new CustomEvent('webmcp:ready', { detail: { count: tools.length } }));
  } catch {
    // Gracefully ignore in locked browser contexts
  }

  return () => {};
}
