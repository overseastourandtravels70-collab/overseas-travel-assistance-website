import { WellnessPackage } from "../types.ts";
import wellnessRetreatImg from "../assets/images/himalayan_wellness_retreat_1795333824313.webp";
import langtangLakeImg from "../assets/images/langtang_glacial_lake_1795333823500.webp";

export const wellnessPackages: WellnessPackage[] = [
  {
    "id": "himalayan-sound-yoga",
    "title": "Himalayan Sound Healing & Prana Yoga Retreat",
    "duration": "5 to 7 Days",
    "location": "Nagarkot & Pokhara Mountain Lodges",
    "priceUSD": 850,
    "highlights": [
      "Daily 90-min Vinyasa & Yin Yoga led by certified Himalayan masters",
      "Authentic Tibetan Singing Bowl Sound Bath & Vibrational Therapy",
      "Ayurvedic Dosha Assessment & organic farm-to-table vegetarian nutrition",
      "Guided silent walking meditations through Himalayan pine forests",
      "Panoramic sunrise views over the Langtang and Everest ranges"
    ],
    "image": wellnessRetreatImg
  },
  {
    "id": "post-trek-ayurvedic-recovery",
    "title": "Post-Trek Himalayan Musculoskeletal & Panchakarma Recovery",
    "duration": "3 to 5 Days",
    "location": "Kathmandu Valley Heritage Wellness Sanctuary",
    "priceUSD": 680,
    "highlights": [
      "Abhyanga (Warm herbal oil massage) focused on quadriceps and knees",
      "Swedana (Himalayan herbal steam detox) for metabolic waste clearance",
      "Shirodhara third-eye continuous oil pour for deep nervous system reset",
      "Medical review with our travel medicine physician for post-trek health clearance",
      "Private mineral pool soak and guided restorative breathwork"
    ],
    "image": langtangLakeImg
  }
];
