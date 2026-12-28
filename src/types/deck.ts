export type SlideId =
  | 'hero'
  | 'strategi'
  | 'capaian'
  | 'bisnis'
  | 'pilar'
  | 'talent'
  | 'rundown'
  | 'routing'
  | 'galeri'
  | 'merchandise'
  | 'master-timeline'
  | 'timeline';

export interface SlideMeta {
  id: SlideId;
  label: string;
  title: string;
}

export interface StrategyPillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  outcome: string;
  accent: 'red' | 'teal' | 'gold';
}

export interface BrandCollaboration {
  id: string;
  tier: string;
  brands: string;
  note: string;
}

export interface BenchmarkCity {
  id: string;
  city: string;
  venue: string;
  date: string;
  transaction: number;
  transactionLabel: string;
  noa: number;
  visitors: number;
}

export interface BusinessStage {
  id: string;
  phase: string;
  title: string;
  subtitle: string;
  items: {
    id: string;
    heading: string;
    detail: string;
  }[];
}

export interface EventPillarData {
  id: 'market' | 'faith' | 'charity' | 'family';
  label: string;
  title: string;
  description: string;
  highlights: string[];
  secondaryGroups?: {
    groupTitle: string;
    items: string[];
  }[];
}

export interface TalentItem {
  id: string;
  name: string;
  category: 'musisi' | 'ustadz';
  role: string;
  image: string;
}

export interface SegmentTarget {
  id: string;
  title: string;
  description: string;
}

export interface RundownSlot {
  id: string;
  time: string;
  activity: string;
  highlight?: boolean;
}

export interface RundownDay {
  id: string;
  dayLabel: string;
  shortLabel: string;
  focus: string;
  slots: RundownSlot[];
}

export interface DailyRhythmBlock {
  id: string;
  period: string;
  title: string;
  detail: string;
}

export interface RoutingCity {
  id: string;
  week: 1 | 2 | 3;
  dateRange: string;
  city: string;
  venue: string;
  status: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'gate-stage' | 'booth' | 'layout';
  categoryLabel: string;
  description: string;
  image: string;
}

export interface MerchItem {
  id: string;
  name: string;
  description: string;
  requirement: string;
  image: string;
}

export interface MasterTimelineStep {
  id: string;
  order: number;
  agenda: string;
  periodCode: string;
  weekLabel: string;
  phase: 'planning' | 'production' | 'execution';
  startCol: number; // 0..14
  spanCols: number; // 1..4
  deliverable: string;
}

export interface TimelineDay {
  id: string;
  day: string;
  phaseCode: string;
  activity: string;
  details: string;
  stageType: 'prep' | 'event';
}

export interface EvaluationReport {
  id: string;
  title: string;
  description: string;
}

export interface DeckData {
  meta: {
    organizer: string;
    brandTitle: string;
    theme: string;
    year: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tagline: string;
    highlights: string[];
    promos: { id: string; title: string; detail: string }[];
    kpiCitiesValue: string;
    kpiCitiesLabel: string;
    kpiNoaValue: string;
    kpiNoaLabel: string;
    keyVisualImage: string;
  };
  strategy: {
    heading: string;
    subheading: string;
    bigIdeaNarrative: string;
    pillars: StrategyPillar[];
    chain: { step: string; detail: string }[];
    positioning: string[];
    collaborations: BrandCollaboration[];
  };
  benchmark: {
    heading: string;
    subheading: string;
    totalTransactionLabel: string;
    totalNoaLabel: string;
    totalVisitorsLabel: string;
    cities: BenchmarkCity[];
  };
  business: {
    heading: string;
    subheading: string;
    stages: BusinessStage[];
  };
  eventPillars: {
    heading: string;
    subheading: string;
    items: EventPillarData[];
  };
  talents: {
    heading: string;
    subheading: string;
    items: TalentItem[];
    homelessMedia: {
      title: string;
      description: string;
      keyMessage: string;
      image: string;
    };
    segments: SegmentTarget[];
  };
  rundown: {
    heading: string;
    subheading: string;
    dailyOverview: DailyRhythmBlock[];
    days: RundownDay[];
  };
  routing: {
    heading: string;
    subheading: string;
    ramadanNote: string;
    cities: RoutingCity[];
  };
  gallery: {
    heading: string;
    subheading: string;
    kvPerKotaTitle: string;
    kvPerKotaImage: string;
    items: GalleryItem[];
    merchHeading: string;
    merchSubheading: string;
    merchItems: MerchItem[];
  };
  masterTimeline: {
    heading: string;
    subheading: string;
    steps: MasterTimelineStep[];
  };
  timeline: {
    heading: string;
    subheading: string;
    masterNote: string;
    days: TimelineDay[];
    reportsHeading: string;
    reports: EvaluationReport[];
  };
}

export interface LightboxState {
  isOpen: boolean;
  src: string;
  title: string;
  caption?: string;
}
