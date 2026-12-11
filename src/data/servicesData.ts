import { DepartmentItem, ServiceItem } from '../types/hospital';
import { HOSPITAL_CONTACT } from '../utils/constants';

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
    heroImage: '/images/hospital/doctors/team-opd-care.webp',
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
      contactPhone: HOSPITAL_CONTACT.phoneDisplay,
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
    heroImage: '/images/hospital/departments/dialysis-unit.webp',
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
      contactPhone: HOSPITAL_CONTACT.phoneDisplay,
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
    heroImage: '/images/hospital/departments/cardiac-cath-lab.webp',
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
      contactPhone: HOSPITAL_CONTACT.phoneDisplay,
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
    heroImage: '/images/hospital/departments/dental-care.webp',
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
      contactPhone: HOSPITAL_CONTACT.phoneDisplay,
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
    heroImage: '/images/hospital/departments/diagnostics-lab.webp',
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
      contactPhone: HOSPITAL_CONTACT.phoneDisplay,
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
    heroImage: '/images/hospital/departments/emergency-entrance.webp',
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
    heroImage: '/images/hospital/facilities/counselling-lounge.webp',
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
      contactPhone: HOSPITAL_CONTACT.phoneDisplay,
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
    image: '/images/hospital/doctors/team-opd-care.webp',
  },
  {
    id: 'dept-renal',
    name: 'Nephrology & Kidney Dialysis',
    category: 'Clinical',
    summary: 'Dedicated renal care, hemodialysis, and peritoneal dialysis support in a calm, spotless treatment suite.',
    serviceRoute: '/services/kidney-dialysis',
    leadStatus: 'Consultant Nephrologists, Dialysis Nurses & Dietitians',
    image: '/images/hospital/departments/dialysis-unit.webp',
  },
  {
    id: 'dept-cardiology',
    name: 'Cardiology & Cardiac Surgery',
    category: 'Clinical',
    summary: 'Cardiovascular assessment, free CABG bypass surgical pathways, pre-operative preparation, and recovery care.',
    serviceRoute: '/services/cardiology',
    leadStatus: 'Consultant Cardiologists & Cardiothoracic Surgical Team',
    image: '/images/hospital/departments/cardiac-cath-lab.webp',
  },
  {
    id: 'dept-dental',
    name: 'Dental & Oral Health',
    category: 'Clinical',
    summary: 'Gentle dental consultations, preventive oral care, and standard & advanced dental procedures.',
    serviceRoute: '/services/dental',
    leadStatus: 'Dental Surgeons & Clinical Assistants',
    image: '/images/hospital/departments/dental-care.webp',
  },
  {
    id: 'dept-diagnostics',
    name: 'Clinical Diagnostics',
    category: 'Diagnostic',
    summary: 'Laboratory investigations and clinical diagnostic support assisting accurate, timely medical care.',
    serviceRoute: '/services/diagnostics',
    leadStatus: 'Clinical Laboratory & Diagnostic Technologists',
    image: '/images/hospital/departments/diagnostics-lab.webp',
  },
  {
    id: 'dept-edu',
    name: 'Emergency Care / EDU',
    category: 'Clinical',
    summary: '24/7 urgent clinical assessment, emergency hotline (0112 260 369), and dedicated case management.',
    serviceRoute: '/services/emergency',
    leadStatus: '24/7 Emergency Medical Officers & Triage Nursing Team',
    image: '/images/hospital/departments/emergency-entrance.webp',
  },
  {
    id: 'dept-counselling',
    name: 'Counselling & Patient Support',
    category: 'Support',
    summary: 'Confidential psychological wellbeing, stress management, and compassionate family support.',
    serviceRoute: '/services/counselling',
    leadStatus: 'Counselling & Patient Support Specialists',
    image: '/images/hospital/patient-care/counselling-support.webp',
  },
];
