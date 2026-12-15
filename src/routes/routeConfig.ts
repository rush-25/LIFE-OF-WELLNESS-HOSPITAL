import { DOCTORS } from '../data/doctorsData';
import { HEALTH_ARTICLES } from '../data/newsData';
import { SERVICES } from '../data/servicesData';
import { RoutePath } from '../types/navigation';

export const SITE_URL = 'https://lifeofwellnesshospital.com';
const DEFAULT_OG_IMAGE = `${SITE_URL}/images/hospital/campus/campus-exterior.webp`;

export interface SeoBreadcrumb {
  name: string;
  path: string;
}

export interface RouteSeoMeta {
  title: string;
  description: string;
  ogImage: string;
  ogType: 'website' | 'article';
  canonicalPath: string;
  breadcrumbs: SeoBreadcrumb[];
}

export const PAGE_TITLES: Record<string, string> = {
  '/': 'Life of Wellness Hospital | Free Healthcare, Dialysis & Bypass Surgery in Seeduwa, Sri Lanka',
  '/about': 'About Us | Life of Wellness Hospital — CGC Foundation, Seeduwa',
  '/services': 'Clinical Services | Life of Wellness Hospital Seeduwa',
  '/services/opd': 'Outpatient Department (OPD) | Life of Wellness Hospital Seeduwa',
  '/services/kidney-dialysis': 'Free Kidney Dialysis Unit | Life of Wellness Hospital Seeduwa',
  '/services/cardiology': 'Cardiology & Free Bypass Heart Surgery (CABG) | Life of Wellness Hospital',
  '/services/dental': 'Dental Department & Oral Health | Life of Wellness Hospital Seeduwa',
  '/services/diagnostics': 'Diagnostic Laboratory & Imaging Services | Life of Wellness Hospital',
  '/services/emergency': '24/7 Emergency Care (0112 260 369) | Life of Wellness Hospital Seeduwa',
  '/services/counselling': 'Counselling & Mental Wellbeing Support | Life of Wellness Hospital',
  '/doctors': 'Doctors & Medical Team | Life of Wellness Hospital Seeduwa',
  '/facilities': 'Hospital Facilities & Clinical Suites | Life of Wellness Hospital Seeduwa',
  '/patient-stories': 'Patient Stories | Life of Wellness Hospital Seeduwa, Sri Lanka',
  '/news': 'News & Health Insights | Life of Wellness Hospital Seeduwa',
  '/contact': 'Contact Us & Directions (Seeduwa) | Life of Wellness Hospital',
  '/privacy-policy': 'Privacy Policy | Life of Wellness Hospital Seeduwa',
};

const STATIC_ROUTE_SEO: Record<string, Omit<RouteSeoMeta, 'canonicalPath'>> = {
  '/': {
    title: PAGE_TITLES['/'],
    description:
      'Life of Wellness Hospital in Seeduwa, Sri Lanka (CGC Foundation) offers free Outpatient (OPD) care, Kidney Dialysis, Bypass Heart Surgery, Dental, Diagnostics & 24/7 Emergency.',
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  },
  '/about': {
    title: PAGE_TITLES['/about'],
    description:
      'Discover the founding vision of Rev. Prophet W.A.D. Kingsley, the CGC Foundation Governing Board, core values, and free healthcare mission at Life of Wellness Hospital in Seeduwa.',
    ogImage: `${SITE_URL}/images/hospital/campus/campus-exterior.webp`,
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
  },
  '/services': {
    title: PAGE_TITLES['/services'],
    description:
      'Explore 7 clinical departments at Life of Wellness Hospital Seeduwa: Outpatient (OPD), Free Kidney Dialysis, Cardiology & Bypass Heart Surgery, Dental, Diagnostics, 24/7 Emergency & Counselling.',
    ogImage: `${SITE_URL}/images/hospital/doctors/team-opd-care.webp`,
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ],
  },
  '/doctors': {
    title: PAGE_TITLES['/doctors'],
    description:
      'Meet the dedicated medical officers, nephrologists, cardiologists, dental surgeons, diagnostic specialists, and clinical counsellors serving at Life of Wellness Hospital, Seeduwa.',
    ogImage: `${SITE_URL}/images/hospital/doctors/team-opd-care.webp`,
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Doctors & Medical Team', path: '/doctors' },
    ],
  },
  '/facilities': {
    title: PAGE_TITLES['/facilities'],
    description:
      'Tour Life of Wellness Hospital in Seeduwa: inpatient wards, hemodialysis suite, cardiac cath lab, surgical theatre, diagnostics lab, pharmacy, and counselling spaces.',
    ogImage: `${SITE_URL}/images/hospital/campus/campus-exterior.webp`,
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Facilities', path: '/facilities' },
    ],
  },
  '/patient-stories': {
    title: PAGE_TITLES['/patient-stories'],
    description:
      'Read compassionate patient voices and family reflections from Outpatient, Kidney Dialysis, and Cardiac Care pathways at Life of Wellness Hospital, Seeduwa.',
    ogImage: `${SITE_URL}/images/hospital/patient-care/community-care.webp`,
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Patient Stories', path: '/patient-stories' },
    ],
  },
  '/news': {
    title: PAGE_TITLES['/news'],
    description:
      'Preventive health guides, kidney dialysis family tips, heart recovery pathways, and mental wellbeing articles from Life of Wellness Hospital, Seeduwa.',
    ogImage: `${SITE_URL}/images/hospital/patient-care/community-care.webp`,
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'News & Health Insights', path: '/news' },
    ],
  },
  '/contact': {
    title: PAGE_TITLES['/contact'],
    description:
      'Contact Life of Wellness Hospital at No. 385, Colombo Road, Mukalangamuwa, Seeduwa, Sri Lanka. Call our 24/7 hotline on 0112 260 369 or send an online enquiry.',
    ogImage: `${SITE_URL}/images/hospital/campus/campus-entrance-pharmacy.webp`,
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact Us', path: '/contact' },
    ],
  },
  '/privacy-policy': {
    title: PAGE_TITLES['/privacy-policy'],
    description:
      'Read how Life of Wellness Hospital protects patient confidentiality, personal enquiry data, and medical privacy standards in Sri Lanka.',
    ogImage: DEFAULT_OG_IMAGE,
    ogType: 'website',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ],
  },
};

export function resolveRouteSeo(route: RoutePath): RouteSeoMeta {
  const matchedService = SERVICES.find((s) => s.route === route);
  if (matchedService) {
    return {
      title: PAGE_TITLES[route] || `${matchedService.title} | Life of Wellness Hospital`,
      description: `${matchedService.tagline} ${matchedService.shortDescription}`.slice(0, 160),
      ogImage: `${SITE_URL}${matchedService.heroImage}`,
      ogType: 'website',
      canonicalPath: matchedService.route,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: matchedService.shortTitle, path: matchedService.route },
      ],
    };
  }

  if (route.startsWith('/doctors/')) {
    const slug = route.replace('/doctors/', '');
    const doctor = DOCTORS.find((d) => d.slug === slug);
    if (doctor) {
      return {
        title: `${doctor.name} (${doctor.specialty}) | Life of Wellness Hospital`,
        description: `${doctor.name} — ${doctor.specialty} at Life of Wellness Hospital, Seeduwa. ${doctor.bio}`.slice(0, 160),
        ogImage: `${SITE_URL}/images/hospital/doctors/team-opd-care.webp`,
        ogType: 'website',
        canonicalPath: `/doctors/${doctor.slug}`,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Doctors & Medical Team', path: '/doctors' },
          { name: doctor.name, path: `/doctors/${doctor.slug}` },
        ],
      };
    }
  }

  if (route.startsWith('/news/')) {
    const slug = route.replace('/news/', '');
    const article = HEALTH_ARTICLES.find((a) => a.slug === slug);
    if (article) {
      return {
        title: `${article.title} | Life of Wellness Hospital`,
        description: article.excerpt.slice(0, 160),
        ogImage: `${SITE_URL}${article.image}`,
        ogType: 'article',
        canonicalPath: `/news/${article.slug}`,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'News & Health Insights', path: '/news' },
          { name: article.title, path: `/news/${article.slug}` },
        ],
      };
    }
  }

  const staticMeta = STATIC_ROUTE_SEO[route] || STATIC_ROUTE_SEO['/'];
  const canonicalPath = STATIC_ROUTE_SEO[route] ? route : '/';
  return {
    ...staticMeta,
    canonicalPath,
  };
}

export function resolvePageTitle(route: RoutePath): string {
  return resolveRouteSeo(route).title;
}
