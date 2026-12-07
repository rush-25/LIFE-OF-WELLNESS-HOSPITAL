export type RoutePath =
  | '/'
  | '/about'
  | '/services'
  | '/services/opd'
  | '/services/kidney-dialysis'
  | '/services/cardiology'
  | '/services/dental'
  | '/services/diagnostics'
  | '/services/emergency'
  | '/services/counselling'
  | '/doctors'
  | '/facilities'
  | '/patient-stories'
  | '/news'
  | '/contact'
  | '/privacy-policy'
  | `/doctors/${string}`
  | `/news/${string}`;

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

export interface DepartmentItem {
  id: string;
  name: string;
  category: 'Clinical' | 'Diagnostic' | 'Support';
  summary: string;
  serviceRoute: RoutePath;
  leadStatus: string;
  image: string;
}

export interface DoctorProfile {
  slug: string;
  name: string;
  designation: string;
  specialty: string;
  department: string;
  serviceRoute: RoutePath;
  qualifications: string;
  registrationNote: string;
  consultationHours: string;
  bio: string;
  focusAreas: string[];
  verificationStatus: string;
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
