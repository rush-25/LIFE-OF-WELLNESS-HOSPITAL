import {
  PatientStory,
} from '../types/hospital';

export const HOSPITAL_INFO = {
  name: 'Life of Wellness Hospital',
  shortName: 'Life of Wellness',
  motto: 'Your Health, Our Mission',
  tagline: 'Your Health, Our Mission — Modern Healthcare. Human Compassion. Hope for Every Life.',
  founderName: 'Rev. Prophet W.A.D. Kingsley',
  foundationName: "CGC Foundation & Christ's Gospel Church Sri Lanka",
  addressLines: [
    'No. 385, Colombo Road,',
    'Mukalangamuwa,',
    'Seeduwa, Sri Lanka.',
  ],
  fullAddress: 'No. 385, Colombo Road, Mukalangamuwa, Seeduwa, Sri Lanka.',
  phoneDisplay: '0112 260 369',
  phoneHref: 'tel:+94112260369',
  email: 'info@cgchospital.com',
  secondaryEmail: 'info@lifeofwellnesshospital.com',
  emailHref: 'mailto:info@cgchospital.com',
  emergencyPhoneStatus: '0112 260 369 (24/7 Emergency Hotline)',
  visitingHoursStatus: 'Morning: 9:00 AM – 11:00 AM | Evening: 4:00 PM – 6:00 PM',
  opdHoursStatus: 'Open 24 Hours, 7 Days a Week',
  googleMapsQuery:
    'https://www.google.com/maps/search/?api=1&query=Wellness+Hospital,+Seeduwa,+Sri+Lanka',
  officialWebsite: 'https://lifeofwellnesshospital.com/',
};

export const GOVERNING_BOARD = [
  {
    name: 'Rev. Prophet W.A.D. Kingsley',
    role: 'Chairman',
    org: 'CGC Foundation · Founder',
    image: '/images/hospital/doctors/founder-kingsley.webp',
  },
  {
    name: 'Rev. Sampath Pieris',
    role: 'Chief Executive Officer',
    org: 'CGC Foundation · Life of Wellness Hospital',
    image: '/images/hospital/doctors/board-sampath-pieris.webp',
  },
  {
    name: 'Rev. Dulani Swarnalatha',
    role: 'Director',
    org: 'Governing Board · CGC Foundation',
    image: '/images/hospital/doctors/board-dulani-swarnalatha.webp',
  },
  {
    name: 'Sis Thimri Shalona Wanigasinghe',
    role: 'Director',
    org: 'Governing Board · CGC Foundation',
    image: '/images/hospital/doctors/board-thimri-wanigasinghe.webp',
  },
  {
    name: 'Shehara Wanigasinghe',
    role: 'Director',
    org: 'Governing Board · CGC Foundation',
    image: '/images/hospital/doctors/board-shehara-wanigasinghe.webp',
  },
];

export const HOSPITAL_PHASES = [
  {
    stage: '1st Stage',
    title: 'Life of Wellness Hospital Website Launch on 23rd December',
    description:
      "The first stage of CGC Hospital's journey begins with the launch of its website on 23rd December—a significant day honoring the birth date of Rev. Prophet W.A.D. Kingsley. This marks the hospital's digital presence, providing accessible healthcare information and community outreach.",
  },
  {
    stage: '2nd Stage',
    title: 'Kidney Dialysis Services',
    description:
      "After the website launch, Life of Wellness Hospital's second phase focuses on providing free Kidney Dialysis services to those in need—offering life-saving renal care to ease the burden on individuals suffering from kidney failure who cannot afford regular dialysis.",
  },
  {
    stage: '3rd Stage',
    title: 'Bypass Heart Surgeries',
    description:
      'The third phase introduces Bypass Heart Surgeries, offered free of charge to those in dire need of cardiac surgery who are unable to afford the costs—saving countless lives by providing heart patients with essential surgical intervention.',
  },
];

export const CORE_VALUES = [
  {
    title: 'Compassionate Healthcare',
    description:
      'Every patient encounter is grounded in empathy, kindness, and deep respect for human dignity at every stage of healing.',
  },
  {
    title: 'Patient-Centred Care',
    description:
      'Clinical decisions and care pathways are shaped around the individual needs, comfort, and wellbeing of each patient and their family.',
  },
  {
    title: 'Accessibility for All',
    description:
      'Rooted in our founding commitment to serve people in need without discrimination based on religion, ethnicity, caste, or background.',
  },
  {
    title: 'Dedicated Medical Professionals',
    description:
      'Our clinical, nursing, and support teams work collaboratively to uphold attentive, ethical, and conscientious standards of care.',
  },
  {
    title: 'Commitment to Wellbeing',
    description:
      'Beyond treating illness, we support physical recovery, preventive health awareness, and emotional resilience for lasting wellness.',
  },
];

export const PATIENT_STORIES: PatientStory[] = [
  {
    id: 'story-1',
    department: 'Outpatient & Community Care',
    quote:
      'Approved patient testimonial awaiting written consent and confirmation from Life of Wellness Hospital management. Real patient experiences will be featured here with full respect for privacy.',
    attribution: 'Verified Patient Voice — [Hospital management to confirm]',
    context: 'Published only with documented patient permission',
    consentStatus: 'Awaiting hospital-approved testimonial',
  },
  {
    id: 'story-2',
    department: 'Kidney Dialysis Support',
    quote:
      'Space reserved for an approved dialysis patient or family reflection, highlighting compassionate nursing care and ongoing support. [Hospital management to confirm].',
    attribution: 'Dialysis Care Family — [Hospital management to confirm]',
    context: 'Published only with documented patient permission',
    consentStatus: 'Awaiting hospital-approved testimonial',
  },
  {
    id: 'story-3',
    department: 'Cardiology & Recovery Care',
    quote:
      "Space reserved for an approved cardiac recovery story reviewed by clinical leadership and shared with the patient's explicit consent. [Hospital management to confirm].",
    attribution: 'Cardiac Care Patient — [Hospital management to confirm]',
    context: 'Published only with documented patient permission',
    consentStatus: 'Awaiting hospital-approved testimonial',
  },
];

export { SERVICES, DEPARTMENTS } from './servicesData';
export { DOCTORS } from './doctorsData';
export { FACILITIES } from './facilitiesData';
export { HEALTH_ARTICLES } from './newsData';
