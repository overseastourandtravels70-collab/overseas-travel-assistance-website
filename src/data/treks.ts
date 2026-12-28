import { Trek } from "../types.ts";
import heroEverestImg from "../assets/images/hero_everest_ridge_1795333824806.webp";
import kailashDawnImg from "../assets/images/kailash_mansarovar_dawn_1795333824140.webp";
import langtangLakeImg from "../assets/images/langtang_glacial_lake_1795333823500.webp";
import kathmanduStupaImg from "../assets/images/kathmandu_heritage_stupa_1795333823857.webp";
import wellnessRetreatImg from "../assets/images/himalayan_wellness_retreat_1795333824313.webp";

export const treks: Trek[] = [
  {
    "id": "everest-base-camp-medical",
    "title": "Everest Base Camp & Kala Patthar",
    "subtitle": "Medically-Monitored Classic Expedition with Physician Protocols",
    "region": "Everest",
    "durationDays": 14,
    "maxAltitudeMeters": 5545,
    "difficulty": "Challenging",
    "priceUSD": 1300,
    "isFeatured": true,
    "badge": "Physician Accompanied Protocol",
    "image": "/assets/aistudio/1_from-kathmandu-15-day-everest-base-camp-kala-patthar-trek-2_da89f4c5.jpg",
    "gallery": [
      "/assets/aistudio/1_from-kathmandu-15-day-everest-base-camp-kala-patthar-trek-2_da89f4c5.jpg",
      heroEverestImg,
      "/assets/aistudio/OIP_edb5d56b.webp",
      "/images/thorong-la-pass.webp"
    ],
    "overview": "Stand at the foot of Mount Everest with the utmost clinical confidence. Designed by travel medicine physicians, this package features paced ascent profiles, daily dual-time pulse oximetry tracking, and direct satellite tele-doctor support from Kathmandu.",
    "highlights": [
      "Summit viewpoint at Kala Patthar (5,545m) for sunrise over Everest, Lhotse & Nuptse",
      "Walk alongside the Khumbu Icefall directly into Everest Base Camp (5,364m)",
      "Explore the historic Sherpa capital of Namche Bazaar and Tengboche Monastery",
      "Mandatory double acclimatization rests at Namche (3,440m) and Dingboche (4,410m)",
      "Comprehensive expedition briefing with licensed senior Sherpa mountain leaders"
    ],
    "medicalFeatures": [
      "Daily altitude adaptation checks and pulse oximetry monitoring",
      "Lake Louise Score (LLS) Acute Mountain Sickness screening protocol",
      "Comprehensive high-altitude medical kit and trauma first-aid supplies",
      "24/7 emergency operations link and satellite communications",
      "Pre-arranged emergency helicopter evacuation authorization & coordinate network"
    ],
    "wellnessIncluded": true,
    "bestSeasons": [
      "Spring (Mar–May)",
      "Autumn (Sep–Dec)"
    ],
    "groupSize": "2 to 10 persons",
    "guideRatio": "1 Lead Wilderness First Responder Guide per 4 trekkers",
    "itinerary": [
      {
        "day": 1,
        "title": "Arrival in Kathmandu & Expedition Orientation",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "5-Star Wellness Hotel, Kathmandu",
        "meals": "Welcome Dinner",
        "description": "Airport welcome by our clinical liaison. In-hotel travel medicine consultation, baseline vitals check, altitude gear fitting, and expedition briefing.",
        "medicalNote": "Baseline blood pressure, pulse, oxygen saturation, and review of personal medications."
      },
      {
        "day": 2,
        "title": "Scenic Mountain Flight to Lukla & Gentle Trek to Phakding",
        "altitude": 2610,
        "distanceKm": 8,
        "walkingHours": "3-4 hrs",
        "accommodation": "Deluxe Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Spectacular 35-minute flight to Tenzing-Hillary Airport Lukla (2,840m). Gentle descending trail through pine forests along the Dudh Koshi river to Phakding.",
        "medicalNote": "Descent from Lukla (2,840m) to Phakding (2,610m) allows ideal initial respiratory adjustment."
      },
      {
        "day": 3,
        "title": "Trek along Dudh Koshi to Namche Bazaar",
        "altitude": 3440,
        "distanceKm": 11,
        "walkingHours": "5-6 hrs",
        "accommodation": "Heated Ensuite Teahouse, Namche",
        "meals": "B, L, D",
        "description": "Cross iconic suspension bridges draped in prayer flags into Sagarmatha National Park. Steady climb up Hillary Bridge to Namche Bazaar.",
        "medicalNote": "Crossing the 3,000m threshold. Evening SpO2 check and hydration audit (minimum 3.5L fluids)."
      },
      {
        "day": 4,
        "title": "Acclimatization Day 1: Hike to Everest View Hotel & Khumjung",
        "altitude": 3880,
        "distanceKm": 6,
        "walkingHours": "4 hrs",
        "accommodation": "Heated Ensuite Teahouse, Namche",
        "meals": "B, L, D",
        "description": "\"Climb high, sleep low\" strategy. Scenic hike to the Everest View Hotel for first panoramic vistas of Ama Dablam, Everest, and Thamserku. Visit Khumjung Hillary School.",
        "medicalNote": "Active rest day promotes erythropoietin (EPO) release and red blood cell production."
      },
      {
        "day": 5,
        "title": "Trek to Tengboche Monastery with Ama Dablam Views",
        "altitude": 3860,
        "distanceKm": 10,
        "walkingHours": "5-6 hrs",
        "accommodation": "Mountain Lodge, Tengboche",
        "meals": "B, L, D",
        "description": "Traverse panoramic hillside paths dropping into rhododendron forests before climbing to Tengboche. Attend monks evening chanting ceremony.",
        "medicalNote": "Altitude gain is modest (+420m net from Namche base). Evening pulse oximetry test."
      },
      {
        "day": 6,
        "title": "Trek to Dingboche through Imja Valley",
        "altitude": 4410,
        "distanceKm": 11,
        "walkingHours": "5-6 hrs",
        "accommodation": "Mountain Lodge, Dingboche",
        "meals": "B, L, D",
        "description": "Descend through mountain birch and conifers, crossing the river to Pangboche under the soaring shadow of Ama Dablam. Enter the open meadow of Dingboche.",
        "medicalNote": "Entering severe altitude zone (>4,000m). Lake Louise screening performed after dinner."
      },
      {
        "day": 7,
        "title": "Acclimatization Day 2: Nangkartshang Peak Viewpoint",
        "altitude": 5080,
        "distanceKm": 5,
        "walkingHours": "4 hrs",
        "accommodation": "Mountain Lodge, Dingboche",
        "meals": "B, L, D",
        "description": "Excursion up Nangkartshang ridge to reach 5,000m mark for extraordinary vistas of Makalu (8,485m), Lhotse, and Island Peak. Return to Dingboche to sleep.",
        "medicalNote": "Essential acclimatization excursion. Medical kit check and prophylactic guidance if needed."
      },
      {
        "day": 8,
        "title": "Trek to Lobuche via Thokla Memorial Pass",
        "altitude": 4940,
        "distanceKm": 8,
        "walkingHours": "5 hrs",
        "accommodation": "Mountain Lodge, Lobuche",
        "meals": "B, L, D",
        "description": "Trek along the terminal moraine of the Khumbu Glacier. Pause at the Chukpo Lari memorials honoring mountaineers before reaching Lobuche.",
        "medicalNote": "Temperature drops significantly. Pulmonary and thermal safety check."
      },
      {
        "day": 9,
        "title": "Everest Base Camp Goal & Return to Gorak Shep",
        "altitude": 5364,
        "distanceKm": 13,
        "walkingHours": "7-8 hrs",
        "accommodation": "High Teahouse, Gorak Shep (5,164m)",
        "meals": "B, L, D",
        "description": "Trek across glacial moraine to Gorak Shep, fuel up, then push forward to Everest Base Camp at the edge of the Khumbu Icefall. Return to Gorak Shep.",
        "medicalNote": "Highest sleeping altitude. Continuous guide monitoring and portable oxygen cylinders ready."
      },
      {
        "day": 10,
        "title": "Sunrise at Kala Patthar (5,545m) & Descend to Pheriche",
        "altitude": 5545,
        "distanceKm": 14,
        "walkingHours": "7 hrs",
        "accommodation": "Comfort Lodge, Pheriche (4,240m)",
        "meals": "B, L, D",
        "description": "Dawn climb up Kala Patthar for the unforgettable 360-degree sunrise over Mount Everest. Descend past Lobuche to Pheriche (home of the Himalayan Rescue Association clinic).",
        "medicalNote": "Rapid drop to 4,240m immediately relieves hypoxia. Pheriche clinic visit available."
      },
      {
        "day": 11,
        "title": "Trek Down to Namche Bazaar",
        "altitude": 3440,
        "distanceKm": 15,
        "walkingHours": "6-7 hrs",
        "accommodation": "Heated Ensuite Teahouse, Namche",
        "meals": "B, L, D",
        "description": "Re-enter lush forests with rich oxygen levels. Celebrate in Namche with artisanal bakeries and warm Himalayan hospitality.",
        "medicalNote": "Vitals normalize rapidly in oxygen-dense air."
      },
      {
        "day": 12,
        "title": "Final Trek to Lukla via Phakding",
        "altitude": 2840,
        "distanceKm": 19,
        "walkingHours": "6-7 hrs",
        "accommodation": "Eco Lodge, Lukla",
        "meals": "B, L, D",
        "description": "Final day on the trail retracing steps alongside the roaring Dudh Koshi river. Farewell celebration with our Sherpa team and porters.",
        "medicalNote": "Complete post-trek physical debrief."
      },
      {
        "day": 13,
        "title": "Fly to Kathmandu & Himalayan Ayurvedic Spa Recovery",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "5-Star Wellness Hotel, Kathmandu",
        "meals": "B, L, D",
        "description": "Early morning flight back to Kathmandu. Check in to our partner wellness spa hotel for a dedicated 90-minute Himalayan herbal massage and sound bath recovery session.",
        "medicalNote": "Post-expedition musculoskeletal relief and doctor checkup."
      },
      {
        "day": 14,
        "title": "Medical Debrief, Cultural Tour & Departure",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "Departure",
        "meals": "Breakfast",
        "description": "Final clinical debrief, issuance of Official Everest Base Camp Medical Trekking Certificate, souvenir presentation, and airport transfer.",
        "medicalNote": "Official Certificate of Altitude Achievement issued with doctor sign-off."
      }
    ]
  },
  {
    "id": "annapurna-circuit-thorong-la",
    "title": "Annapurna Circuit & Thorong La Pass",
    "subtitle": "Himalayan Diversity, Tibetan Culture & High Mountain Pass",
    "region": "Annapurna",
    "durationDays": 16,
    "maxAltitudeMeters": 5416,
    "difficulty": "Challenging",
    "priceUSD": 1005,
    "isFeatured": true,
    "badge": "Classic Himalayan Crossing",
    "image": "/images/thorong-la-pass.webp",
    "gallery": [
      "/images/thorong-la-pass.webp",
      langtangLakeImg,
      heroEverestImg
    ],
    "overview": "Traverse subtropical river gorges to the rain-shadow desert of Mustang and across the formidable Thorong La Pass (5,416m). Features doctor-guided acclimatization in Manang and relaxation at Muktinath pilgrimage sanctuary.",
    "highlights": [
      "Conquer Thorong La Pass (5,416m) with panoramic views of the Annapurnas & Dhaulagiri",
      "Acclimatization days in medieval Tibetan village of Manang with Ice Lake hike",
      "Sacred pilgrimage site of Muktinath with 108 stone water spouts and eternal flame",
      "Natural therapeutic hot springs at Tatopani for deep muscle recuperation",
      "Vast landscape transformation from bamboo jungles to Tibetan arid plateaus"
    ],
    "medicalFeatures": [
      "Pre-pass medical clearance exam in Manang by wilderness-certified physician",
      "Supplemental oxygen and emergency descent protocol for Thorong La crossing",
      "Hydration management plan to counter dry high-altitude desert dehydration",
      "Electrolyte rebalancing and nutrition guidelines for 16-day endurance"
    ],
    "wellnessIncluded": true,
    "bestSeasons": [
      "Spring (Mar–May)",
      "Autumn (Sep–Nov)"
    ],
    "groupSize": "2 to 12 persons",
    "guideRatio": "1 Guide per 4 trekkers",
    "itinerary": [
      {
        "day": 1,
        "title": "Kathmandu Arrival & Altitude Health Briefing",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "Deluxe Heritage Hotel",
        "meals": "Dinner",
        "description": "Arrival, transfer to hotel, medical gear review and travel medicine consultation.",
        "medicalNote": "Baseline fitness and altitude readiness check."
      },
      {
        "day": 2,
        "title": "Scenic Drive to Dharapani via Besisahar",
        "altitude": 1860,
        "walkingHours": "1 hr",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Drive along Marsyangdi River into the lush foothills of Annapurna."
      },
      {
        "day": 3,
        "title": "Trek to Chame through Pine Forests",
        "altitude": 2670,
        "distanceKm": 15,
        "walkingHours": "5-6 hrs",
        "accommodation": "Mountain Lodge",
        "meals": "B, L, D",
        "description": "Follow the river gorge with views of Lamjung Himal and Annapurna II."
      },
      {
        "day": 4,
        "title": "Trek to Pisang under Paungda Danda Rock Face",
        "altitude": 3200,
        "distanceKm": 14,
        "walkingHours": "5 hrs",
        "accommodation": "Lodge in Pisang",
        "meals": "B, L, D",
        "description": "Dramatic curved rock wall rising 1,500m above the trail into Upper Manang."
      },
      {
        "day": 5,
        "title": "Upper Route via Ghyaru to Manang",
        "altitude": 3540,
        "distanceKm": 17,
        "walkingHours": "6-7 hrs",
        "accommodation": "Lodge in Manang",
        "meals": "B, L, D",
        "description": "Upper trail affords the most awe-inspiring views of Annapurna IV, II, and Tilicho peak."
      },
      {
        "day": 6,
        "title": "Manang Acclimatization & Medical Briefing",
        "altitude": 3540,
        "walkingHours": "3-4 hrs",
        "accommodation": "Lodge in Manang",
        "meals": "B, L, D",
        "description": "Rest and hike to Gangapurna Lake and visit Himalayan Rescue Association post.",
        "medicalNote": "Attend high altitude lecture and perform Lake Louise self-assessment."
      },
      {
        "day": 7,
        "title": "Trek to Yak Kharka",
        "altitude": 4050,
        "distanceKm": 10,
        "walkingHours": "4-5 hrs",
        "accommodation": "High Lodge",
        "meals": "B, L, D",
        "description": "Ascend into mountain scrub where yaks and blue sheep graze."
      },
      {
        "day": 8,
        "title": "Trek to Thorong Phedi / High Camp",
        "altitude": 4850,
        "distanceKm": 7,
        "walkingHours": "4-5 hrs",
        "accommodation": "Base Lodge",
        "meals": "B, L, D",
        "description": "Preparations for the high pass crossing. Early dinner and rest.",
        "medicalNote": "Pre-pass vital signs check and cold injury prevention review."
      },
      {
        "day": 9,
        "title": "Cross Thorong La Pass (5,416m) to Muktinath",
        "altitude": 5416,
        "distanceKm": 16,
        "walkingHours": "8-9 hrs",
        "accommodation": "Guesthouse in Muktinath",
        "meals": "B, L, D",
        "description": "Pre-dawn start. Summit Thorong La Pass with victorious prayer flags. Descend to Muktinath.",
        "medicalNote": "Crucial descent to 3,800m. Rapid elevation drop restores normal breathing."
      },
      {
        "day": 10,
        "title": "Muktinath Pilgrimage & Drive to Tatopani Hot Springs",
        "altitude": 1200,
        "walkingHours": "2 hrs",
        "accommodation": "Riverside Lodge",
        "meals": "B, L, D",
        "description": "Explore holy shrine of Muktinath. Travel through Kali Gandaki gorge to natural thermal hot springs.",
        "medicalNote": "Mineral thermal waters reduce lactic acid and muscle stiffness."
      },
      {
        "day": 11,
        "title": "Trek to Ghorepani via Rhododendron Forests",
        "altitude": 2860,
        "distanceKm": 16,
        "walkingHours": "7 hrs",
        "accommodation": "Ghorepani Lodge",
        "meals": "B, L, D",
        "description": "Climb through world-famous rhododendron forests to the ridge of Ghorepani."
      },
      {
        "day": 12,
        "title": "Poon Hill Sunrise (3,210m) & Trek to Nayapul / Pokhara",
        "altitude": 3210,
        "distanceKm": 12,
        "walkingHours": "5 hrs",
        "accommodation": "Lakeside Resort, Pokhara",
        "meals": "B, L",
        "description": "Dawn panorama of Dhaulagiri and Annapurna ranges. Descend to roadhead and drive to Pokhara."
      },
      {
        "day": 13,
        "title": "Pokhara Lakeside Wellness & Recovery Day",
        "altitude": 820,
        "walkingHours": "0 hrs",
        "accommodation": "Lakeside Resort, Pokhara",
        "meals": "B, D",
        "description": "Morning lakeside yoga, boating on Phewa Lake, massage, and reflection."
      },
      {
        "day": 14,
        "title": "Fly / Drive Pokhara to Kathmandu",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "Boutique Hotel, Kathmandu",
        "meals": "B, D",
        "description": "Return to Kathmandu. Free afternoon for shopping in Thamel and cultural visits."
      },
      {
        "day": 15,
        "title": "Kathmandu Heritage & Medical Consultation Debrief",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "Boutique Hotel",
        "meals": "B, D",
        "description": "Guided visit to Pashupatinath and Boudhanath Stupa. Final travel medicine review."
      },
      {
        "day": 16,
        "title": "International Departure",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "Departure",
        "meals": "Breakfast",
        "description": "Airport transfer for your journey home with lifelong Himalayan memories."
      }
    ]
  },
  {
    "id": "mardi-himal-wellness",
    "title": "Mardi Himal High Ridge & Cloud Forest Trek",
    "subtitle": "The Pristine Annapurna Ridge Trail with Daily Mountain Yoga",
    "region": "Mardi",
    "durationDays": 7,
    "maxAltitudeMeters": 4500,
    "difficulty": "Moderate",
    "priceUSD": 550,
    "isFeatured": true,
    "badge": "Ideal First Himalayan Trek",
    "image": "/images/machhapuchhre.webp",
    "gallery": [
      "/images/machhapuchhre.webp",
      heroEverestImg,
      wellnessRetreatImg
    ],
    "overview": "A quiet, tranquil gem off the beaten track. Ascend dramatic razorback ridges directly beneath Machhapuchhre (Fishtail) with views into both Annapurna and Modi Khola valleys. Ideal for trekkers seeking shorter durations with wellness integration.",
    "highlights": [
      "Jaw-dropping, eye-level views of Machhapuchhre (Fishtail Mountain, 6,993m)",
      "Uncrowded mountain ridge trail walking high above the clouds",
      "Morning breathwork and Himalayan yoga sessions led by certified instructor",
      "Stay at scenic High Camp (3,580m) and hike to Mardi Himal Base Camp (4,500m)",
      "Rich ancient moss-draped oak and rhododendron forest trails"
    ],
    "medicalFeatures": [
      "Moderate maximum elevation with progressive pacing",
      "Wilderness First Aid kit with pulse oximeter monitoring",
      "Pre-trek fitness guidelines tailored to shorter Himalayan ascents"
    ],
    "wellnessIncluded": true,
    "bestSeasons": [
      "Spring (Mar–May)",
      "Autumn (Sep–Nov)",
      "Winter (Dec–Jan)"
    ],
    "groupSize": "2 to 8 persons",
    "guideRatio": "1 Guide per 4 trekkers",
    "itinerary": [
      {
        "day": 1,
        "title": "Pokhara to Kande & Trek to Australian Camp / Forest Camp",
        "altitude": 2550,
        "distanceKm": 8,
        "walkingHours": "4-5 hrs",
        "accommodation": "Forest Eco Lodge",
        "meals": "L, D",
        "description": "Short drive from Pokhara to Kande. Walk up stone staircases to Australian Camp for Annapurna South views, then deep into enchanted cloud forests."
      },
      {
        "day": 2,
        "title": "Forest Camp to Low Camp through Rhododendron Jungle",
        "altitude": 2970,
        "distanceKm": 7,
        "walkingHours": "4-5 hrs",
        "accommodation": "Low Camp Mountain Lodge",
        "meals": "B, L, D",
        "description": "Ascend quietly through rhododendrons with birdsong and glimpses of Machhapuchhre."
      },
      {
        "day": 3,
        "title": "Low Camp to High Camp across the Open Mountain Ridge",
        "altitude": 3580,
        "distanceKm": 6,
        "walkingHours": "4 hrs",
        "accommodation": "High Camp Ridge Lodge",
        "meals": "B, L, D",
        "description": "Break above the tree line onto the narrow grassy ridge. 360-degree views of Annapurna South, Hiunchuli, and Fishtail.",
        "medicalNote": "High camp oximetry check and sunset meditation."
      },
      {
        "day": 4,
        "title": "Dawn Hike to Mardi Himal Base Camp (4,500m) & Descent to Badal Danda",
        "altitude": 4500,
        "distanceKm": 10,
        "walkingHours": "6-7 hrs",
        "accommodation": "Badal Danda View Lodge",
        "meals": "B, L, D",
        "description": "Early morning hike along the ridge to the Viewpoint and Mardi Himal Base Camp at 4,500m. Face-to-face with Machhapuchhre.",
        "medicalNote": "Peak altitude day. Return to lower ridge ensures deep restful sleep."
      },
      {
        "day": 5,
        "title": "Trek Down to Siding Traditional Gurung Village",
        "altitude": 1750,
        "distanceKm": 9,
        "walkingHours": "5 hrs",
        "accommodation": "Gurung Homestay / Lodge",
        "meals": "B, L, D",
        "description": "Alternate quiet route down to traditional farming hamlet of Siding. Organic local meals."
      },
      {
        "day": 6,
        "title": "Drive to Pokhara & Himalayan Sound Healing Session",
        "altitude": 820,
        "walkingHours": "2 hrs",
        "accommodation": "Pokhara Lakeside Boutique Hotel",
        "meals": "B, D",
        "description": "Scenic jeep transfer to Pokhara. Afternoon Tibetan singing bowl sound healing session."
      },
      {
        "day": 7,
        "title": "Pokhara to Kathmandu & Tour Conclusion",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "Departure",
        "meals": "Breakfast",
        "description": "Flight back to Kathmandu for onward flight or wellness retreat extension."
      }
    ]
  },
  {
    "id": "manaslu-circuit-expedition",
    "title": "Manaslu Circuit Remote Expedition",
    "subtitle": "The Untamed Himalayan Circuit around the 8,163m Mountain of the Spirit",
    "region": "Manaslu",
    "durationDays": 15,
    "maxAltitudeMeters": 5160,
    "difficulty": "Strenuous",
    "priceUSD": 950,
    "isFeatured": true,
    "badge": "Restricted Sanctuary Area",
    "image": kailashDawnImg,
    "gallery": [
      kailashDawnImg,
      "/images/thorong-la-pass.webp"
    ],
    "overview": "An authentic expedition journey around Mount Manaslu (8,163m), the world’s eighth-highest mountain. Untouched Tibetan border culture, pristine Buddhist monasteries, dramatic gorges, and the crossing of Larkya La Pass (5,160m).",
    "highlights": [
      "Larkya La Pass (5,160m) crossing with views of Cheo Himal, Himlung & Annapurna II",
      "Ancient Tibetan Buddhist culture in Samagaun and Samdo border villages",
      "Side excursion to Manaslu Base Camp (4,800m) and Birendra Glacier Lake",
      "Restricted Area Permit (RAP) required—preserving pristine nature and peace",
      "Comprehensive doctor-prescribed remote wilderness medical safety net"
    ],
    "medicalFeatures": [
      "Full satellite communication & InReach tracker on every Manaslu expedition",
      "Wilderness medicine certified Sherpa team",
      "Dedicated remote area evacuation protocol via chartered helicopter"
    ],
    "wellnessIncluded": false,
    "bestSeasons": [
      "Spring (Mar–May)",
      "Autumn (Sep–Nov)"
    ],
    "groupSize": "Minimum 2 persons (Govt rule) to 8 persons",
    "guideRatio": "1 Govt Licensed Guide + 1 Assistant Guide per 4 trekkers",
    "itinerary": [
      {
        "day": 1,
        "title": "Kathmandu Briefing & Permit Processing",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "Hotel in Kathmandu",
        "meals": "Dinner",
        "description": "Permit verification, expedition gear inspection and doctor consultation."
      },
      {
        "day": 2,
        "title": "Drive Kathmandu to Machha Khola",
        "altitude": 870,
        "walkingHours": "0 hrs",
        "accommodation": "Lodge in Machha Khola",
        "meals": "B, L, D",
        "description": "Scenic drive following the roaring Budhi Gandaki river canyon."
      },
      {
        "day": 3,
        "title": "Trek to Jagat",
        "altitude": 1340,
        "distanceKm": 14,
        "walkingHours": "6 hrs",
        "accommodation": "Lodge in Jagat",
        "meals": "B, L, D",
        "description": "Traverse cantilever cliff walkways and natural hot springs at Tatopani."
      },
      {
        "day": 4,
        "title": "Trek to Deng",
        "altitude": 1860,
        "distanceKm": 15,
        "walkingHours": "6 hrs",
        "accommodation": "Lodge in Deng",
        "meals": "B, L, D",
        "description": "Enter the Manaslu Conservation Area with first Tibetan mani walls."
      },
      {
        "day": 5,
        "title": "Trek to Namrung through Buddhist Settlements",
        "altitude": 2630,
        "distanceKm": 16,
        "walkingHours": "6-7 hrs",
        "accommodation": "Lodge in Namrung",
        "meals": "B, L, D",
        "description": "Ascend into pine and oak forests with carved stones and prayer wheels."
      },
      {
        "day": 6,
        "title": "Trek to Lho with Views of Manaslu Peak",
        "altitude": 3180,
        "distanceKm": 10,
        "walkingHours": "4 hrs",
        "accommodation": "Lodge in Lho",
        "meals": "B, L, D",
        "description": "Magnificent view of Mount Manaslu’s twin summits from Ribung Gompa."
      },
      {
        "day": 7,
        "title": "Trek to Samagaun (3,530m)",
        "altitude": 3530,
        "distanceKm": 8,
        "walkingHours": "3-4 hrs",
        "accommodation": "Lodge in Samagaun",
        "meals": "B, L, D",
        "description": "Walk past glacial streams to the heart of the Nubri culture in Samagaun."
      },
      {
        "day": 8,
        "title": "Acclimatization Day: Birendra Lake & Manaslu Base Camp",
        "altitude": 4400,
        "walkingHours": "5 hrs",
        "accommodation": "Lodge in Samagaun",
        "meals": "B, L, D",
        "description": "Ascend toward the foot of the glacier at Birendra Tal and Manaslu Base Camp.",
        "medicalNote": "High acclimatization push. Biometric tracking and symptom checks."
      },
      {
        "day": 9,
        "title": "Trek to Samdo (Tibetan Border Village)",
        "altitude": 3860,
        "distanceKm": 8,
        "walkingHours": "3-4 hrs",
        "accommodation": "Lodge in Samdo",
        "meals": "B, L, D",
        "description": "Past ancient yak pastures into the windswept Tibetan trading village."
      },
      {
        "day": 10,
        "title": "Trek to Dharmasala (Larkya Phedi)",
        "altitude": 4460,
        "distanceKm": 7,
        "walkingHours": "4 hrs",
        "accommodation": "Dharmasala Shelter Lodge",
        "meals": "B, L, D",
        "description": "Cross glacial moraines to the pass base camp. Early dinner and rest.",
        "medicalNote": "High pass preparation. Pulse and thermal comfort check."
      },
      {
        "day": 11,
        "title": "Cross Larkya La Pass (5,160m) to Bimthang",
        "altitude": 5160,
        "distanceKm": 16,
        "walkingHours": "8-9 hrs",
        "accommodation": "Lodge in Bimthang (3,590m)",
        "meals": "B, L, D",
        "description": "Challenging high-altitude ascent to Larkya La summit. Incredible vistas of Himlung and Annapurna II. Descend to the scenic amphitheater of Bimthang.",
        "medicalNote": "Pass conquest completed. Safe descent to lower altitude."
      },
      {
        "day": 12,
        "title": "Trek to Tilije / Dharapani",
        "altitude": 1960,
        "distanceKm": 17,
        "walkingHours": "6 hrs",
        "accommodation": "Lodge in Dharapani",
        "meals": "B, L, D",
        "description": "Descent through fragrant pine and rhododendron woods joining Annapurna circuit trail."
      },
      {
        "day": 13,
        "title": "Drive Dharapani to Besisahar & Kathmandu",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "Hotel in Kathmandu",
        "meals": "B, L, D",
        "description": "Jeep transfer and private drive back to Kathmandu."
      },
      {
        "day": 14,
        "title": "Kathmandu Spa & Medical Debrief",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "Hotel in Kathmandu",
        "meals": "B, D",
        "description": "Full recovery massage, physician debrief and celebratory dinner."
      },
      {
        "day": 15,
        "title": "Airport Transfer for Departure",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "Departure",
        "meals": "Breakfast",
        "description": "Farewell from the Overseas Travel Assistance medical expedition team."
      }
    ]
  },
  {
    "id": "langtang-gosaikunda-lakes",
    "title": "Langtang Valley & Sacred Gosaikunda Lakes",
    "subtitle": "The Valley of Glaciers & Holy Himalayan Waters",
    "region": "Langtang",
    "durationDays": 9,
    "maxAltitudeMeters": 4610,
    "difficulty": "Moderate",
    "priceUSD": 790,
    "isFeatured": true,
    "badge": "Close to Kathmandu",
    "image": langtangLakeImg,
    "gallery": [
      langtangLakeImg,
      heroEverestImg
    ],
    "overview": "Located directly north of Kathmandu, Langtang Valley offers soaring snow peaks, warm Tamang hospitality, and the turquoise waters of the sacred high-altitude Gosaikunda lakes (4,380m).",
    "highlights": [
      "Spectacular views of Langtang Lirung (7,227m) and Ganesh Himal",
      "Visit sacred lake Gosaikunda (4,380m), revered by Hindus and Buddhists",
      "Kyanjin Gompa monastery and traditional yak cheese factory tastings",
      "Climb Kyanjin Ri (4,773m) viewpoint for sweeping glacial panoramas",
      "Direct overland drive from Kathmandu without need for mountain flights"
    ],
    "medicalFeatures": [
      "Gentle ascent curve ideal for first-time high altitude trekkers",
      "Daily altitude vitals monitoring",
      "Easy road access for rapid vehicle or helicopter egress"
    ],
    "wellnessIncluded": true,
    "bestSeasons": [
      "Spring (Mar–May)",
      "Autumn (Sep–Nov)"
    ],
    "groupSize": "2 to 10 persons",
    "guideRatio": "1 Guide per 4 trekkers",
    "itinerary": [
      {
        "day": 1,
        "title": "Kathmandu to Syabrubesi Scenic Drive",
        "altitude": 1460,
        "walkingHours": "0 hrs",
        "accommodation": "Lodge in Syabrubesi",
        "meals": "L, D",
        "description": "Drive along Trisuli river into Langtang National Park border."
      },
      {
        "day": 2,
        "title": "Trek to Lama Hotel through River Valley",
        "altitude": 2470,
        "distanceKm": 11,
        "walkingHours": "5-6 hrs",
        "accommodation": "Lama Hotel Lodge",
        "meals": "B, L, D",
        "description": "Trek along the Langtang Khola river through oak and bamboo forests."
      },
      {
        "day": 3,
        "title": "Trek to Langtang Village & Mundu",
        "altitude": 3430,
        "distanceKm": 12,
        "walkingHours": "5-6 hrs",
        "accommodation": "Lodge in Mundu",
        "meals": "B, L, D",
        "description": "Valley opens up with views of Langtang Lirung and rebuilt resilient village."
      },
      {
        "day": 4,
        "title": "Trek to Kyanjin Gompa",
        "altitude": 3870,
        "distanceKm": 7,
        "walkingHours": "3-4 hrs",
        "accommodation": "Lodge in Kyanjin",
        "meals": "B, L, D",
        "description": "Enter the mountain bowl surrounded by peaks. Visit local monastery and cheese factory."
      },
      {
        "day": 5,
        "title": "Hike Kyanjin Ri (4,773m) & Explore Glaciers",
        "altitude": 4773,
        "distanceKm": 6,
        "walkingHours": "5 hrs",
        "accommodation": "Lodge in Kyanjin",
        "meals": "B, L, D",
        "description": "Panoramic sunrise viewpoint over Langshisha Kharka and icefalls.",
        "medicalNote": "High point acclimatization check and breathing technique session."
      },
      {
        "day": 6,
        "title": "Trek Back to Lama Hotel",
        "altitude": 2470,
        "distanceKm": 18,
        "walkingHours": "6 hrs",
        "accommodation": "Lama Hotel Lodge",
        "meals": "B, L, D",
        "description": "Pleasant downhill trail with rich air."
      },
      {
        "day": 7,
        "title": "Trek to Thulo Syabru (Entrance to Lakes)",
        "altitude": 2210,
        "distanceKm": 10,
        "walkingHours": "5 hrs",
        "accommodation": "Lodge in Thulo Syabru",
        "meals": "B, L, D",
        "description": "Ridge village with views of Ganesh Himal and Tibetan peaks."
      },
      {
        "day": 8,
        "title": "Trek to Dhunche Roadhead",
        "altitude": 1960,
        "distanceKm": 12,
        "walkingHours": "5 hrs",
        "accommodation": "Lodge in Dhunche",
        "meals": "B, L, D",
        "description": "Descent to district headquarters with mineral springs."
      },
      {
        "day": 9,
        "title": "Drive Dhunche to Kathmandu & Wellness Follow-up",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "Departure / Kathmandu Hotel",
        "meals": "B, L",
        "description": "Return to Kathmandu. Health clearance and tour conclusion."
      }
    ]
  },
  {
    "id": "annapurna-base-camp-hot-springs",
    "title": "Annapurna Base Camp & Natural Hot Springs",
    "subtitle": "The 360° Mountain Sanctuary & Jhinu Danda Thermal Waters",
    "region": "Annapurna",
    "durationDays": 11,
    "maxAltitudeMeters": 4130,
    "difficulty": "Moderate",
    "priceUSD": 790,
    "isFeatured": true,
    "badge": "Popular All-Rounder",
    "image": "/images/thorong-la-pass.webp",
    "gallery": [
      "/images/thorong-la-pass.webp",
      "/images/machhapuchhre.webp"
    ],
    "overview": "Hike into the heart of the Annapurna Sanctuary—a colossal amphitheater of towering 7,000m and 8,000m peaks including Annapurna I (8,091m) and Machhapuchhre. Conclude with rejuvenating natural riverside thermal hot springs at Jhinu Danda.",
    "highlights": [
      "Stand inside the 360° mountain amphitheater of Annapurna Base Camp (4,130m)",
      "Sunrise over Machhapuchhre, Annapurna South, and Hiunchuli",
      "Soak in the natural mineral hot springs of Jhinu Danda beside the Modi River",
      "Traverse traditional Gurung stone villages of Ghandruk and Chhomrong",
      "Physician-curated joint and knee recovery protocol for descent steps"
    ],
    "medicalFeatures": [
      "Daily altitude checking and pulse oximeter monitoring",
      "Musculoskeletal taping and knee support gear provided for descent staircases",
      "Post-trek thermal recovery guidance"
    ],
    "wellnessIncluded": true,
    "bestSeasons": [
      "Spring (Mar–May)",
      "Autumn (Sep–Nov)"
    ],
    "groupSize": "2 to 10 persons",
    "guideRatio": "1 Guide per 4 trekkers",
    "itinerary": [
      {
        "day": 1,
        "title": "Arrival in Pokhara & Medical Orientation",
        "altitude": 820,
        "walkingHours": "0 hrs",
        "accommodation": "Lakeside Hotel, Pokhara",
        "meals": "Dinner",
        "description": "Meet guide and medical coordinator in Pokhara. Briefing and pack check."
      },
      {
        "day": 2,
        "title": "Drive to Siwai & Trek to Chhomrong",
        "altitude": 2170,
        "distanceKm": 10,
        "walkingHours": "5 hrs",
        "accommodation": "Lodge in Chhomrong",
        "meals": "B, L, D",
        "description": "Terraced fields and stone stairs leading up to the gateway of the sanctuary."
      },
      {
        "day": 3,
        "title": "Trek to Dovan through Bamboo Forest",
        "altitude": 2600,
        "distanceKm": 11,
        "walkingHours": "5-6 hrs",
        "accommodation": "Lodge in Dovan",
        "meals": "B, L, D",
        "description": "Descend to Chhomrong Khola then climb up into tranquil bamboo and rhododendron canopy."
      },
      {
        "day": 4,
        "title": "Trek to Deurali",
        "altitude": 3200,
        "distanceKm": 9,
        "walkingHours": "4-5 hrs",
        "accommodation": "Lodge in Deurali",
        "meals": "B, L, D",
        "description": "Follow the steep canyon of Modi Khola as vegetation shifts to mountain grasses."
      },
      {
        "day": 5,
        "title": "Trek to Machhapuchhre Base Camp (MBC)",
        "altitude": 3700,
        "distanceKm": 7,
        "walkingHours": "3-4 hrs",
        "accommodation": "Lodge in MBC",
        "meals": "B, L, D",
        "description": "Open views of the fishtail peak looming dramatically overhead.",
        "medicalNote": "Check SpO2 upon arrival at 3,700m."
      },
      {
        "day": 6,
        "title": "Reach Annapurna Base Camp (ABC - 4,130m)",
        "altitude": 4130,
        "distanceKm": 5,
        "walkingHours": "2-3 hrs",
        "accommodation": "Sanctuary Lodge, ABC",
        "meals": "B, L, D",
        "description": "Gentle morning walk into the inner sanctuary. Sunset over the south face of Annapurna I.",
        "medicalNote": "Highest sleep point. Hydration check and thermal protection."
      },
      {
        "day": 7,
        "title": "Sunrise at ABC & Descend to Bamboo",
        "altitude": 2310,
        "distanceKm": 14,
        "walkingHours": "6 hrs",
        "accommodation": "Lodge in Bamboo",
        "meals": "B, L, D",
        "description": "Spectacular golden mountain sunrise. Descend with increasing oxygen levels."
      },
      {
        "day": 8,
        "title": "Trek to Jhinu Danda & Riverside Hot Springs Soak",
        "altitude": 1780,
        "distanceKm": 9,
        "walkingHours": "5 hrs",
        "accommodation": "Lodge in Jhinu Danda",
        "meals": "B, L, D",
        "description": "Afternoon spent soaking in mineral-rich natural thermal pools next to the cascading river.",
        "medicalNote": "Thermal hydrotherapy promotes deep fascia release and tendon recovery."
      },
      {
        "day": 9,
        "title": "Trek to Nayapul / Kyumi & Drive to Pokhara",
        "altitude": 820,
        "distanceKm": 8,
        "walkingHours": "3 hrs",
        "accommodation": "Pokhara Lakeside Resort",
        "meals": "B, L",
        "description": "Final short walk, jeep pickup, and lakeside celebration."
      },
      {
        "day": 10,
        "title": "Pokhara Wellness & Ayurveda Massage",
        "altitude": 820,
        "walkingHours": "0 hrs",
        "accommodation": "Pokhara Resort",
        "meals": "B, D",
        "description": "Full body herbal massage and restorative session."
      },
      {
        "day": 11,
        "title": "Fly to Kathmandu & Departure",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "Departure",
        "meals": "Breakfast",
        "description": "Return flight to Kathmandu and international connection."
      }
    ]
  },
  {
    "id": "gokyo-lakes-gokyo-ri",
    "title": "Gokyo Lakes & Gokyo Ri Trek",
    "subtitle": "Turquoise High Glacial Lakes & 360° Panorama of Four 8,000m Peaks",
    "region": "Everest",
    "durationDays": 13,
    "maxAltitudeMeters": 5357,
    "difficulty": "Moderate",
    "priceUSD": 1150,
    "isFeatured": true,
    "badge": "Nepal Trekking Planner Official Rate",
    "image": langtangLakeImg,
    "gallery": [
      langtangLakeImg,
      heroEverestImg
    ],
    "overview": "Gokyo Lakes is one of the most stunning alternatives to traditional Everest Base Camp. Visit six sacred cobalt-blue glacial lakes and ascend Gokyo Ri (5,357m) for unobstructed panoramic views of Mount Everest, Lhotse, Makalu, and Cho Oyu.",
    "highlights": [
      "Climb Gokyo Ri (5,357m) for epic panoramic view of four 8,000-meter giants",
      "Walk along the shores of sacred emerald and turquoise glacial lakes",
      "Traverse the Ngozumpa Glacier, the largest glacier in the Nepal Himalayas",
      "Experience authentic Sherpa culture in Machhermo, Dole, and Namche"
    ],
    "medicalFeatures": [
      "Twice-daily pulse oximeter and resting pulse tracking",
      "Lake Louise Score Acute Mountain Sickness screening",
      "High-altitude medical kit and emergency satellite dispatch"
    ],
    "wellnessIncluded": true,
    "bestSeasons": [
      "Spring (Mar–May)",
      "Autumn (Sep–Nov)"
    ],
    "groupSize": "2 to 10 persons",
    "guideRatio": "1 Certified Guide per group",
    "itinerary": [
      {
        "day": 1,
        "title": "Fly Kathmandu to Lukla & Trek to Phakding",
        "altitude": 2610,
        "walkingHours": "3-4 hrs",
        "accommodation": "Mountain Lodge",
        "meals": "B, L, D",
        "description": "Flight to Lukla and pleasant downhill walk along the Dudh Koshi river."
      },
      {
        "day": 2,
        "title": "Trek Phakding to Namche Bazaar",
        "altitude": 3440,
        "walkingHours": "5-6 hrs",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Cross the Hillary suspension bridge and climb into vibrant Namche Bazaar."
      },
      {
        "day": 3,
        "title": "Acclimatization Day at Namche Bazaar",
        "altitude": 3880,
        "walkingHours": "4 hrs",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Hike to Everest View Hotel and visit Khumjung village."
      },
      {
        "day": 4,
        "title": "Trek Namche Bazaar to Dole",
        "altitude": 4200,
        "walkingHours": "5 hrs",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Follow the scenic Gokyo Valley branch trail with Cho Oyu vistas."
      },
      {
        "day": 5,
        "title": "Trek Dole to Machhermo",
        "altitude": 4470,
        "walkingHours": "4-5 hrs",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Traverse scenic ridge lines with views of Kantega and Cho Oyu."
      },
      {
        "day": 6,
        "title": "Trek Machhermo to Gokyo Lakes",
        "altitude": 4790,
        "walkingHours": "4-5 hrs",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Arrive at the first, second, and third turquoise Gokyo Lakes."
      },
      {
        "day": 7,
        "title": "Summit Gokyo Ri (5,357m) & Explore 4th/5th Lakes",
        "altitude": 5357,
        "walkingHours": "5-6 hrs",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Early morning climb up Gokyo Ri for sunrise over Everest, Lhotse, and Makalu."
      },
      {
        "day": 8,
        "title": "Trek Gokyo to Dole",
        "altitude": 4200,
        "walkingHours": "5 hrs",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Pleasant descent along the river valley."
      },
      {
        "day": 9,
        "title": "Trek Dole to Namche Bazaar",
        "altitude": 3440,
        "walkingHours": "5 hrs",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Descend through rhododendron forests back to Namche."
      },
      {
        "day": 10,
        "title": "Trek Namche Bazaar to Lukla",
        "altitude": 2840,
        "walkingHours": "6-7 hrs",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Final day on trail celebrating with guides and porters in Lukla."
      },
      {
        "day": 11,
        "title": "Fly Lukla to Kathmandu",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "Boutique Hotel",
        "meals": "B, D",
        "description": "Morning flight to Kathmandu and airport transfer."
      },
      {
        "day": 12,
        "title": "Kathmandu Sightseeing & Rest",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "Boutique Hotel",
        "meals": "B",
        "description": "Explore UNESCO World Heritage sites."
      },
      {
        "day": 13,
        "title": "Final Departure",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "Departure",
        "meals": "B",
        "description": "Transfer to Tribhuvan International Airport for flight home."
      }
    ]
  },
  {
    "id": "upper-mustang-hidden-kingdom",
    "title": "Upper Mustang Hidden Kingdom Trek",
    "subtitle": "The Forbidden Kingdom of Lo Manthang & Ancient Tibetan Caves",
    "region": "Mustang",
    "durationDays": 14,
    "maxAltitudeMeters": 3840,
    "difficulty": "Moderate",
    "priceUSD": 1795,
    "isFeatured": true,
    "badge": "Nepal Trekking Planner Official Rate",
    "image": kathmanduStupaImg,
    "gallery": [
      kathmanduStupaImg,
      kailashDawnImg
    ],
    "overview": "Step into the walled kingdom of Lo Manthang in Upper Mustang, historically closed to outsiders until 1992. Explore dramatic arid canyons, wind-carved red sandstone cliffs, millennia-old sky caves, and authentic preserved Tibetan Buddhist culture.",
    "highlights": [
      "Explore the ancient 15th-century walled city of Lo Manthang",
      "Visit mystical Sky Caves carved into soaring vertical canyon cliffs",
      "Spectacular rain-shadow desert landscapes north of Annapurna and Dhaulagiri",
      "Special restricted area permit assistance with licensed government guide"
    ],
    "medicalFeatures": [
      "Altitude medical support and daily hydration protocols in dry desert climate",
      "Wilderness First Aid trained guide",
      "Direct emergency communications with Kathmandu operations"
    ],
    "wellnessIncluded": true,
    "bestSeasons": [
      "Spring (Mar–May)",
      "Summer / Monsoon (Jun–Aug)",
      "Autumn (Sep–Nov)"
    ],
    "groupSize": "Min 2 to 10 persons (Restricted Area)",
    "guideRatio": "1 Government Certified Guide per group",
    "itinerary": [
      {
        "day": 1,
        "title": "Drive / Fly Pokhara to Jomsom & Trek to Kagbeni",
        "altitude": 2810,
        "walkingHours": "3-4 hrs",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Flight to Jomsom and trek up the Kali Gandaki valley to historic Kagbeni gateway."
      },
      {
        "day": 2,
        "title": "Trek Kagbeni to Chele (Enter Restricted Area)",
        "altitude": 3050,
        "walkingHours": "5-6 hrs",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Pass the permit checkpoint and follow the Kali Gandaki river canyon to Chele."
      },
      {
        "day": 3,
        "title": "Trek Chele to Syanbochen",
        "altitude": 3800,
        "walkingHours": "6-7 hrs",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Cross scenic passes with vistas of Dhaulagiri and Nilgiri peaks."
      },
      {
        "day": 4,
        "title": "Trek Syanbochen to Ghami",
        "altitude": 3520,
        "walkingHours": "5 hrs",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Hike through Tibetan villages and descend to Ghami with long Mani walls."
      },
      {
        "day": 5,
        "title": "Trek Ghami to Tsarang",
        "altitude": 3560,
        "walkingHours": "5-6 hrs",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Cross Tsarang pass to the former capital with its 5-story palace and monastery."
      },
      {
        "day": 6,
        "title": "Trek Tsarang to Lo Manthang (The Walled Capital)",
        "altitude": 3840,
        "walkingHours": "4-5 hrs",
        "accommodation": "Heritage Lodge, Lo Manthang",
        "meals": "B, L, D",
        "description": "Enter the magnificent gates of the ancient walled city of Lo Manthang."
      },
      {
        "day": 7,
        "title": "Exploration of Lo Manthang & Chhoser Sky Caves",
        "altitude": 3840,
        "walkingHours": "4-5 hrs",
        "accommodation": "Heritage Lodge, Lo Manthang",
        "meals": "B, L, D",
        "description": "Visit the Royal Palace, ancient gompas, and centuries-old Jhong Cave in Chhoser."
      },
      {
        "day": 8,
        "title": "Trek Lo Manthang to Dhakmar",
        "altitude": 3820,
        "walkingHours": "6-7 hrs",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Visit Ghar Gompa (oldest gompa in Nepal) and stay near stunning red cliffs."
      },
      {
        "day": 9,
        "title": "Trek Dhakmar to Ghiling",
        "altitude": 3570,
        "walkingHours": "5-6 hrs",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Scenic descent through charming whitewashed Mustang settlements."
      },
      {
        "day": 10,
        "title": "Trek Ghiling to Chhuksang",
        "altitude": 2980,
        "walkingHours": "5-6 hrs",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Trek through canyon gorges to Chhuksang."
      },
      {
        "day": 11,
        "title": "Trek Chhuksang to Jomsom",
        "altitude": 2720,
        "walkingHours": "6 hrs",
        "accommodation": "Hotel, Jomsom",
        "meals": "B, L, D",
        "description": "Complete the trek back to Jomsom and celebrate completion."
      },
      {
        "day": 12,
        "title": "Fly Jomsom to Pokhara",
        "altitude": 820,
        "walkingHours": "0 hrs",
        "accommodation": "Lakeside Resort, Pokhara",
        "meals": "B",
        "description": "Morning flight back to Pokhara. Relax by Phewa Lake."
      },
      {
        "day": 13,
        "title": "Drive / Fly Pokhara to Kathmandu",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "Boutique Hotel, Kathmandu",
        "meals": "B, D",
        "description": "Return to Kathmandu for farewell dinner."
      },
      {
        "day": 14,
        "title": "International Departure",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "Departure",
        "meals": "B",
        "description": "Airport transfer for your journey home."
      }
    ]
  },
  {
    "id": "ebc-heli-return",
    "title": "Everest Base Camp with Helicopter Return",
    "subtitle": "Trek In to Base Camp (5,364m) & Fly Out by Helicopter to Lukla / Kathmandu",
    "region": "Everest",
    "durationDays": 11,
    "maxAltitudeMeters": 5545,
    "difficulty": "Challenging",
    "priceUSD": 1950,
    "isFeatured": true,
    "badge": "Nepal Trekking Planner Official Rate",
    "image": "/assets/aistudio/OIP_edb5d56b.webp",
    "gallery": [
      "/assets/aistudio/OIP_edb5d56b.webp",
      heroEverestImg
    ],
    "overview": "The ultimate Everest adventure with maximum efficiency. Trek up through the historic Khumbu Valley to Everest Base Camp and summit Kala Patthar, then bypass the 4-day knee-straining return trek by boarding a chartered helicopter right from Gorak Shep.",
    "highlights": [
      "All iconic highlights of the standard 14-day EBC trek completed in just 11 days",
      "Chartered helicopter flight from Gorak Shep overlooking the Khumbu Glacier and Everest",
      "Summit Kala Patthar (5,545m) for sunrise over Mount Everest",
      "Ideal for executives and travelers with tight vacation schedules"
    ],
    "medicalFeatures": [
      "Full physician-curated acclimatization profile during ascent",
      "Daily dual-time SpO2 pulse oximetry monitoring",
      "Helicopter descent completely eliminates downhill exhaustion and fatigue"
    ],
    "wellnessIncluded": true,
    "bestSeasons": [
      "Spring (Mar–May)",
      "Autumn (Sep–Dec)"
    ],
    "groupSize": "2 to 8 persons",
    "guideRatio": "1 Certified Guide per group",
    "itinerary": [
      {
        "day": 1,
        "title": "Arrival in Kathmandu",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "Boutique Hotel",
        "meals": "Welcome Dinner",
        "description": "Airport greeting, medical clearance, and expedition briefing."
      },
      {
        "day": 2,
        "title": "Fly to Lukla & Trek to Phakding",
        "altitude": 2610,
        "walkingHours": "3-4 hrs",
        "accommodation": "Mountain Lodge",
        "meals": "B, L, D",
        "description": "Scenic flight to Lukla and gentle initial descent to Phakding."
      },
      {
        "day": 3,
        "title": "Trek to Namche Bazaar",
        "altitude": 3440,
        "walkingHours": "5-6 hrs",
        "accommodation": "Lodge, Namche",
        "meals": "B, L, D",
        "description": "Climb through pine forests to the bustling Sherpa capital."
      },
      {
        "day": 4,
        "title": "Acclimatization Day at Namche",
        "altitude": 3880,
        "walkingHours": "4 hrs",
        "accommodation": "Lodge, Namche",
        "meals": "B, L, D",
        "description": "Hike to Everest View Hotel for first panorama of Everest and Ama Dablam."
      },
      {
        "day": 5,
        "title": "Trek to Tengboche Monastery",
        "altitude": 3860,
        "walkingHours": "5 hrs",
        "accommodation": "Lodge, Tengboche",
        "meals": "B, L, D",
        "description": "Visit the renowned Buddhist monastery in the shadow of Ama Dablam."
      },
      {
        "day": 6,
        "title": "Trek to Dingboche",
        "altitude": 4410,
        "walkingHours": "5-6 hrs",
        "accommodation": "Lodge, Dingboche",
        "meals": "B, L, D",
        "description": "Climb above tree line into the high valley of Dingboche."
      },
      {
        "day": 7,
        "title": "Acclimatization Day at Dingboche",
        "altitude": 5080,
        "walkingHours": "4 hrs",
        "accommodation": "Lodge, Dingboche",
        "meals": "B, L, D",
        "description": "Hike up Nangkartshang ridge to adjust to 5,000m altitude."
      },
      {
        "day": 8,
        "title": "Trek to Lobuche",
        "altitude": 4940,
        "walkingHours": "5 hrs",
        "accommodation": "Lodge, Lobuche",
        "meals": "B, L, D",
        "description": "Pass the memorials at Thokla Pass and follow the Khumbu Glacier."
      },
      {
        "day": 9,
        "title": "Everest Base Camp (5,364m) & Stay at Gorak Shep",
        "altitude": 5364,
        "walkingHours": "7-8 hrs",
        "accommodation": "Lodge, Gorak Shep",
        "meals": "B, L, D",
        "description": "Reach Everest Base Camp at the Khumbu Icefall. Return to Gorak Shep."
      },
      {
        "day": 10,
        "title": "Kala Patthar (5,545m) & Helicopter Return to Kathmandu",
        "altitude": 5545,
        "walkingHours": "3-4 hrs",
        "accommodation": "5-Star Hotel, Kathmandu",
        "meals": "B, D",
        "description": "Summit Kala Patthar for sunrise over Everest. Board helicopter from Gorak Shep for an awe-inspiring aerial flight back to Kathmandu."
      },
      {
        "day": 11,
        "title": "International Departure",
        "altitude": 1400,
        "walkingHours": "0 hrs",
        "accommodation": "Departure",
        "meals": "B",
        "description": "Private transfer to Kathmandu airport for flight home."
      }
    ]
  },
  {
    "id": "ghorepani-poon-hill-trek",
    "title": "Ghorepani Poon Hill Sunrise Trek",
    "subtitle": "Classic Himalayan Panorama, Rhododendron Forests & Gurung Villages",
    "region": "Annapurna",
    "durationDays": 5,
    "maxAltitudeMeters": 3210,
    "difficulty": "Moderate",
    "priceUSD": 390,
    "isFeatured": true,
    "badge": "Nepal Trekking Planner Official Rate",
    "image": "/images/machhapuchhre.webp",
    "gallery": [
      "/images/machhapuchhre.webp",
      kailashDawnImg
    ],
    "overview": "The most famous short trek in Nepal. Ascend through blooming rhododendron forests to Ghorepani and greet dawn at Poon Hill (3,210m) as the sunrise illuminates Dhaulagiri (8,167m) and Annapurna I (8,091m).",
    "highlights": [
      "Iconic sunrise over Dhaulagiri and Annapurna ranges from Poon Hill (3,210m)",
      "Trek through the world’s largest rhododendron forest",
      "Experience Gurung and Magar culture in Ghandruk and Ulleri",
      "Low altitude trek suitable for beginners, seniors, and families"
    ],
    "medicalFeatures": [
      "Low altitude profile with minimal AMS risk (max 3,210m)",
      "Gentle pacing and daily wellness stretches",
      "Wilderness First Aid certified guide"
    ],
    "wellnessIncluded": true,
    "bestSeasons": [
      "All year (Best: Oct–Dec, Mar–May)"
    ],
    "groupSize": "1 to 12 persons",
    "guideRatio": "1 Certified Guide per group",
    "itinerary": [
      {
        "day": 1,
        "title": "Drive Pokhara to Nayapul & Trek to Tikhedhunga / Ulleri",
        "altitude": 1960,
        "walkingHours": "4-5 hrs",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Short drive from Pokhara and trek along the Modi Khola river."
      },
      {
        "day": 2,
        "title": "Trek to Ghorepani through Rhododendron Forests",
        "altitude": 2860,
        "walkingHours": "5-6 hrs",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Climb the stone stairways of Ulleri and walk through lush ancient mossy forests."
      },
      {
        "day": 3,
        "title": "Poon Hill Sunrise (3,210m) & Trek to Tadapani",
        "altitude": 3210,
        "walkingHours": "5-6 hrs",
        "accommodation": "Teahouse Lodge",
        "meals": "B, L, D",
        "description": "Dawn hike to Poon Hill for a 360° golden Himalayan sunrise. Trek to Tadapani."
      },
      {
        "day": 4,
        "title": "Trek Tadapani to Ghandruk & Drive to Pokhara",
        "altitude": 1940,
        "walkingHours": "3-4 hrs",
        "accommodation": "Hotel, Pokhara",
        "meals": "B, L",
        "description": "Descend to the traditional stone village of Ghandruk and transfer to Pokhara."
      },
      {
        "day": 5,
        "title": "Pokhara Lakeside Relaxation & Departure",
        "altitude": 820,
        "walkingHours": "0 hrs",
        "accommodation": "Departure",
        "meals": "B",
        "description": "Morning boat ride on Phewa Lake and conclusion of the tour."
      }
    ]
  }
];
