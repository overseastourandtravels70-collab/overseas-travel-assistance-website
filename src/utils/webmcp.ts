import { WebMcpToolDefinition } from '../types.ts';

interface WebMcpRegistrationOptions {
  onSelectSection: (sectionId: string) => void;
  onSelectCurrency: (currencyCode: string) => void;
  onFilterTreks: (region: string, difficulty: string, duration: string) => void;
  onOpenInquiry: (subject?: string) => void;
}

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
    name: 'get_exchange_rates',
    title: 'Get Multi-Currency Exchange Rates',
    description:
      'Fetch reference exchange rates for USD, INR, NPR, EUR, GBP, and AUD used for expedition tariff quotes.',
    annotations: {
      readOnlyHint: true,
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
    for (const tool of tools) {
      try {
        mc.unregisterTool?.(tool.name);
      } catch {
        // Ignore if not previously registered
      }
      try {
        mc.registerTool(tool);
      } catch {
        // Ignore duplicate tool errors if unregisterTool is unavailable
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
    if (!navigator.modelContext) {
      const registered = new Map<string, WebMcpToolDefinition>();
      Object.defineProperty(navigator, 'modelContext', {
        configurable: true,
        enumerable: true,
        writable: true,
        value: {
          provideContext: (ctx: { tools: WebMcpToolDefinition[] }) => {
            registered.clear();
            for (const tool of ctx.tools) {
              registered.set(tool.name, tool);
            }
          },
          registerTool: (tool: WebMcpToolDefinition) => {
            registered.set(tool.name, tool);
          },
          unregisterTool: (name: string) => {
            registered.delete(name);
          },
          clearContext: () => {
            registered.clear();
          },
          getTools: () => Array.from(registered.values()),
        },
      });
    }

    if (navigator.modelContext) {
      applyToolsToContext(navigator.modelContext, tools);
    }
    if (
      typeof document !== 'undefined' &&
      document.modelContext &&
      document.modelContext !== navigator.modelContext
    ) {
      applyToolsToContext(document.modelContext, tools);
    }
    window.dispatchEvent(new CustomEvent('webmcp:ready', { detail: { count: tools.length } }));
  } catch {
    // Gracefully ignore in locked browser contexts
  }

  // Intentionally keep WebMCP tools registered across React lifecycle transitions
  // so in-browser agents always discover the complete tool catalog.
  return () => {};
}
