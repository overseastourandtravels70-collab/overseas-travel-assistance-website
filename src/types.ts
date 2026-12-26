export interface Currency {
  code: string;
  symbol: string;
  rateToUSD: number;
}

export interface ItineraryDay {
  day: number | string;
  title: string;
  altitude?: number;
  walkingHours?: string;
  accommodation?: string;
  meals?: string;
  description: string;
  medicalNote?: string;
  distanceKm?: number;
}

export interface Trek {
  id: string;
  title: string;
  subtitle: string;
  region: string;
  durationDays: number;
  maxAltitudeMeters: number;
  difficulty: 'Moderate' | 'Challenging' | 'Strenuous' | string;
  priceUSD: number;
  isFeatured?: boolean;
  badge?: string;
  image: string;
  gallery: string[];
  overview: string;
  highlights: string[];
  medicalFeatures?: string[];
  includes?: string[];
  excludes?: string[];
  fitnessLevel?: string;
  bestSeason?: string;
  bestSeasons?: string[];
  groupSize?: string;
  guideRatio?: string;
  wellnessIncluded?: boolean;
  itinerary: ItineraryDay[];
}

export interface CatalogItem {
  id: string;
  title: string;
  region: string;
  durationDays: number;
  difficulty: string;
  maxAltitude: string;
  priceUSD: number;
  sourceNote: string;
  highlights: string[];
}

export interface KailashPackage {
  id: string;
  title: string;
  badge: string;
  route: string;
  duration: string;
  priceUSD: number;
  featured?: boolean;
  image: string;
  summary: string;
  highlights: string[];
  itinerary: Array<{
    day: string;
    title: string;
    desc: string;
  }>;
}

export interface IndianTour {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  originalPriceUSD: string;
  priceUSD: string;
  badge: string;
  image: string;
  highlights: string[];
}

export interface WellnessPackage {
  id: string;
  title: string;
  duration: string;
  location: string;
  priceUSD: number;
  highlights: string[];
  image: string;
  description?: string;
  features?: string[];
}

export interface MedicalService {
  id: string;
  title: string;
  description: string;
  turnaround: string;
  costSavings: string;
  features: string[];
  inclusions?: string[];
  estimatedUSD?: string;
  accreditedFacility?: string;
}

export interface JourneyStep {
  step: number;
  title: string;
  subtitle: string;
  iconName: string;
  location: string;
  duration: string;
  color: string;
  description: string;
  deliverables: string[];
  quote: string;
}

export interface RoadmapPhase {
  phase: number;
  name: string;
  status: string;
  statusColor: string;
  tag: string;
  summary: string;
  milestones: string[];
  commercialGoal: string;
}

export interface Testimonial {
  name: string;
  role: string;
  trip: string;
  avatar: string;
  rating: number;
  content: string;
}

export interface GalleryItem {
  title: string;
  location: string;
  image: string;
  span: string;
}

export interface BlogPostSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: 'Altitude Medicine' | 'Kailash & Pilgrimage' | 'Trekking Guides' | 'Nepal Travel Tips';
  publishedAt: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  featured?: boolean;
  keyTakeaways: string[];
  sections: BlogPostSection[];
  relatedInquirySubject: string;
}

export interface WebMcpToolDefinition {
  name: string;
  title?: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute?: (input: Record<string, unknown>) => Promise<unknown> | unknown;
  annotations?: {
    readOnlyHint?: boolean;
    consequentialHint?: boolean;
    idempotentHint?: boolean;
    destructiveHint?: boolean;
    openWorldHint?: boolean;
  };
}

export interface WebMcpModelContext {
  registerTool?: (tool: WebMcpToolDefinition, options?: { signal?: AbortSignal }) => void;
  provideContext?: (context: { tools: WebMcpToolDefinition[] }) => void;
  unregisterTool?: (name: string) => void;
  clearContext?: () => void;
  getTools?: () => WebMcpToolDefinition[];
  addEventListener?: (type: string, listener: (evt: Event) => void) => void;
  removeEventListener?: (type: string, listener: (evt: Event) => void) => void;
}

declare global {
  interface Navigator {
    modelContext?: WebMcpModelContext;
  }
  interface Document {
    modelContext?: WebMcpModelContext;
  }
}

declare module 'react' {
  interface FormHTMLAttributes<T> {
    toolname?: string;
    tooldescription?: string;
    toolautosubmit?: string | boolean;
  }
  interface InputHTMLAttributes<T> {
    toolparamtitle?: string;
    toolparamdescription?: string;
  }
  interface TextareaHTMLAttributes<T> {
    toolparamtitle?: string;
    toolparamdescription?: string;
  }
  interface SelectHTMLAttributes<T> {
    toolparamtitle?: string;
    toolparamdescription?: string;
  }
}


