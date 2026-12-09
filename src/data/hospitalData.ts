import {
  DepartmentItem,
  DoctorProfile,
  FacilityPhoto,
  HealthArticle,
  PatientStory,
  ServiceItem,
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
    image: '/images/founder-kingsley.webp',
  },
  {
    name: 'Rev. Sampath Pieris',
    role: 'Chief Executive Officer',
    org: 'CGC Foundation · Life of Wellness Hospital',
    image: '/images/hospital/board-sampath-pieris.webp',
  },
  {
    name: 'Rev. Dulani Swarnalatha',
    role: 'Director',
    org: 'Governing Board · CGC Foundation',
    image: '/images/hospital/board-dulani-swarnalatha.webp',
  },
  {
    name: 'Sis Thimri Shalona Wanigasinghe',
    role: 'Director',
    org: 'Governing Board · CGC Foundation',
    image: '/images/hospital/board-thimri-wanigasinghe.webp',
  },
  {
    name: 'Shehara Wanigasinghe',
    role: 'Director',
    org: 'Governing Board · CGC Foundation',
    image: '/images/hospital/board-shehara-wanigasinghe.webp',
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

export const SERVICES: ServiceItem[] = [
  {
    slug: 'opd',
    route: '/services/opd',
    title: 'Outpatient Department (OPD)',
    shortTitle: 'Outpatient (OPD)',
    category: 'Primary Care',
    tagline: 'Accessible everyday medical consultations and preventive care for the community.',
    shortDescription:
      'General consultations, comprehensive health assessments, personalised treatment plans, preventive healthcare, and specialist referrals.',
    heroImage: '/images/hospital/team-opd-care.webp',
    heroAlt: 'Doctors and nursing team reviewing patient care plans in the Outpatient Department',
    overview: [
      'The Outpatient Department (OPD) at Life of Wellness Hospital serves as the welcoming first point of contact for individuals and families seeking medical guidance, timely evaluations, and ongoing health support.',
      'Our clinicians focus on attentive listening, clear communication, and coordinated care—ensuring patients receive practical treatment plans or seamless referrals to specialist departments when required.',
    ],
    features: [
      {
        title: 'General Consultations',
        description:
          'Evaluation and management of everyday acute illnesses, fever, respiratory symptoms, and general health concerns.',
      },
      {
        title: 'Health Assessments',
        description:
          'Baseline clinical check-ups, vital sign monitoring, and structured health evaluations tailored to your age and medical history.',
      },
      {
        title: 'Treatment Plans',
        description:
          'Clear, patient-friendly care plans and follow-up guidance designed to support safe recovery and ongoing condition management.',
      },
      {
        title: 'Preventive Healthcare',
        description:
          'Guidance on lifestyle, early risk identification, and routine monitoring to protect long-term family wellness.',
      },
      {
        title: 'Diagnostic Support',
        description:
          'Coordinated ordering and clinical review of laboratory or diagnostic investigations as recommended by the attending physician.',
      },
      {
        title: 'Specialist Referrals',
        description:
          'Smooth internal coordination when a patient requires specialist evaluation in cardiology, nephrology, dental, or counselling services.',
      },
    ],
    careJourney: [
      {
        step: '01',
        title: 'Reception & Registration',
        description: 'Check in at our Seeduwa hospital reception desk with any prior medical records or prescriptions.',
      },
      {
        step: '02',
        title: 'Clinical Consultation',
        description: 'Meet with an attending physician for a thorough, unhurried assessment and clear discussion of findings.',
      },
      {
        step: '03',
        title: 'Diagnostics & Care Plan',
        description: 'Receive your treatment plan, diagnostic recommendations, or specialist referral as clinically indicated.',
      },
    ],
    accessInfo: {
      hours: 'Open 24 Hours, 7 Days a Week (Call 0112 260 369 for specialist clinic schedules)',
      location: 'Ground Floor, Life of Wellness Hospital, Seeduwa',
      referralNote: 'Walk-in and scheduled consultations — free primary OPD care for underprivileged individuals in need',
      contactPhone: HOSPITAL_INFO.phoneDisplay,
    },
    teamNote: 'General Practitioners, Family Medicine Physicians & Outpatient Nursing Team',
    clinicalNotice:
      'Life of Wellness Hospital provides accessible Outpatient Department consultations free of charge to underprivileged and vulnerable individuals regardless of background, religion, or ethnicity. Call 0112 260 369 for current specialist clinic times.',
    faqs: [
      {
        question: 'How do I access the Outpatient Department?',
        answer:
          'You may visit Life of Wellness Hospital at No. 385, Colombo Road, Mukalangamuwa, Seeduwa, or call our 24/7 reception desk on 0112 260 369 to confirm specialist clinic timings and registration.',
      },
      {
        question: 'What should I bring to my consultation?',
        answer:
          'Please bring any previous medical reports, recent laboratory results, a list of current medications, and your national identification if available.',
      },
      {
        question: 'Can the OPD doctor refer me to a specialist department?',
        answer:
          'Yes. When specialist assessment is needed, our OPD physicians coordinate referrals to relevant clinical departments or external specialist care as appropriate.',
      },
    ],
  },
  {
    slug: 'kidney-dialysis',
    route: '/services/kidney-dialysis',
    title: 'Kidney Dialysis',
    shortTitle: 'Kidney Dialysis',
    category: 'Specialist Care',
    tagline: 'Compassionate, attentive renal replacement care in a calm healing environment.',
    shortDescription:
      'Structured kidney care and hemodialysis support delivered with strict clinical hygiene, comfort, and dedicated patient monitoring.',
    heroImage: '/images/hospital/dialysis-unit.webp',
    heroAlt: 'Modern kidney dialysis treatment unit with ergonomic patient chairs and dialysis machines',
    overview: [
      'Living with chronic kidney disease requires dependable, compassionate medical support. Our Kidney Dialysis service is designed to provide safe, dignified treatment in a calm, spotless environment.',
      'We work closely with patients and their families to support regular treatment schedules, clinical monitoring, and overall physical and emotional comfort throughout every dialysis session.',
    ],
    features: [
      {
        title: 'Comprehensive Kidney Care',
        description:
          'Structured renal care coordination focused on patient safety, vascular access care, and ongoing clinical evaluation.',
      },
      {
        title: 'Hemodialysis',
        description:
          'Life-saving, monitored hemodialysis sessions using modern dialysis machines with strict infection-control protocols and attentive nursing supervision.',
      },
      {
        title: 'Peritoneal Dialysis',
        description:
          'Peritoneal dialysis care and clinical guidance supporting chronic kidney disease patients under specialist nephrology oversight.',
      },
      {
        title: 'Patient Comfort & Monitoring',
        description:
          'Continuous vital-sign observation, ergonomic treatment seating, and supportive nursing presence throughout each session.',
      },
    ],
    careJourney: [
      {
        step: '01',
        title: 'Nephrology & Referral Review',
        description: 'Review of your nephrologist prescription, blood work, and dialysis care requirements.',
      },
      {
        step: '02',
        title: 'Pre-Session Assessment',
        description: 'Weight, blood pressure, and clinical readiness check prior to beginning treatment.',
      },
      {
        step: '03',
        title: 'Monitored Treatment Session',
        description: 'Attentive care by trained nursing staff in a peaceful, hygienic dialysis unit.',
      },
      {
        step: '04',
        title: 'Post-Session Recovery & Scheduling',
        description: 'Post-treatment observation and coordination of your next scheduled session.',
      },
    ],
    accessInfo: {
      hours: 'Scheduled Dialysis Sessions — Call 0112 260 369 for session timings & registration',
      location: 'Renal & Dialysis Unit, Life of Wellness Hospital, Seeduwa',
      referralNote: 'Free life-saving kidney dialysis support for underprivileged patients in need; prior nephrology referral and blood reports recommended',
      contactPhone: HOSPITAL_INFO.phoneDisplay,
    },
    teamNote: 'Consultant Nephrologists, Dialysis Nurses & Renal Dietitians',
    clinicalNotice:
      'Through the CGC Foundation mission, Life of Wellness Hospital is dedicated to providing free kidney dialysis support to vulnerable and underprivileged patients in need. Please call 0112 260 369 to arrange an assessment and schedule.',
    faqs: [
      {
        question: 'Is peritoneal dialysis available at Life of Wellness Hospital?',
        answer:
          'Yes — our Kidney Dialysis Unit supports both hemodialysis and peritoneal dialysis care for chronic kidney disease patients. Please call 0112 260 369 to speak with our clinical coordinator regarding scheduling and eligibility.',
      },
      {
        question: 'What documentation is needed before starting hemodialysis?',
        answer:
          'Patients are asked to provide their nephrologist referral, recent laboratory reports, and current medication list when registering with our Kidney Dialysis Unit.',
      },
      {
        question: 'How do I enquire about dialysis scheduling and support?',
        answer:
          'Please contact our hospital reception on 0112 260 369 or email info@cgchospital.com so our team can guide you on current availability and scheduling.',
      },
    ],
  },
  {
    slug: 'cardiology',
    route: '/services/cardiology',
    title: 'Cardiology & Bypass Heart Surgery',
    shortTitle: 'Cardiology & Bypass',
    category: 'Specialist Care',
    tagline: 'Dedicated cardiovascular assessment, surgical care pathways, and recovery support.',
    shortDescription:
      'Cardiovascular evaluation, Coronary Artery Bypass Grafting (CABG) care pathways, pre-operative preparation, and post-operative recovery support.',
    heroImage: '/images/hospital/cardiac-cath-lab.webp',
    heroAlt: 'Cardiology catheterisation and bypass heart surgery diagnostic suite',
    overview: [
      'Heart health demands clarity, clinical precision, and steady reassurance for both patients and their loved ones. Life of Wellness Hospital is committed to supporting patients through cardiovascular assessment and surgical cardiac care pathways.',
      'From initial cardiac evaluation and Coronary Artery Bypass Grafting (CABG) coordination through pre-operative preparation and structured post-operative recovery, our focus remains on patient safety, dignity, and long-term heart wellbeing.',
    ],
    features: [
      {
        title: 'Cardiovascular Assessment',
        description:
          'Structured evaluation of cardiac symptoms, risk factors, and diagnostic findings to guide appropriate treatment.',
      },
      {
        title: 'Coronary Artery Bypass Grafting (CABG)',
        description:
          'Life-saving bypass heart surgery care pathways provided free of charge to underprivileged and vulnerable individuals in need, coordinated with specialist cardiac surgeons.',
      },
      {
        title: 'Pre-Operative Care',
        description:
          'Comprehensive clinical readiness, patient and family briefing, and necessary pre-surgical evaluations to prepare safely for surgery.',
      },
      {
        title: 'Post-Operative Care',
        description:
          'Attentive clinical observation, wound care guidance, and medication management during the critical recovery phase.',
      },
      {
        title: 'Recovery & Lifestyle Support',
        description:
          'Long-term guidance on gradual physical recovery, heart-healthy nutrition, and follow-up monitoring.',
      },
    ],
    careJourney: [
      {
        step: '01',
        title: 'Cardiology Evaluation',
        description: 'Thorough review of cardiac history, symptoms, and diagnostic results with the clinical team.',
      },
      {
        step: '02',
        title: 'Pre-Operative Preparation',
        description: 'Clear explanation of the care plan, pre-surgical tests, and family counselling prior to intervention.',
      },
      {
        step: '03',
        title: 'Surgical & Post-Operative Care',
        description: 'Structured clinical monitoring and compassionate nursing care focused on safe stabilisation.',
      },
      {
        step: '04',
        title: 'Rehabilitation & Follow-Up',
        description: 'Ongoing recovery milestones, medication review, and long-term preventive heart care.',
      },
    ],
    accessInfo: {
      hours: '24/7 Hospital Support — Call 0112 260 369 for Cardiology Specialist Clinic schedules',
      location: 'Cardiac Care Wing, Life of Wellness Hospital, Seeduwa',
      referralNote: 'Free bypass heart surgery support available for eligible underprivileged patients; prior cardiac reports recommended',
      contactPhone: HOSPITAL_INFO.phoneDisplay,
    },
    teamNote: 'Consultant Cardiologists & Cardiothoracic Surgical Team',
    clinicalNotice:
      'Life of Wellness Hospital is committed to making life-saving cardiac care and bypass heart surgeries accessible free of financial barriers to vulnerable individuals across Sri Lanka. Call 0112 260 369 for consultation bookings.',
    faqs: [
      {
        question: 'What is Coronary Artery Bypass Grafting (CABG)?',
        answer:
          'CABG is a surgical procedure designed to improve blood flow to the heart muscle when coronary arteries are narrowed or blocked. Your cardiologist determines whether surgical or medical management is most suitable for your condition.',
      },
      {
        question: 'What happens during pre-operative preparation?',
        answer:
          'Pre-operative care includes reviewing medical history, completing necessary blood and cardiac evaluations, discussing medications, and ensuring both the patient and family understand every step of recovery.',
      },
      {
        question: 'How do I schedule a cardiology enquiry?',
        answer:
          'Contact the hospital directly on 0112 260 369 or submit a general enquiry via our Contact page. For sudden chest pain or severe breathlessness, seek immediate emergency medical attention.',
      },
    ],
  },
  {
    slug: 'dental',
    route: '/services/dental',
    title: 'Dental Department',
    shortTitle: 'Dental Care',
    category: 'Primary Care',
    tagline: 'Gentle, hygienic oral healthcare supporting comfort and lifelong dental wellness.',
    shortDescription:
      'Patient-friendly dental consultations, preventive oral health guidance, and confirmed dental treatments in a calm, clean setting.',
    heroImage: '/images/hospital/dental-care.webp',
    heroAlt: 'Dental surgeon providing attentive oral health examination to a patient',
    overview: [
      'Oral health is an essential part of overall physical wellbeing. The Dental Department at Life of Wellness Hospital provides attentive, gentle dental care focused on comfort, hygiene, and patient education.',
      'Whether visiting for an oral health examination or seeking relief from dental discomfort, patients are welcomed in a calm, well-maintained clinical suite.',
    ],
    features: [
      {
        title: 'Dental Consultations & Oral Examinations',
        description:
          'Thorough assessment of teeth, gums, and oral health with clear explanation of recommended care.',
      },
      {
        title: 'Preventive Oral Hygiene Guidance',
        description:
          'Practical advice for children, adults, and older patients to prevent decay and gum disease.',
      },
      {
        title: 'Standard & Advanced Dental Procedures',
        description:
          'Routine dental check-ups, preventative advice, standard treatments, and advanced oral procedures delivered in a clean, patient-friendly suite.',
      },
    ],
    accessInfo: {
      hours: 'Call 0112 260 369 to confirm current Dental Department clinic hours',
      location: 'Dental Suite, Life of Wellness Hospital, Seeduwa',
      referralNote: 'Please contact reception on 0112 260 369 to book a dental consultation',
      contactPhone: HOSPITAL_INFO.phoneDisplay,
    },
    teamNote: 'Dental Care Professionals & Clinical Assistants',
    clinicalNotice:
      'The complete list of available dental procedures and clinic hours will be updated following confirmation by Life of Wellness Hospital.',
    faqs: [
      {
        question: 'How can I confirm which dental treatments are currently offered?',
        answer:
          'Please call our hospital reception on 0112 260 369 to confirm available dental procedures and current clinic session times.',
      },
      {
        question: 'Is the dental department suitable for anxious patients or children?',
        answer:
          'Yes. Our clinical approach prioritises gentle communication, patience, and comfort for patients of all ages.',
      },
    ],
  },
  {
    slug: 'diagnostics',
    route: '/services/diagnostics',
    title: 'Diagnostic Services',
    shortTitle: 'Diagnostics',
    category: 'Diagnostics',
    tagline: 'Accurate clinical investigations supporting timely and informed medical decisions.',
    shortDescription:
      'Reliable diagnostic support, confirmed laboratory and clinical testing services, and clear patient preparation guidance.',
    heroImage: '/images/hospital/diagnostics-lab.webp',
    heroAlt: 'Clinical laboratory technologists conducting diagnostic microscopy and sample analysis',
    overview: [
      'Timely, accurate diagnostics are foundational to effective medical treatment. Life of Wellness Hospital provides diagnostic support to assist clinicians in evaluating symptoms, monitoring chronic conditions, and guiding treatment plans.',
      'Our team prioritises clear patient preparation instructions, respectful sample handling, and prompt communication of results to your attending physician.',
    ],
    features: [
      {
        title: 'Confirmed Diagnostic Facilities',
        description:
          'On-site clinical diagnostic capabilities supporting OPD and specialist care — [Hospital management to confirm exact laboratory and imaging equipment list].',
        statusNote: 'Hospital management to confirm modalities',
      },
      {
        title: 'Available Clinical Tests',
        description:
          'Routine blood investigations, cardiac screening tests, and general diagnostic panels — [Hospital management to confirm full test directory].',
      },
      {
        title: 'Patient Preparation Guidance',
        description:
          'Clear pre-test instructions regarding fasting, hydration, and regular medications before arriving for your test.',
      },
    ],
    careJourney: [
      {
        step: '01',
        title: 'Doctor Request & Preparation',
        description: 'Bring your physician request form and follow any fasting or preparation instructions provided.',
      },
      {
        step: '02',
        title: 'Sample Collection or Investigation',
        description: 'Gentle, hygienic sample collection or diagnostic assessment conducted by trained staff.',
      },
      {
        step: '03',
        title: 'Report Review',
        description: 'Results are shared for clinical interpretation with your attending doctor to guide next steps.',
      },
    ],
    accessInfo: {
      hours: '[Hospital management to confirm diagnostic unit hours]',
      location: 'Diagnostics Unit, Life of Wellness Hospital, Seeduwa',
      referralNote: 'Physician request form recommended; contact reception for fasting instructions',
      contactPhone: HOSPITAL_INFO.phoneDisplay,
    },
    teamNote: 'Diagnostic & Laboratory Technologists — [Hospital management to confirm]',
    clinicalNotice:
      'Exact diagnostic modalities, imaging equipment, and test turnaround times are subject to confirmation by Life of Wellness Hospital.',
    faqs: [
      {
        question: 'Do I need to fast before diagnostic blood tests?',
        answer:
          'Certain tests (such as fasting blood glucose or lipid profiles) require fasting for 8–12 hours, while others do not. Always confirm with your doctor or call 0112 260 369 before your visit.',
      },
      {
        question: 'How do I receive my test results?',
        answer:
          '[Hospital management to confirm report collection hours and delivery process]. We recommend reviewing all diagnostic reports with your doctor.',
      },
    ],
  },
  {
    slug: 'emergency',
    route: '/services/emergency',
    title: 'Emergency Care / EDU',
    shortTitle: 'Emergency / EDU',
    category: 'Urgent Care',
    tagline: 'Clear urgent-care guidance, triage readiness, and verified hospital contact information.',
    shortDescription:
      'Emergency Department Unit (EDU) information, urgent arrival guidance, confirmed operating hours, and verified emergency contact protocols.',
    heroImage: '/images/hospital/emergency-entrance.webp',
    heroAlt: 'Emergency Care Centre entrance providing 24/7 urgent medical support',
    isEmergency: true,
    overview: [
      'During urgent medical situations, timely, calm, and responsive clinical care is essential. The Emergency Care Department (EDU) at Life of Wellness Hospital operates 24 hours a day, 7 days a week to provide urgent medical care and dedicated case management.',
      'Our emergency team is reachable around the clock via our hospital hotline on 0112 260 369 at No. 385, Colombo Road, Mukalangamuwa, Seeduwa.',
    ],
    features: [
      {
        title: '24/7 Emergency Hotline',
        description:
          'Call 0112 260 369 any time, day or night, to reach Life of Wellness Hospital Emergency Care. In immediate life-threatening emergencies anywhere in Sri Lanka, you may also dial 1990 (Suwa Seriya National Ambulance Service).',
      },
      {
        title: '24-Hour Urgent Care & Case Management',
        description:
          'Our Emergency Care Department operates 24 hours a day, 7 days a week with dedicated case management and triage support for urgent medical needs.',
      },
      {
        title: 'Hospital Location',
        description:
          'No. 385, Colombo Road, Mukalangamuwa, Seeduwa, Sri Lanka — directly accessible from the Colombo–Negombo (A3) main road.',
      },
      {
        title: 'Emergency Arrival Instructions',
        description:
          "If visiting for an urgent concern, bring the patient's current medication list, known allergies, and any recent medical records if immediately available.",
      },
    ],
    accessInfo: {
      hours: 'Open 24 Hours a Day, 7 Days a Week (24/7)',
      location: 'Emergency Entrance, No. 385, Colombo Road, Mukalangamuwa, Seeduwa',
      referralNote: 'No referral needed for urgent medical evaluation — 24/7 dedicated case management',
      contactPhone: '0112 260 369 (24/7 Emergency Hotline)',
    },
    teamNote: '24/7 Emergency Medical Officers & Triage Nursing Team',
    clinicalNotice:
      'Important safety notice: Never delay emergency care. Call Life of Wellness Hospital 24/7 on 0112 260 369, or in an immediate life-threatening emergency anywhere in Sri Lanka, dial 1990 (Suwa Seriya National Ambulance Service).',
    faqs: [
      {
        question: 'Is the Emergency Department open 24/7?',
        answer:
          'Yes. The Emergency Care Department and hospital hotline (0112 260 369) operate 24 hours a day, 7 days a week with dedicated case management.',
      },
      {
        question: 'What should I do in a life-threatening emergency?',
        answer:
          "If someone is experiencing chest pain, difficulty breathing, severe bleeding, stroke symptoms, or loss of consciousness, call Sri Lanka's national emergency ambulance service (1990) immediately.",
      },
    ],
  },
  {
    slug: 'counselling',
    route: '/services/counselling',
    title: 'Counselling & Support',
    shortTitle: 'Counselling & Support',
    category: 'Support Care',
    tagline: 'Confidential emotional, psychological, and family support on the journey to wellness.',
    shortDescription:
      'Mental and emotional wellbeing guidance, psychological counselling information, patient and family support, and stress management care.',
    heroImage: '/images/hospital/counselling-lounge.webp',
    heroAlt: 'Private sunlit hospital counselling and family support suite',
    overview: [
      'True healing encompasses both physical health and emotional peace. At Life of Wellness Hospital, our Counselling & Support services recognise the emotional weight that illness, chronic treatment, and life stressors can place on individuals and their families.',
      'We provide a respectful, private, and non-judgemental environment open to people of every background, faith, and walk of life.',
    ],
    features: [
      {
        title: 'Mental & Emotional Wellbeing',
        description:
          'Supportive conversations focused on emotional resilience, coping with diagnosis, and restoring hope during difficult seasons.',
      },
      {
        title: 'Psychological Counselling',
        description:
          'Structured, confidential counselling support — [Hospital management to confirm clinical psychologist and counsellor availability].',
      },
      {
        title: 'Patient & Caregiver Support',
        description:
          'Compassionate guidance for families supporting loved ones through chronic illness, dialysis, or cardiac recovery.',
      },
      {
        title: 'Stress Management Guidance',
        description:
          'Practical strategies for managing everyday anxiety, caregiver fatigue, and emotional overwhelm.',
      },
    ],
    accessInfo: {
      hours: '[Hospital management to confirm counselling session hours]',
      location: 'Patient Support & Counselling Suite, Life of Wellness Hospital, Seeduwa',
      referralNote: 'Confidential enquiries may be made through hospital reception on 0112 260 369',
      contactPhone: HOSPITAL_INFO.phoneDisplay,
    },
    teamNote: 'Counselling & Patient Support Specialists — [Hospital management to confirm]',
    clinicalNotice:
      'All psychological and clinical counselling content and service availability are subject to review and confirmation by Life of Wellness Hospital.',
    faqs: [
      {
        question: 'Are counselling sessions confidential?',
        answer:
          'Yes. Patient dignity and confidentiality are foundational to our counselling and support services, in accordance with ethical healthcare standards.',
      },
      {
        question: 'Can family members or caregivers access support?',
        answer:
          'Yes. Caring for a loved one with a serious health condition can be emotionally demanding, and our support services welcome both patients and caregivers. [Hospital management to confirm session booking details].',
      },
    ],
  },
];

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'dept-opd',
    name: 'Outpatient & Primary Care',
    category: 'Clinical',
    summary: 'Everyday medical consultations, preventive health assessments, and coordinated specialist referrals.',
    serviceRoute: '/services/opd',
    leadStatus: 'General Practitioners & Outpatient Nursing Team',
    image: '/images/hospital/team-opd-care.webp',
  },
  {
    id: 'dept-renal',
    name: 'Nephrology & Kidney Dialysis',
    category: 'Clinical',
    summary: 'Dedicated renal care, hemodialysis, and peritoneal dialysis support in a calm, spotless treatment suite.',
    serviceRoute: '/services/kidney-dialysis',
    leadStatus: 'Consultant Nephrologists, Dialysis Nurses & Dietitians',
    image: '/images/hospital/dialysis-unit.webp',
  },
  {
    id: 'dept-cardiology',
    name: 'Cardiology & Cardiac Surgery',
    category: 'Clinical',
    summary: 'Cardiovascular assessment, free CABG bypass surgical pathways, pre-operative preparation, and recovery care.',
    serviceRoute: '/services/cardiology',
    leadStatus: 'Consultant Cardiologists & Cardiothoracic Surgical Team',
    image: '/images/hospital/cardiac-cath-lab.webp',
  },
  {
    id: 'dept-dental',
    name: 'Dental & Oral Health',
    category: 'Clinical',
    summary: 'Gentle dental consultations, preventive oral care, and standard & advanced dental procedures.',
    serviceRoute: '/services/dental',
    leadStatus: 'Dental Surgeons & Clinical Assistants',
    image: '/images/hospital/dental-care.webp',
  },
  {
    id: 'dept-diagnostics',
    name: 'Clinical Diagnostics',
    category: 'Diagnostic',
    summary: 'Laboratory investigations and clinical diagnostic support assisting accurate, timely medical care.',
    serviceRoute: '/services/diagnostics',
    leadStatus: 'Clinical Laboratory & Diagnostic Technologists',
    image: '/images/hospital/diagnostics-lab.webp',
  },
  {
    id: 'dept-edu',
    name: 'Emergency Care / EDU',
    category: 'Clinical',
    summary: '24/7 urgent clinical assessment, emergency hotline (0112 260 369), and dedicated case management.',
    serviceRoute: '/services/emergency',
    leadStatus: '24/7 Emergency Medical Officers & Triage Nursing Team',
    image: '/images/hospital/emergency-entrance.webp',
  },
  {
    id: 'dept-counselling',
    name: 'Counselling & Patient Support',
    category: 'Support',
    summary: 'Confidential psychological wellbeing, stress management, and compassionate family support.',
    serviceRoute: '/services/counselling',
    leadStatus: 'Counselling & Patient Support Specialists',
    image: '/images/hospital/counselling-support.webp',
  },
];

export const DOCTORS: DoctorProfile[] = [
  {
    slug: 'opd-medical-officer',
    name: 'Outpatient Department Lead',
    designation: 'Senior Medical Officer — [Hospital management to confirm]',
    specialty: 'General Medicine & OPD',
    department: 'Outpatient Department (OPD)',
    serviceRoute: '/services/opd',
    qualifications: '[Hospital management to confirm verified medical qualifications]',
    registrationNote: 'SLMC Registration: [Hospital management to confirm]',
    consultationHours: '[Hospital management to confirm consultation schedule]',
    bio: 'Verified physician biography and clinical profile will be published here upon confirmation by Life of Wellness Hospital administration.',
    focusAreas: ['General Medical Consultations', 'Preventive Health Assessments', 'Chronic Disease Monitoring'],
    verificationStatus: 'Awaiting verified staff profile from hospital management',
  },
  {
    slug: 'nephrology-dialysis-lead',
    name: 'Nephrology & Dialysis Lead',
    designation: 'Consultant Nephrologist — [Hospital management to confirm]',
    specialty: 'Nephrology & Kidney Care',
    department: 'Kidney Dialysis',
    serviceRoute: '/services/kidney-dialysis',
    qualifications: '[Hospital management to confirm verified medical qualifications]',
    registrationNote: 'SLMC Registration: [Hospital management to confirm]',
    consultationHours: '[Hospital management to confirm consultation schedule]',
    bio: 'Verified specialist profile overseeing kidney care and hemodialysis treatment protocols will be published upon hospital confirmation.',
    focusAreas: ['Chronic Kidney Disease Care', 'Hemodialysis Oversight', 'Renal Patient Education'],
    verificationStatus: 'Awaiting verified staff profile from hospital management',
  },
  {
    slug: 'cardiology-lead',
    name: 'Cardiology & Cardiac Care Lead',
    designation: 'Consultant Cardiologist — [Hospital management to confirm]',
    specialty: 'Cardiology & Bypass Care',
    department: 'Cardiology & Bypass Heart Surgery',
    serviceRoute: '/services/cardiology',
    qualifications: '[Hospital management to confirm verified medical qualifications]',
    registrationNote: 'SLMC Registration: [Hospital management to confirm]',
    consultationHours: '[Hospital management to confirm consultation schedule]',
    bio: 'Verified consultant profile for cardiovascular evaluation, CABG surgical pathway coordination, and post-operative recovery care.',
    focusAreas: ['Cardiovascular Assessment', 'CABG Care Coordination', 'Post-Operative Heart Recovery'],
    verificationStatus: 'Awaiting verified staff profile from hospital management',
  },
  {
    slug: 'dental-department-lead',
    name: 'Dental Department Lead',
    designation: 'Dental Surgeon — [Hospital management to confirm]',
    specialty: 'Dental & Oral Health',
    department: 'Dental Department',
    serviceRoute: '/services/dental',
    qualifications: '[Hospital management to confirm verified medical qualifications]',
    registrationNote: 'SLMC Registration: [Hospital management to confirm]',
    consultationHours: '[Hospital management to confirm consultation schedule]',
    bio: 'Verified dental surgeon profile providing compassionate general and preventive oral healthcare at Life of Wellness Hospital.',
    focusAreas: ['Oral Health Examinations', 'Preventive Dentistry', 'Patient-Friendly Dental Care'],
    verificationStatus: 'Awaiting verified staff profile from hospital management',
  },
  {
    slug: 'diagnostics-lead',
    name: 'Diagnostics Unit Lead',
    designation: 'Clinical Diagnostics Lead — [Hospital management to confirm]',
    specialty: 'Diagnostic Services',
    department: 'Diagnostic Services',
    serviceRoute: '/services/diagnostics',
    qualifications: '[Hospital management to confirm verified qualifications]',
    registrationNote: 'Professional Registration: [Hospital management to confirm]',
    consultationHours: '[Hospital management to confirm unit hours]',
    bio: 'Verified diagnostic specialist profile overseeing accurate laboratory and clinical testing standards.',
    focusAreas: ['Clinical Investigations', 'Quality Assurance', 'Diagnostic Coordination'],
    verificationStatus: 'Awaiting verified staff profile from hospital management',
  },
  {
    slug: 'counselling-support-lead',
    name: 'Counselling & Support Lead',
    designation: 'Clinical Counsellor — [Hospital management to confirm]',
    specialty: 'Counselling & Mental Wellbeing',
    department: 'Counselling & Support',
    serviceRoute: '/services/counselling',
    qualifications: '[Hospital management to confirm verified qualifications]',
    registrationNote: 'Professional Accreditation: [Hospital management to confirm]',
    consultationHours: '[Hospital management to confirm session hours]',
    bio: 'Verified counselling specialist profile supporting emotional wellbeing, stress management, and family care.',
    focusAreas: ['Emotional Wellbeing', 'Caregiver Support', 'Stress Management'],
    verificationStatus: 'Awaiting verified staff profile from hospital management',
  },
];

export const FACILITIES: FacilityPhoto[] = [
  {
    id: 'fac-campus',
    title: 'Life of Wellness Hospital Campus — Seeduwa',
    category: 'Campus',
    caption: 'Our modern multi-storey hospital building along Colombo Road, Mukalangamuwa, Seeduwa.',
    image: '/images/hospital/campus-exterior.webp',
    alt: 'Life of Wellness Hospital building exterior in Seeduwa, Sri Lanka',
    featured: true,
    verificationNote: 'Official Life of Wellness Hospital campus photography.',
  },
  {
    id: 'fac-entrance',
    title: 'Main Entrance & Hospital Pharmacy',
    category: 'Campus',
    caption: 'Accessible ramp entrance and on-site pharmacy welcoming patients and families.',
    image: '/images/hospital/campus-entrance-pharmacy.webp',
    alt: 'Life of Wellness Hospital main entrance and pharmacy',
    verificationNote: 'Official Life of Wellness Hospital entrance photography.',
  },
  {
    id: 'fac-ward',
    title: 'Inpatient Care Ward',
    category: 'Patient Care',
    caption: 'Bright, spotless hospital ward beds with privacy curtains and attentive bedside care.',
    image: '/images/hospital/ward-beds.webp',
    alt: 'Clean inpatient hospital ward with modern beds and green privacy curtains',
    verificationNote: 'Official Life of Wellness Hospital inpatient ward photography.',
  },
  {
    id: 'fac-dialysis',
    title: 'Kidney Dialysis Care Unit',
    category: 'Patient Care',
    caption: 'Modern hemodialysis treatment stations designed around clinical hygiene and patient comfort.',
    image: '/images/hospital/dialysis-unit.webp',
    alt: 'Modern kidney dialysis treatment chairs and machines',
    verificationNote: 'Clinical renal unit photography.',
  },
  {
    id: 'fac-cardiology',
    title: 'Cardiology & Cath Lab Suite',
    category: 'Clinical Suites',
    caption: 'Advanced cardiac diagnostic imaging and interventional care environment.',
    image: '/images/hospital/cardiac-cath-lab.webp',
    alt: 'Cardiology catheterisation and diagnostic imaging suite',
    verificationNote: 'Clinical cardiac suite photography.',
  },
  {
    id: 'fac-theatre',
    title: 'Operating Theatre & Surgical Team',
    category: 'Clinical Suites',
    caption: 'Equipped surgical suite with C-arm imaging and dedicated surgical specialists.',
    image: '/images/hospital/surgical-theatre.webp',
    alt: 'Surgical team operating inside hospital surgical theatre',
    verificationNote: 'Clinical surgical theatre photography.',
  },
  {
    id: 'fac-diagnostics',
    title: 'Clinical Diagnostics Laboratory',
    category: 'Clinical Suites',
    caption: 'Dedicated laboratory technologists performing accurate microscopy and diagnostic testing.',
    image: '/images/hospital/diagnostics-lab.webp',
    alt: 'Clinical laboratory technologists analysing diagnostic samples',
    verificationNote: 'Clinical diagnostics laboratory photography.',
  },
  {
    id: 'fac-icu',
    title: 'Critical Care & Continuous Monitoring',
    category: 'Patient Care',
    caption: 'Round-the-clock physician and nursing supervision for intensive patient monitoring.',
    image: '/images/hospital/icu-critical-care.webp',
    alt: 'Doctors and nurses monitoring patients in intensive care unit',
    verificationNote: 'Critical care unit photography.',
  },
  {
    id: 'fac-dental',
    title: 'Dental Care Suite',
    category: 'Clinical Suites',
    caption: 'Attentive, gentle oral healthcare consultations and dental procedures.',
    image: '/images/hospital/dental-care.webp',
    alt: 'Dentist examining patient in dental suite',
    verificationNote: 'Dental care photography.',
  },
  {
    id: 'fac-emergency',
    title: '24/7 Emergency & Cardiac Resuscitation Readiness',
    category: 'Patient Care',
    caption: 'Immediate emergency response readiness with cardiac defibrillation and monitoring equipment.',
    image: '/images/hospital/emergency-defibrillator.webp',
    alt: 'Nurse holding cardiac defibrillator paddles next to CardioMax monitor',
    verificationNote: 'Emergency care readiness photography.',
  },
  {
    id: 'fac-signboard',
    title: 'Hospital Reception & Brand Wall',
    category: 'Support Spaces',
    caption: 'Life of Wellness Hospital indoor reception signage welcoming visitors with warmth.',
    image: '/images/hospital/campus-signboard.webp',
    alt: 'Life of Wellness Hospital indoor wall signage and logo',
    verificationNote: 'Official Life of Wellness Hospital interior photography.',
  },
  {
    id: 'fac-opd-care',
    title: 'Outpatient Clinical Nursing Care',
    category: 'Patient Care',
    caption: 'Attentive outpatient nursing care and clinical preparation with strict hygiene standards.',
    image: '/images/hospital/opd-nurse-patient.webp',
    alt: 'Nurse attending to outpatient care with protective equipment',
    verificationNote: 'Outpatient care photography.',
  },
  {
    id: 'fac-reception',
    title: 'Reception & Patient Waiting Lounge',
    category: 'Support Spaces',
    caption: 'Bright, welcoming reception desk and comfortable seating area for patients and visiting families.',
    image: '/images/hospital/reception-lounge.webp',
    alt: 'Modern hospital reception desk and bright patient waiting lounge',
    verificationNote: 'Hospital reception and lounge photography.',
  },
  {
    id: 'fac-pharmacy',
    title: 'Hospital Pharmacy & Medication Care',
    category: 'Patient Care',
    caption: 'On-site pharmacy counter providing attentive prescription dispensing and patient medication guidance.',
    image: '/images/hospital/pharmacy-care.webp',
    alt: 'Hospital pharmacist assisting a patient at the pharmacy counter',
    verificationNote: 'Hospital pharmacy care photography.',
  },
  {
    id: 'fac-counselling',
    title: 'Counselling & Family Support Suite',
    category: 'Support Spaces',
    caption: 'Quiet, private room designed for confidential emotional counselling and family care conversations.',
    image: '/images/hospital/counselling-lounge.webp',
    alt: 'Calm, sunlit private counselling and family support room',
    verificationNote: 'Hospital counselling suite photography.',
  },
  {
    id: 'fac-community',
    title: 'Community Health Outreach',
    category: 'Patient Care',
    caption: 'Preventive health screenings and compassionate community care accessible to every neighbour.',
    image: '/images/hospital/community-care.webp',
    alt: 'Doctor checking blood pressure during a community health outreach session',
    verificationNote: 'Community health outreach photography.',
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

export const HEALTH_ARTICLES: HealthArticle[] = [
  {
    slug: 'understanding-preventive-health-checkups',
    title: 'Why Routine Preventive Health Check-Ups Matter at Every Stage of Life',
    category: 'Preventive Health',
    date: 'Health Education Guide',
    readTime: '4 min read',
    image: '/images/hospital/community-care.webp',
    imageAlt: 'Doctor conducting preventive blood pressure screening at community health camp',
    excerpt:
      'Early clinical conversations and regular blood pressure, glucose, and general health checks can identify silent risks long before symptoms appear.',
    content: [
      'Many common long-term health conditions—including hypertension, diabetes, and early cardiovascular risk—develop gradually without noticeable day-to-day symptoms. Routine preventive visits to an Outpatient Department give individuals a calm, proactive opportunity to understand their baseline health.',
      'During a preventive assessment, a clinician reviews family history, lifestyle habits, blood pressure, and age-appropriate screening recommendations. Rather than waiting until discomfort disrupts daily life, preventive care empowers families to make steady, manageable adjustments early.',
      'At Life of Wellness Hospital, our commitment to accessible healthcare includes encouraging community members to seek timely medical guidance regardless of background. Please speak with a qualified physician to determine which routine check-ups are right for your personal medical history.',
    ],
    keyTakeaways: [
      'Many chronic conditions remain silent in early stages; baseline checks provide valuable clarity.',
      'Bring previous medical records and medication lists to every OPD consultation.',
      'Always consult a qualified physician for personalised screening intervals.',
    ],
    clinicalReviewNote: 'Educational content — [Hospital clinical team to review and confirm prior to publication].',
  },
  {
    slug: 'supporting-loved-ones-through-kidney-dialysis',
    title: 'Supporting a Loved One Through Regular Kidney Dialysis Care',
    category: 'Kidney Care',
    date: 'Patient & Family Guide',
    readTime: '5 min read',
    image: '/images/hospital/dialysis-treatment.webp',
    imageAlt: 'Patient receiving monitored kidney dialysis care',
    excerpt:
      'Practical and emotional ways families can create comfort, consistency, and dignity for relatives undergoing regular renal care.',
    content: [
      'Beginning regular dialysis is a major adjustment for both patients and the family members who stand beside them. Consistency, calm preparation, and clear communication with the renal care team make each treatment week more manageable.',
      'Simple practical habits—such as keeping an organised folder of medication lists and lab results, planning restful transport after sessions, and following the dietary and fluid guidance prescribed by a nephrologist—help protect patient comfort and safety.',
      'Equally important is emotional encouragement. Chronic kidney care can feel tiring over time, and open conversations with healthcare providers or counselling support teams help both patients and caregivers stay supported.',
    ],
    keyTakeaways: [
      'Follow only the specific fluid and dietary guidance prescribed by your nephrologist.',
      'Keep an up-to-date list of medications and recent test reports for every session.',
      'Caregiver wellbeing matters too—reach out for counselling support when needed.',
    ],
    clinicalReviewNote: 'Educational content — [Hospital clinical team to review and confirm prior to publication].',
  },
  {
    slug: 'heart-health-and-preparing-for-cardiac-recovery',
    title: 'Protecting Heart Health and Understanding Cardiac Recovery Pathways',
    category: 'Heart Health',
    date: 'Cardiovascular Wellness',
    readTime: '5 min read',
    image: '/images/hospital/cardiac-cath-lab.webp',
    imageAlt: 'Modern cardiology diagnostic and surgical suite',
    excerpt:
      'Recognising early warning signs, asking clear questions during cardiology consultations, and building steady post-operative recovery habits.',
    content: [
      'Cardiovascular wellbeing is shaped by everyday habits, timely clinical evaluation, and attentive follow-up. Understanding personal risk factors such as blood pressure, cholesterol, blood sugar, smoking history, and family background allows clinicians to tailor heart-protective care.',
      'When surgical intervention such as Coronary Artery Bypass Grafting (CABG) is recommended by a specialist, preparation and structured post-operative care are just as vital as the procedure itself. Knowing what to expect before and after surgery helps reduce anxiety for the entire family.',
      'Gradual return to daily activity under medical supervision, adherence to prescribed medications, and regular cardiology follow-up visits form the foundation of safe long-term recovery.',
    ],
    keyTakeaways: [
      'Never ignore sudden chest pain, pressure, or unexplained breathlessness—seek urgent emergency medical help.',
      'Write down your questions before cardiology appointments so every concern is addressed.',
      'Follow structured post-operative recovery and medication schedules closely.',
    ],
    clinicalReviewNote: 'Educational content — [Hospital clinical team to review and confirm prior to publication].',
  },
  {
    slug: 'caring-for-emotional-wellbeing-during-illness',
    title: 'Caring for Emotional Wellbeing Alongside Physical Recovery',
    category: 'Mental Wellbeing',
    date: 'Wellness & Support',
    readTime: '4 min read',
    image: '/images/hospital/counselling-lounge.webp',
    imageAlt: 'Quiet sunlit private counselling room for emotional and family support',
    excerpt:
      'Why acknowledging stress, worry, and caregiver fatigue is a vital part of compassionate, whole-person healthcare.',
    content: [
      'When a person faces a health challenge, the impact is rarely purely physical. Uncertainty about test results, changes to daily routines, and financial or family worries can weigh heavily on emotional peace.',
      'Whole-person healthcare recognises that listening with compassion and offering confidential psychological support helps patients feel seen, respected, and less alone. Speaking openly with a trained counsellor can provide practical tools for managing stress and navigating recovery.',
      'At Life of Wellness Hospital, our Counselling & Support service welcomes patients and family caregivers with warmth, confidentiality, and respect for every background.',
    ],
    keyTakeaways: [
      'Emotional strain during medical treatment is common and deserves compassionate attention.',
      'Confidential counselling offers practical coping tools for both patients and caregivers.',
      'Reaching out for support is a constructive step toward holistic recovery.',
    ],
    clinicalReviewNote: 'Educational content — [Hospital clinical team to review and confirm prior to publication].',
  },
];
