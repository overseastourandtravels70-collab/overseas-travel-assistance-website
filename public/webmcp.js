/* Overseas Travel Assistance Nepal — W3C WebMCP Tool Registry (document.modelContext + navigator.modelContext) */
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return;

  var RATES_FALLBACK = { USD: 1.0, INR: 84.5, NPR: 135.2, EUR: 0.92, GBP: 0.79, AUD: 1.52 };

  var PACKAGE_PRICES_USD = {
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

  var FIELD_GUIDES = [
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

  function toToolResult(payload) {
    return {
      content: [
        {
          type: 'text',
          text: typeof payload === 'string' ? payload : JSON.stringify(payload, null, 2),
        },
      ],
      structuredContent:
        typeof payload === 'object' && payload !== null ? payload : { value: payload },
    };
  }

  function createSharedContext() {
    var registry = new Map();
    var listeners = new Set();

    function notify() {
      var evt = null;
      try {
        evt = new Event('toolchange');
      } catch (e) {
        evt = { type: 'toolchange' };
      }
      listeners.forEach(function (fn) {
        try {
          fn(evt);
        } catch (e) {}
      });
    }

    return {
      registerTool: function (tool, options) {
        if (!tool || typeof tool.name !== 'string') return;
        registry.set(tool.name, tool);
        if (options && options.signal && typeof options.signal.addEventListener === 'function') {
          var toolName = tool.name;
          options.signal.addEventListener(
            'abort',
            function () {
              registry.delete(toolName);
              notify();
            },
            { once: true }
          );
        }
        notify();
      },
      unregisterTool: function (name) {
        if (registry.delete(name)) notify();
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
        notify();
      },
      clearContext: function () {
        registry.clear();
        notify();
      },
      getTools: function () {
        return Array.from(registry.values());
      },
      addEventListener: function (type, listener) {
        if (type === 'toolchange' && typeof listener === 'function') {
          listeners.add(listener);
        }
      },
      removeEventListener: function (type, listener) {
        if (type === 'toolchange') {
          listeners.delete(listener);
        }
      },
      dispatchEvent: function (evt) {
        if (evt && evt.type === 'toolchange') {
          notify();
        }
        return true;
      },
    };
  }

  function getNativeContexts() {
    var targets = [];
    try {
      if (typeof navigator !== 'undefined' && navigator.modelContext) {
        targets.push(navigator.modelContext);
      }
    } catch (e) {}
    try {
      if (
        typeof document !== 'undefined' &&
        document.modelContext &&
        targets.indexOf(document.modelContext) === -1
      ) {
        targets.push(document.modelContext);
      }
    } catch (e) {}
    return targets;
  }

  function ensureFallbackContextIfEmpty() {
    var targets = getNativeContexts();
    if (targets.length > 0) return targets;
    var shared = createSharedContext();
    try {
      if (typeof document !== 'undefined' && !document.modelContext) {
        Object.defineProperty(document, 'modelContext', {
          configurable: true,
          enumerable: true,
          writable: true,
          value: shared,
        });
      }
    } catch (e) {}
    try {
      if (!navigator.modelContext) {
        Object.defineProperty(navigator, 'modelContext', {
          configurable: true,
          enumerable: true,
          writable: true,
          value: shared,
        });
      }
    } catch (e) {}
    return getNativeContexts();
  }

  var baseTools = [
    {
      name: 'list_expedition_packages',
      title: 'List Expedition & Pilgrimage Packages',
      description:
        'Retrieve Himalayan trekking expeditions (Everest Base Camp, Annapurna Circuit, Manaslu), Kailash Mansarovar Yatra 2027-28 routes, and Pure Veg/Jain Indian tourist packages with transparent USD pricing.',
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
      execute: function (input) {
        return fetch('/api/packages')
          .then(function (r) {
            return r.json();
          })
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
      execute: function (input) {
        var pkgId = input && input.packageId ? String(input.packageId) : 'everest-base-camp';
        var pkg = PACKAGE_PRICES_USD[pkgId];
        if (!pkg) return toToolResult({ error: 'Unknown packageId', availableIds: Object.keys(PACKAGE_PRICES_USD) });
        var count = Math.max(1, Math.min(50, Math.round(Number(input && input.travelers) || 1)));
        var curr = input && input.currency ? String(input.currency).toUpperCase() : 'USD';
        var rate = RATES_FALLBACK[curr] || 1.0;
        var perPerson = Math.round(pkg.priceUSD * rate * 100) / 100;
        return toToolResult({
          packageId: pkgId,
          title: pkg.title,
          travelers: count,
          currency: RATES_FALLBACK[curr] ? curr : 'USD',
          perPersonAmount: perPerson,
          estimatedTotal: Math.round(perPerson * count * 100) / 100,
          basePriceUSD: pkg.priceUSD,
          pageUrl: 'https://overseastravelsassistance.com' + pkg.path,
          note: 'Reference estimate. Contact WhatsApp +91 9157655752 or +977 9812117278 for group quotes and exact departure dates.',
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
      execute: function (input) {
        var q = input && input.query ? String(input.query).toLowerCase().trim() : '';
        var matches = FIELD_GUIDES.filter(function (g) {
          if (!q) return true;
          return (
            g.title.toLowerCase().indexOf(q) !== -1 ||
            g.category.toLowerCase().indexOf(q) !== -1 ||
            g.summary.toLowerCase().indexOf(q) !== -1
          );
        }).map(function (g) {
          return {
            title: g.title,
            category: g.category,
            summary: g.summary,
            url: 'https://overseastravelsassistance.com' + g.path,
          };
        });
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
      execute: function (input) {
        var dest = input && input.destination ? String(input.destination) : 'nepal-general';
        var info = {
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
        return toToolResult({ destination: dest, details: info[dest] || info['nepal-general'] });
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
      execute: function () {
        return fetch('/api/rates')
          .then(function (r) {
            return r.json();
          })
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
      execute: function () {
        return fetch('/api/health')
          .then(function (r) {
            return r.json();
          })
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
          .then(function (r) {
            return r.json();
          })
          .then(toToolResult);
      },
    },
  ];

  var tracked =
    window.__OTA_WEBMCP_REGISTERED__ || (window.__OTA_WEBMCP_REGISTERED__ = new WeakMap());

  function registerAll(mc, tools) {
    if (!mc) return;
    var seen = tracked.get(mc);
    if (!seen) {
      seen = new Set();
      tracked.set(mc, seen);
    }
    if (typeof mc.registerTool === 'function') {
      if (typeof mc.getTools === 'function') {
        try {
          var current = mc.getTools() || [];
          current.forEach(function (t) {
            if (t && typeof t.name === 'string') seen.add(t.name);
          });
        } catch (e) {}
      }
      tools.forEach(function (tool) {
        if (!tool || seen.has(tool.name)) return;
        var cleanTool = {
          name: tool.name,
          description: tool.description,
          inputSchema: tool.inputSchema,
          execute: tool.execute,
        };
        var withReadOnly = tool.annotations && typeof tool.annotations.readOnlyHint === 'boolean'
          ? {
              name: tool.name,
              description: tool.description,
              inputSchema: tool.inputSchema,
              annotations: { readOnlyHint: tool.annotations.readOnlyHint },
              execute: tool.execute,
            }
          : cleanTool;
        try {
          var res = mc.registerTool(withReadOnly);
          seen.add(tool.name);
          if (res && typeof res.catch === 'function') {
            res.catch(function () {});
          }
        } catch (e) {
          try {
            var res2 = mc.registerTool(cleanTool);
            seen.add(tool.name);
            if (res2 && typeof res2.catch === 'function') {
              res2.catch(function () {});
            }
          } catch (e2) {}
        }
      });
      return;
    }
    if (typeof mc.provideContext === 'function' && seen.size === 0) {
      try {
        var provideRes = mc.provideContext({
          tools: tools.map(function (t) {
            return {
              name: t.name,
              description: t.description,
              inputSchema: t.inputSchema,
              execute: t.execute,
            };
          }),
        });
        tools.forEach(function (t) {
          seen.add(t.name);
        });
        if (provideRes && typeof provideRes.catch === 'function') {
          provideRes.catch(function () {});
        }
      } catch (e) {}
    }
  }

  function runRegistration(allowFallback) {
    var contexts = allowFallback ? ensureFallbackContextIfEmpty() : getNativeContexts();
    contexts.forEach(function (mc) {
      registerAll(mc, baseTools);
    });
  }

  window.__OTA_WEBMCP_BASE_TOOLS__ = baseTools;
  runRegistration(false);
  if (typeof document !== 'undefined') {
    document.addEventListener(
      'DOMContentLoaded',
      function () {
        runRegistration(false);
      },
      { once: true }
    );
  }
  window.addEventListener(
    'load',
    function () {
      runRegistration(true);
    },
    { once: true }
  );
  try {
    window.dispatchEvent(new CustomEvent('webmcp:ready', { detail: { count: baseTools.length } }));
  } catch (e) {}
})();
