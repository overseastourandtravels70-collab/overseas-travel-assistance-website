import { WebMcpToolDefinition } from '../types.ts';

interface WebMcpRegistrationOptions {
  onSelectSection: (sectionId: string) => void;
  onSelectCurrency: (currencyCode: string) => void;
  onFilterTreks: (region: string, difficulty: string, duration: string) => void;
  onOpenInquiry: (subject?: string) => void;
}

const buildWebMcpTools = (options: WebMcpRegistrationOptions): WebMcpToolDefinition[] => [
  {
    name: 'list_expedition_packages',
    description:
      'Retrieve Himalayan trekking expeditions, Kailash Mansarovar Yatra 2027-28 routes, and Indian tourist packages with USD pricing.',
    annotations: { readOnlyHint: true },
    inputSchema: {
      type: 'object',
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
      if (cat === 'treks') return { treks: data.treks };
      if (cat === 'kailash') return { kailashYatra: data.kailashYatra };
      if (cat === 'indianTours') return { indianTours: data.indianTours };
      return data;
    },
  },
  {
    name: 'convert_package_currency',
    description:
      'Switch displayed expedition tariff currency on the page across USD, INR, NPR, EUR, GBP, and AUD.',
    inputSchema: {
      type: 'object',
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
      return {
        activeCurrency: code,
        rateToUSD: rates?.rates?.[code] ?? 1,
      };
    },
  },
  {
    name: 'filter_trek_catalog',
    description:
      'Filter the Himalayan trek catalog by region, difficulty level, and duration and scroll to the catalog.',
    inputSchema: {
      type: 'object',
      properties: {
        region: { type: 'string', description: 'e.g. all, Everest, Annapurna, Manaslu, Langtang' },
        difficulty: { type: 'string', description: 'e.g. all, Moderate, Challenging, Strenuous' },
        duration: { type: 'string', description: 'e.g. all, short, medium, long' },
      },
    },
    execute: (input) => {
      const region = String(input?.region || 'all');
      const difficulty = String(input?.difficulty || 'all');
      const duration = String(input?.duration || 'all');
      options.onFilterTreks(region, difficulty, duration);
      options.onSelectSection('treks');
      return { filtered: true, region, difficulty, duration };
    },
  },
  {
    name: 'submit_travel_inquiry',
    description:
      'Submit a custom expedition, Kailash Yatra, or Indian Darshan package inquiry to Overseas Travel Assistance Nepal.',
    inputSchema: {
      type: 'object',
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
      return res.json();
    },
  },
  {
    name: 'navigate_to_section',
    description:
      'Scroll smoothly to a key page section or open the inquiry modal for a specific expedition.',
    annotations: { readOnlyHint: true },
    inputSchema: {
      type: 'object',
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
        },
        openInquirySubject: { type: 'string' },
      },
    },
    execute: (input) => {
      const sectionId = String(input?.sectionId || 'treks');
      options.onSelectSection(sectionId);
      if (input?.openInquirySubject) {
        options.onOpenInquiry(String(input.openInquirySubject));
      }
      return { navigatedTo: sectionId };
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
        // Ignore duplicate tool error if unregisterTool is unsupported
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
    if (typeof document !== 'undefined' && document.modelContext && document.modelContext !== navigator.modelContext) {
      applyToolsToContext(document.modelContext, tools);
    }
  } catch {
    // Gracefully ignore in locked browser contexts
  }

  return () => {
    try {
      const contexts = [
        navigator.modelContext,
        typeof document !== 'undefined' ? document.modelContext : undefined,
      ];
      for (const mc of contexts) {
        if (mc?.unregisterTool) {
          tools.forEach((tool) => {
            try {
              mc.unregisterTool?.(tool.name);
            } catch {
              // Ignore cleanup errors
            }
          });
        }
      }
    } catch {
      // Ignore cleanup errors
    }
  };
}
