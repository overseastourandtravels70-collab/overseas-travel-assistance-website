import { BlogPost } from '../types.ts';
import heroEverestImg from '../assets/images/hero_everest_ridge_1795333824806.webp';
import kailashDawnImg from '../assets/images/kailash_mansarovar_dawn_1795333824140.webp';
import langtangLakeImg from '../assets/images/langtang_glacial_lake_1795333823500.webp';
import kathmanduStupaImg from '../assets/images/kathmandu_heritage_stupa_1795333823857.webp';
import wellnessRetreatImg from '../assets/images/himalayan_wellness_retreat_1795333824313.webp';

export const blogPosts: BlogPost[] = [
  {
    id: 'himalayan-trekking-unhurried-guide',
    slug: 'himalayan-trekking-teahouses-seasons-manaslu-everest-guide',
    title: 'Trekking in the Himalayas: Teahouses, Seasons & Why the Mountains Never Rush Anyone',
    excerpt:
      'From stone-stepped villages draped in prayer flags to hot dal bhat beside a teahouse stove—a grounded guide for first-time and returning trekkers covering seasons, altitude above 3,000m, local guides, and quieter alternatives like Manaslu.',
    category: 'Trekking Guides',
    publishedAt: 'December 01, 2026',
    readTime: '6 min read',
    author: 'Overseas Editorial & Field Team',
    authorRole: 'Kathmandu & Sitamarhi Trail Desk',
    image: '/assets/aistudio/Screenshot_1-12-2026_111220_gemini.google.com_d5074e1a.jpeg',
    featured: true,
    relatedInquirySubject: 'Himalayan Trekking Guidance (Everest, Manaslu & Beginner Routes)',
    keyTakeaways: [
      'Teahouse routes keep your pack light with hot dal bhat and warm dining-hall stoves at the end of every walk.',
      'Autumn brings crystal post-rain skies, spring brings blooming rhododendrons, winter keeps lower trails peaceful, and Upper Mustang stays dry in monsoon.',
      'Above 3,000 meters, steady pacing, drinking water, layered clothing, stair training, and a reusable filter bottle make all the difference.',
      'Everest draws global crowds, while routes like the Manaslu Circuit deliver raw high-mountain solitude at an unhurried rhythm.',
    ],
    sections: [
      {
        heading: 'Beyond Sunrise Views: The Rhythm of Daily Walking',
        paragraphs: [
          'Trekking in the Himalayas stands out even if you have never done much multi-day hiking before. Day by day, trails wind through centuries-old mountain villages, rhododendron and pine forests draped in prayer flags, and narrow suspension bridges until you suddenly stand face-to-face with icy massifs rising past eight thousand meters.',
          'While golden sunrises over the summits draw travelers from across the world, it is often the quiet cadence of daily walking—unhurried steps, crisp morning air, and warm village hospitality—that stays with you longest.',
        ],
      },
      {
        heading: 'Teahouse Comfort, Dal Bhat & Picking Your Distance',
        paragraphs: [
          'Unlike remote tent expeditions, most classic corridors in Nepal rely on family-run teahouses. Sleeping indoors lets you carry a much lighter pack and finish each afternoon over steaming plates of dal bhat, noodle soup, or ginger tea—gathered around a wood-heated dining stove swapping stories with trekkers from everywhere.',
          'Shorter scenic routes let newcomers build confidence over four to seven days, whereas higher alpine circuits expand into two-week journeys for trekkers ready to spend extended time above four thousand meters.',
        ],
      },
      {
        heading: 'Choosing the Right Himalayan Season',
        paragraphs: [
          'Every season transforms Nepal’s valleys and high passes differently:',
        ],
        bullets: [
          'Autumn (Oct–Nov): The liveliest season with crisp visibility and cobalt skies immediately following monsoon rains.',
          'Spring (Mar–May): Longer daylight hours, warmer daytime ridges, and entire hillsides exploding with red and pink rhododendrons.',
          'Winter (Dec–Feb): Peaceful, uncrowded lower-elevation trails, though snow frequently closes high mountain passes.',
          'Monsoon (Jun–Aug): Lush, rain-washed middle hills—best swapped for rain-shadow corridors like Upper Mustang that remain remarkably dry.',
        ],
      },
      {
        heading: 'Preparation, Pacing & Leaving Everest’s Crowds Behind',
        paragraphs: [
          'Altitude catches many hikers off guard once trails climb past 3,000 meters, so slowing your pace and drinking plenty of filtered water—from your own reusable bottle with a filter to cut plastic waste—matters just as much as fitness. Practicing on stairs or local hills ahead of departure also makes Nepal’s endless stone steps feel far less surprising.',
          'Because sunlit valleys can feel warm while teahouse nights drop below freezing, breathable layering is essential. Walking with a licensed local guide simplifies permits, sharpens weather decisions, and fills quiet stretches of trail with local history.',
          'Everest Base Camp is naturally the route most travelers hear about first, and its trails carry lively energy—whereas wilder corridors like Manaslu reward trekkers with quiet valleys and deep solitude. Whichever trail you pick, remember one truth: the mountains do not rush anyone.',
        ],
      },
    ],
  },
  {
    id: 'altitude-sickness-spo2-acclimatization',
    slug: 'altitude-sickness-spo2-acclimatization-guide',
    title: 'Altitude Sickness Prevention: SpO2 Benchmarks & Acclimatization Science Above 3,500m',
    excerpt:
      'Understanding barometric oxygen drop, twice-daily pulse oximetry thresholds, Lake Louise Symptom Scoring, and why gradual ascent curves prevent Acute Mountain Sickness on Everest and Kailash routes.',
    category: 'Altitude Medicine',
    publishedAt: 'November 24, 2026',
    readTime: '6 min read',
    author: 'Dr. Rameshwar Adhikari',
    authorRole: 'Wilderness Medicine Advisor · Kathmandu',
    image: heroEverestImg,
    relatedInquirySubject: 'Pre-Trek Medical & Altitude Screening',
    keyTakeaways: [
      'Limit sleeping elevation gain to 300–500 meters per day once past 3,000 meters.',
      'Mandatory two-night acclimatization stops at Namche Bazaar (3,440m) and Dingboche (4,410m) reduce AMS risk by over 60%.',
      'Track morning and evening resting SpO2 alongside heart rate rather than relying on subjective fatigue alone.',
      'Maintain 3.5–4 liters of warm hydration daily and descend immediately if ataxia or persistent headache develops.',
    ],
    sections: [
      {
        heading: 'Why Altitude Affects Even Marathon Runners',
        paragraphs: [
          'At 5,364 meters (Everest Base Camp) or 5,630 meters (Dolma La Pass on Kailash Kora), the percentage of oxygen in air remains 20.9%, yet barometric pressure drops to roughly half of sea level. Each breath delivers roughly 50% fewer oxygen molecules to alveolar capillaries.',
          'Cardiovascular fitness at sea level does not guarantee faster acclimatization. Red blood cell production (erythropoiesis), ventilatory acclimatization, and renal bicarbonate excretion require unhurried time—which is why expedition itinerary pacing matters far more than leg speed.',
        ],
      },
      {
        heading: 'Clinical Benchmarks Our Sherpa Leaders Track Daily',
        paragraphs: [
          'Every Overseas Travel Assistance trekking group conducts twice-daily resting pulse oximetry readings alongside the Lake Louise Acute Mountain Sickness (AMS) checklist.',
        ],
        bullets: [
          '3,000m – 3,800m: Expected resting SpO2 typically ranges from 88% to 94% after 24 hours.',
          '4,000m – 4,900m: Healthy acclimatized values generally settle between 80% and 88%.',
          '5,000m+: Expect 74% to 84%; readings below 70% paired with confusion or shortness of breath at rest trigger immediate supplemental oxygen and assisted descent.',
        ],
      },
      {
        heading: 'Pre-Departure Readiness & Medevac Safeguards',
        paragraphs: [
          'Before departing Kathmandu or Kyirong, travelers with hypertension, asthma, cardiac history, or sleep apnea complete a tele-consultation review to calibrate medications such as Acetazolamide (Diamox) and verify travel insurance covers helicopter rescue up to 6,000 meters.',
        ],
      },
    ],
  },
  {
    id: 'kailash-mansarovar-routes-2026-comparison',
    slug: 'kailash-mansarovar-routes-2026-comparison',
    title: 'Kailash Mansarovar Yatra 2027–2028: Comparing Overland, Helicopter & Lapcha Pass Routes',
    excerpt:
      'A practical side-by-side guide for Indian and NRI yatris weighing travel duration, Tibet visa timelines, road fatigue, Dolma La Pass elevation, and senior-friendly alternatives.',
    category: 'Kailash & Pilgrimage',
    publishedAt: 'November 18, 2026',
    readTime: '7 min read',
    author: 'Narendra Joshi',
    authorRole: 'Senior Yatra Operations Director',
    image: kailashDawnImg,
    relatedInquirySubject: 'Kailash Mansarovar Yatra Route Comparison',
    keyTakeaways: [
      '14-Day Overland via Kyirong delivers the smoothest natural altitude curve for acclimatization.',
      '11-Day Helicopter via Simikot eliminates over 1,200 km of mountain highway driving.',
      '8-Day Lapcha Syar Pass gives direct Darshan from Nepal territory without requiring a Chinese Group Visa.',
      'All routes include dedicated Maharaj pure vegetarian and Jain kitchen logistics.',
    ],
    sections: [
      {
        heading: '1. Classic 14-Day Overland Route via Kyirong Border',
        paragraphs: [
          'Departing Kathmandu toward Rasuwagadhi and Kyirong (2,700m), the overland route includes a full acclimatization rest day in pine-forested Kyirong Valley before ascending to Saga (4,450m) and Lake Mansarovar (4,590m).',
          'This gradual climb gives pilgrims the best physiological adaptation prior to trekking the 52 km Kailash Parikrama over Dolma La Pass (5,630m).',
        ],
      },
      {
        heading: '2. 11-Day VIP Helicopter Route via Simikot & Hilsa',
        paragraphs: [
          'Designed for senior yatris and time-constrained professionals, this route connects Kathmandu, Nepalgunj, and Simikot by scheduled aircraft followed by a scenic chartered helicopter hop to the Hilsa border.',
          'Because elevation climbs rapidly once entering Purang (3,700m), we pair this route with continuous pulse oximetry checks, portable oxygen support, and Gamow hyperbaric backup.',
        ],
      },
      {
        heading: '3. 8-Day Lapcha Syar Pass View (Zero Chinese Visa)',
        paragraphs: [
          'Located in Nepal’s remote Humla district at 5,133 meters, Lapcha Syar Pass offers a crystal-clear unobstructed panoramic Darshan of Mount Kailash and Lake Mansarovar without crossing into Tibet—making departures guaranteed for any Indian citizen.',
        ],
      },
    ],
  },
  {
    id: 'pure-veg-jain-maharaj-kitchen-himalayas',
    slug: 'pure-veg-jain-maharaj-kitchen-himalayas',
    title: 'Pure Vegetarian & Jain Food in the Himalayas: How Dedicated Maharaj Kitchens Operate',
    excerpt:
      'Inside our strict cross-border Sattvic kitchen standards—separate cookware, zero onion or garlic preparation, boiled mineral water protocols, and warm tiffins at high altitude.',
    category: 'Nepal Travel Tips',
    publishedAt: 'November 12, 2026',
    readTime: '5 min read',
    author: 'Chef Harish Tiwari',
    authorRole: 'Head Sattvic Expedition Chef',
    image: '/images/pashupatinath-everest.webp',
    relatedInquirySubject: 'Pure Veg & Jain Meal Expedition Inquiry',
    keyTakeaways: [
      'Separate utensils, spice boxes, and prep surfaces reserved exclusively for pure Jain and Vaishnav meals.',
      'No onion, garlic, or root vegetables used on designated Jain itineraries.',
      'Warm khichdi, dry-fruit energy mixes, thepla, and herbal ginger broths support digestion above 4,000m.',
    ],
    sections: [
      {
        heading: 'Why Digestion Matters at High Altitude',
        paragraphs: [
          'Above 3,500 meters, gastric motility slows down and heavy or oily teahouse meals often trigger nausea that mimics altitude sickness. Light, freshly prepared Sattvic meals keep energy steady without burdening digestion.',
        ],
      },
      {
        heading: 'Strict Kitchen Separation Protocol',
        paragraphs: [
          'On Kailash Mansarovar and group Muktinath tours, our travelling Maharaj cooks carry dedicated stainless-steel vessels, pressure cookers, and sealed spice kits from Kathmandu and Sitamarhi.',
        ],
        bullets: [
          'Morning nourishment: Hot ginger-tulsi water, freshly steamed idli, upma, poha, or moong dal chilla.',
          'Mid-trail tiffins: Crisp methi thepla, roasted makhana, dry fruits, and boiled filtered water.',
          'Evening recovery: Warm moong-rice khichdi, fresh paneer sabzi, phulka rotis, and light dal without onion or garlic on Jain batches.',
        ],
      },
    ],
  },
  {
    id: 'indian-tourists-nepal-entry-documents',
    slug: 'indian-tourists-nepal-entry-documents',
    title: 'Nepal Entry Rules for Indian Citizens: Passport, Voter ID, Currency & Border Guide',
    excerpt:
      'Clear checklist for Indian families traveling by air to Kathmandu or overland through Bhithamore, Raxaul, and Sunauli—what documents are accepted and what is not.',
    category: 'Nepal Travel Tips',
    publishedAt: 'November 05, 2026',
    readTime: '4 min read',
    author: 'Sunita Verma',
    authorRole: 'India–Nepal Cross-Border Desk · Sitamarhi',
    image: kathmanduStupaImg,
    relatedInquirySubject: 'Indian Family Nepal Tour Planning',
    keyTakeaways: [
      'Indian citizens need no visa to visit Nepal for tourism or pilgrimage.',
      'Accepted documents at immigration: Valid Indian Passport OR original Election Commission Voter ID card (EPIC).',
      'Aadhaar card and PAN card are NOT valid for Indo-Nepal air travel or official border clearance.',
      'Children under 18 traveling without a passport should carry a school photo ID or birth certificate alongside parents’ valid ID.',
    ],
    sections: [
      {
        heading: 'Air vs. Overland Entry Requirements',
        paragraphs: [
          'Whether flying into Tribhuvan International Airport (Kathmandu) or crossing by road via Sitamarhi–Bhithamore, Raxaul–Birgunj, or Gorakhpur–Sunauli, Indian nationals enjoy visa-free entry.',
          'Always carry original physical documents rather than digital screenshots. If extending your journey into Tibet for Kailash Mansarovar Yatra, an original Indian Passport with at least 6 months validity is mandatory.',
        ],
      },
      {
        heading: 'Currency & SIM Connectivity Tips',
        paragraphs: [
          'Indian Rupee notes of ₹100 and ₹200 denominations are widely accepted across Kathmandu and Pokhara (1 INR = 1.60 NPR fixed peg). Higher-denomination Indian notes should be exchanged at authorized counters or paid via cross-border UPI where supported.',
        ],
      },
    ],
  },
  {
    id: 'everest-base-camp-training-gear-checklist',
    slug: 'everest-base-camp-training-gear-checklist',
    title: 'Everest Base Camp & Annapurna Circuit: 8-Week Fitness Plan & Technical Layering List',
    excerpt:
      'Prepare your knees, aerobic base, and cold-weather layering system for sub-zero mornings at Gorak Shep and Thorong La Pass without overpacking your 12.5 kg porter duffel.',
    category: 'Trekking Guides',
    publishedAt: 'October 28, 2026',
    readTime: '6 min read',
    author: 'Pemba Sherpa',
    authorRole: 'Lead IFMGA/NMA Expedition Guide',
    image: '/images/thorong-la-pass.webp',
    relatedInquirySubject: 'Everest Base Camp & Annapurna Packing Advice',
    keyTakeaways: [
      'Focus 70% of pre-trek conditioning on zone-2 incline walking, stair climbs with a 6 kg daypack, and eccentric quad strength.',
      'Use a strict 3-layer merino + fleece + 800-fill down jacket system rather than one bulky coat.',
      'Break in waterproof ankle-support hiking boots at least 50 km prior to arriving in Kathmandu.',
    ],
    sections: [
      {
        heading: '8-Week Aerobic & Knee Conditioning',
        paragraphs: [
          'Everest Base Camp and Thorong La Pass challenge descending knees even more than ascending lungs. Twice-weekly step-downs, weighted lunges, and 60-minute brisk uphill walks build tendon resilience before Day 1 on the trail.',
        ],
      },
      {
        heading: 'Essential High-Pass Kit (Under 12.5 kg Duffel)',
        paragraphs: [
          'Our porters carry one 12.5 kg waterproof duffel per trekker while you carry a light 28–32L daypack containing water, sunscreen, windshell, and personal medication.',
        ],
        bullets: [
          'Base layers: 2 merino wool thermal tops and bottoms (zero cotton).',
          'Insulation: Grid fleece mid-layer + packable down jacket rated to -15°C.',
          'Outer shell: Seam-sealed Gore-Tex or waterproof hardshell jacket and trek pants.',
          'Optics & skin: UV400 Category 3/4 glacier sunglasses and SPF 50+ lip balm.',
        ],
      },
    ],
  },
  {
    id: 'post-trek-ayurveda-sound-healing-recovery',
    slug: 'post-trek-ayurveda-sound-healing-recovery',
    title: 'Post-Trek Himalayan Recovery: Combining Ayurvedic Abhyanga With Tibetan Sound Baths',
    excerpt:
      'How structured musculoskeletal oil therapy, herbal Swedana steam, and low-frequency singing bowl resonance accelerate lactic recovery after 14-day alpine crossings.',
    category: 'Altitude Medicine',
    publishedAt: 'October 19, 2026',
    readTime: '5 min read',
    author: 'Vaidya Keshav Sharma',
    authorRole: 'Ayurvedic Recovery Specialist · Nagarkot',
    image: wellnessRetreatImg,
    relatedInquirySubject: 'Post-Trek Ayurvedic Recovery Program',
    keyTakeaways: [
      'Warm sesame-ashwagandha Abhyanga relaxes tight IT bands, calves, and lower-back extensors.',
      'Gentle Swedana herbal steam restores peripheral circulation without dehydrating fatigued trekkers.',
      'Tibetan bronze singing bowl harmonics lower cortisol and restore deep slow-wave sleep after cold teahouse nights.',
    ],
    sections: [
      {
        heading: 'Transitioning From High Passes to Restorative Calm',
        paragraphs: [
          'Descending from 5,500 meters to Kathmandu or Pokhara often leaves trekkers with stiff calves, dry mountain cough, and fragmented sleep from days in elevated camps. Jumping straight onto a long-haul international flight compounds stiffness.',
        ],
      },
      {
        heading: 'The 3-Day Sanctuary Reset Protocol',
        paragraphs: [
          'By scheduling two to three restorative nights in Nagarkot or Pokhara with warm Ayurvedic oil therapy, Shirodhara nervous-system calibration, and physician vital clearance, guests fly home genuinely refreshed rather than exhausted.',
        ],
      },
    ],
  },
];
