export const PAGE_TITLES: Record<string, string> = {
  '/': 'Life of Wellness Hospital',
  '/about': 'About Us – Life of Wellness Hospital',
  '/services': 'Services – Life of Wellness Hospital',
  '/services/opd': 'Outpatient Department (OPD) – Life of Wellness Hospital',
  '/services/kidney-dialysis': 'Kidney Dialysis – Life of Wellness Hospital',
  '/services/cardiology': 'Cardiology & Bypass Heart Surgery – Life of Wellness Hospital',
  '/services/dental': 'Dental Department – Life of Wellness Hospital',
  '/services/diagnostics': 'Diagnostic Services – Life of Wellness Hospital',
  '/services/emergency': 'Emergency Care – Life of Wellness Hospital',
  '/services/counselling': 'Counselling & Support – Life of Wellness Hospital',
  '/doctors': 'Doctors – Life of Wellness Hospital',
  '/facilities': 'Facilities – Life of Wellness Hospital',
  '/patient-stories': 'Patient Stories – Life of Wellness Hospital',
  '/news': 'News & Health Insights – Life of Wellness Hospital',
  '/contact': 'Contact Us – Life of Wellness Hospital',
  '/privacy-policy': 'Privacy Policy – Life of Wellness Hospital',
};

export function resolvePageTitle(route: string): string {
  if (route.startsWith('/doctors/')) {
    return 'Doctor Profile | Life of Wellness Hospital';
  }
  if (route.startsWith('/news/')) {
    return 'Health Insight Article | Life of Wellness Hospital';
  }
  return PAGE_TITLES[route] || PAGE_TITLES['/'];
}
