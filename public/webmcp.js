/* Overseas Travel Assistance Nepal — WebMCP Tool Registry (W3C WebMCP compatible) */
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return;

  function toToolResult(payload) {
    return {
      content: [
        {
          type: 'text',
          text: typeof payload === 'string' ? payload : JSON.stringify(payload, null, 2),
        },
      ],
      structuredContent: typeof payload === 'object' && payload !== null ? payload : { value: payload },
    };
  }

  function createFallbackContext() {
    var registry = new Map();
    return {
      registerTool: function (tool) {
        if (tool && typeof tool.name === 'string') {
          registry.set(tool.name, tool);
        }
      },
      unregisterTool: function (name) {
        registry.delete(name);
      },
      provideContext: function (ctx) {
        registry.clear();
        if (ctx && Array.isArray(ctx.tools)) {
          ctx.tools.forEach(function (tool) {
            if (tool && typeof tool.name === 'string') {
              registry.set(tool.name, tool);
            }
          });
        }
      },
      clearContext: function () {
        registry.clear();
      },
      getTools: function () {
        return Array.from(registry.values());
      },
    };
  }

  function ensureModelContext() {
    try {
      if (!navigator.modelContext) {
        Object.defineProperty(navigator, 'modelContext', {
          configurable: true,
          enumerable: true,
          writable: true,
          value: createFallbackContext(),
        });
      }
    } catch (e) {
      // Locked native navigator.modelContext — use existing object as-is
    }
    return navigator.modelContext || (typeof document !== 'undefined' ? document.modelContext : null);
  }

  var baseTools = [
    {
      name: 'list_expedition_packages',
      title: 'List Expedition & Pilgrimage Packages',
      description:
        'Retrieve Himalayan trekking expeditions (Everest Base Camp, Annapurna Circuit, Manaslu), Kailash Mansarovar Yatra 2027-28 routes, and Pure Veg/Jain Indian tourist packages with transparent USD pricing.',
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
      execute: function (input) {
        return fetch('/api/packages')
          .then(function (r) { return r.json(); })
          .then(function (data) {
            var cat = input && input.category ? String(input.category) : 'all';
            var out =
              cat === 'treks'
                ? { treks: data.treks }
                : cat === 'kailash'
                  ? { kailashYatra: data.kailashYatra }
                  : cat === 'indianTours'
                    ? { indianTours: data.indianTours }
                    : data;
            return toToolResult(out);
          });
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
      execute: function () {
        return fetch('/api/rates')
          .then(function (r) { return r.json(); })
          .then(toToolResult);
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
      execute: function () {
        return fetch('/api/health')
          .then(function (r) { return r.json(); })
          .then(function (data) {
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
          });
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
      execute: function (input) {
        var target = input && input.path ? String(input.path) : '/';
        if (target.charAt(0) === '/' && target.indexOf('//') !== 0) {
          window.location.href = target;
          return toToolResult({ navigatingTo: target });
        }
        return toToolResult({ error: 'Invalid path' });
      },
    },
    {
      name: 'submit_travel_inquiry',
      title: 'Submit Travel & Expedition Inquiry',
      description:
        'Submit a custom expedition, Kailash Mansarovar Yatra 2027-28, or Indian Darshan inquiry directly to Overseas Travel Assistance Nepal.',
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
          name: { type: 'string', description: 'Lead traveler full name' },
          phone: { type: 'string', description: 'WhatsApp or phone number with country code' },
          email: { type: 'string', description: 'Optional email address' },
          service: { type: 'string', description: 'Requested trek, Kailash route, or package name' },
          notes: {
            type: 'string',
            description: 'Preferred dates, group size, and Pure Veg or Jain dietary notes',
          },
        },
      },
      execute: function (input) {
        return fetch('/api/inquiry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(input || {}),
        })
          .then(function (r) { return r.json(); })
          .then(toToolResult);
      },
    },
  ];

  function registerAll(mc, tools) {
    if (!mc) return;
    if (typeof mc.registerTool === 'function') {
      tools.forEach(function (tool) {
        try {
          if (typeof mc.unregisterTool === 'function') {
            mc.unregisterTool(tool.name);
          }
        } catch (e) {}
        try {
          mc.registerTool(tool);
        } catch (e) {}
      });
      return;
    }
    if (typeof mc.provideContext === 'function') {
      try {
        mc.provideContext({ tools: tools });
      } catch (e) {}
    }
  }

  var mc = ensureModelContext();
  var docMc = typeof document !== 'undefined' ? document.modelContext : null;
  if (mc) registerAll(mc, baseTools);
  if (docMc && docMc !== mc) registerAll(docMc, baseTools);

  window.__OTA_WEBMCP_BASE_TOOLS__ = baseTools;
  try {
    window.dispatchEvent(new CustomEvent('webmcp:ready', { detail: { count: baseTools.length } }));
  } catch (e) {}
})();
