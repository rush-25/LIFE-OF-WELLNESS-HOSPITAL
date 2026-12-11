export * from './navigation';
export * from './doctor';
export * from './service';

import { RoutePath } from './navigation';

export interface DepartmentItem {
  id: string;
  name: string;
  category: 'Clinical' | 'Diagnostic' | 'Support';
  summary: string;
  serviceRoute: RoutePath;
  leadStatus: string;
  image: string;
}

export interface FacilityPhoto {
  id: string;
  title: string;
  category: 'Campus' | 'Clinical Suites' | 'Patient Care' | 'Support Spaces';
  caption: string;
  image: string;
  alt: string;
  featured?: boolean;
  verificationNote: string;
}

export interface PatientStory {
  id: string;
  department: string;
  quote: string;
  attribution: string;
  context: string;
  consentStatus: string;
}

export interface HealthArticle {
  slug: string;
  title: string;
  category: 'Preventive Health' | 'Kidney Care' | 'Heart Health' | 'Community Wellness' | 'Mental Wellbeing';
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  content: string[];
  keyTakeaways: string[];
  clinicalReviewNote: string;
}
