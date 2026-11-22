import { GalleryItem } from "../types.ts";
import heroEverestImg from "../assets/images/hero_everest_ridge_1795333824806.jpg";
import kathmanduStupaImg from "../assets/images/kathmandu_heritage_stupa_1795333823857.jpg";
import wellnessRetreatImg from "../assets/images/himalayan_wellness_retreat_1795333824313.jpg";
import langtangLakeImg from "../assets/images/langtang_glacial_lake_1795333823500.jpg";

export const galleryItems: GalleryItem[] = [
  {
    "title": "Mount Everest & Nuptse Ridge",
    "location": "Kala Patthar Viewpoint (5,545m)",
    "image": heroEverestImg,
    "span": "md:col-span-2 md:row-span-2"
  },
  {
    "title": "Machhapuchhre (Fishtail)",
    "location": "Mardi Himal High Ridge (3,580m)",
    "image": "/images/machhapuchhre.jpg",
    "span": "md:col-span-1 md:row-span-1"
  },
  {
    "title": "Sacred Boudhanath Stupa",
    "location": "Kathmandu Heritage Sanctuary",
    "image": kathmanduStupaImg,
    "span": "md:col-span-1 md:row-span-1"
  },
  {
    "title": "Himalayan Yoga & Meditation",
    "location": "Nagarkot Mountain Terraces",
    "image": wellnessRetreatImg,
    "span": "md:col-span-1 md:row-span-1"
  },
  {
    "title": "Sacred Glacial Lake Gosaikunda",
    "location": "Langtang Sacred Lakes (4,380m)",
    "image": langtangLakeImg,
    "span": "md:col-span-1 md:row-span-1"
  }
];
