import { RoutePath } from './navigation';

export type ServiceSlug =
  | 'opd'
  | 'kidney-dialysis'
  | 'cardiology'
  | 'dental'
  | 'diagnostics'
  | 'emergency'
  | 'counselling';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceFeature {
  title: string;
  description: string;
  statusNote?: string;
}

export interface CareStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: ServiceSlug;
  route: RoutePath;
  title: string;
  shortTitle: string;
  category: 'Primary Care' | 'Specialist Care' | 'Diagnostics' | 'Urgent Care' | 'Support Care';
  tagline: string;
  shortDescription: string;
  heroImage: string;
  heroAlt: string;
  overview: string[];
  features: ServiceFeature[];
  careJourney?: CareStep[];
  accessInfo: {
    hours: string;
    location: string;
    referralNote: string;
    contactPhone: string;
  };
  teamNote: string;
  clinicalNotice: string;
  faqs: FaqItem[];
  isEmergency?: boolean;
}
