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

export type MegaMenuKey = 'about' | 'services' | 'doctors' | 'facilities' | 'news';

export interface MegaMenuItem {
  label: string;
  route: RoutePath;
  isEmergency?: boolean;
  sectionId?: string;
  facilityCategory?: 'All' | 'Campus' | 'Clinical Suites' | 'Patient Care' | 'Support Spaces';
}

export interface MegaMenuConfig {
  title: string;
  image: string;
  items: MegaMenuItem[];
}
