import { useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  FileText,
  MapPin,
  PhoneCall,
  SpeakerHigh,
  SpeakerSlash,
  Stethoscope,
  Warning,
} from '@phosphor-icons/react';
import { FaqAccordion, LightboxModal, PageHero, Reveal, SectionHeading } from '../../../components/UI';
import { HOSPITAL_INFO, SERVICES } from '../../../data/hospitalData';
import { FacilityPhoto, RoutePath, ServiceSlug } from '../../../types/hospital';

const SERVICE_GALLERIES: Record<ServiceSlug, { src: string; alt: string; title: string; caption: string }[]> = {
  opd: [
    {
      src: '/images/hospital/doctors/team-opd-care.webp',
      alt: 'Outpatient physician and nursing team consulting warmly',
      title: 'Outpatient Consultations',
      caption: 'General medical evaluations and attentive follow-up.',
    },
    {
      src: '/images/hospital/patient-care/opd-nurse-patient.webp',
      alt: 'Nurse assisting an outpatient with clinical preparation',
      title: 'OPD Nursing Care',
      caption: 'Calm, respectful patient preparation and vitals checks.',
    },
    {
      src: '/images/hospital/facilities/pharmacy-care.webp',
      alt: 'Hospital pharmacist assisting a patient at the counter',
      title: 'On-Site Pharmacy',
      caption: 'Convenient prescription dispensing and guidance.',
    },
  ],
  'kidney-dialysis': [
    {
      src: '/images/hospital/departments/dialysis-unit.webp',
      alt: 'Modern hemodialysis treatment stations at Life of Wellness Hospital',
      title: 'Hemodialysis Suite',
      caption: 'Modern dialysis stations built for hygiene and comfort.',
    },
    {
      src: '/images/hospital/patient-care/dialysis-treatment.webp',
      alt: 'Patient receiving monitored kidney dialysis treatment',
      title: 'Monitored Renal Care',
      caption: 'Continuous supervision by trained renal nurses.',
    },
    {
      src: '/images/hospital/departments/dialysis-consultation.webp',
      alt: 'Nephrologist explaining kidney care and dialysis schedule to a patient',
      title: 'Nephrology Consultation',
      caption: 'Personalised kidney care review and treatment planning.',
    },
  ],
  cardiology: [
    {
      src: '/images/hospital/departments/cardiac-cath-lab.webp',
      alt: 'Cardiology catheterisation and diagnostic imaging suite',
      title: 'Cardiac Imaging Suite',
      caption: 'Focused cardiovascular diagnostics and evaluation.',
    },
    {
      src: '/images/hospital/departments/surgical-theatre.webp',
      alt: 'Surgical team operating inside equipped hospital theatre',
      title: 'Surgical Theatre',
      caption: 'Dedicated theatre readiness for cardiac procedures.',
    },
    {
      src: '/images/hospital/departments/icu-critical-care.webp',
      alt: 'Doctors and nurses monitoring patients in intensive care unit',
      title: 'Post-Operative Care',
      caption: 'Round-the-clock monitoring during cardiac recovery.',
    },
  ],
  dental: [
    {
      src: '/images/hospital/departments/dental-care.webp',
      alt: 'Dentist examining a patient in the dental care suite',
      title: 'Dental Consultation',
      caption: 'Gentle preventive and general oral healthcare.',
    },
    {
      src: '/images/hospital/departments/dental-suite.webp',
      alt: 'Dentist preparing sterilised instruments beside a modern dental chair',
      title: 'Sterilised Dental Suite',
      caption: 'Modern dental treatment chair and strict instrument hygiene.',
    },
    {
      src: '/images/hospital/departments/dental-imaging.webp',
      alt: 'Dentist reviewing digital dental X-ray on monitor with patient',
      title: 'Digital Dental Imaging',
      caption: 'Clear oral diagnostics and treatment explanation.',
    },
  ],
  diagnostics: [
    {
      src: '/images/hospital/departments/diagnostics-lab.webp',
      alt: 'Clinical laboratory technologists analysing diagnostic samples',
      title: 'Clinical Laboratory',
      caption: 'Accurate haematology, biochemistry, and microscopy.',
    },
    {
      src: '/images/hospital/departments/diagnostics-imaging.webp',
      alt: 'Radiologist conducting a diagnostic ultrasound examination',
      title: 'Ultrasound & Imaging',
      caption: 'Structured diagnostic imaging for timely clinical clarity.',
    },
    {
      src: '/images/hospital/departments/diagnostics-blood-test.webp',
      alt: 'Clinical nurse preparing a blood test in a clean phlebotomy room',
      title: 'Phlebotomy & Sample Care',
      caption: 'Hygienic, attentive blood and specimen collection.',
    },
  ],
  emergency: [
    {
      src: '/images/hospital/departments/emergency-entrance.webp',
      alt: 'Life of Wellness Hospital 24/7 emergency entrance',
      title: '24/7 Emergency Access',
      caption: 'Accessible Seeduwa entrance open day and night.',
    },
    {
      src: '/images/hospital/departments/emergency-defibrillator.webp',
      alt: 'Nurse holding cardiac defibrillator paddles next to monitor',
      title: 'Resuscitation Readiness',
      caption: 'Immediate cardiac and urgent response equipment.',
    },
    {
      src: '/images/hospital/departments/icu-critical-care.webp',
      alt: 'Critical care doctors and nurses monitoring a patient',
      title: 'Critical Stabilisation',
      caption: 'Coordinated physician and nursing triage team.',
    },
  ],
  counselling: [
    {
      src: '/images/hospital/facilities/counselling-lounge.webp',
      alt: 'Private sunlit hospital counselling and family support suite',
      title: 'Private Counselling Suite',
      caption: 'Quiet, confidential room for emotional wellbeing.',
    },
    {
      src: '/images/hospital/patient-care/counselling-family.webp',
      alt: 'Counsellor speaking supportively with a patient and family member',
      title: 'Family & Caregiver Guidance',
      caption: 'Supportive sessions for patients and loved ones.',
    },
    {
      src: '/images/hospital/patient-care/counselling-support.webp',
      alt: 'Compassionate hands offering emotional and caregiver support',
      title: 'Empathetic Emotional Care',
      caption: 'Respectful, non-judgemental support through recovery.',
    },
  ],
};

export default function ServiceDetailPage({
  slug,
  onNavigate,
}: {
  slug: ServiceSlug;
  onNavigate: (route: RoutePath) => void;
}) {
  const service = SERVICES.find((s) => s.slug === slug) || SERVICES[0];
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const servicePhotos: FacilityPhoto[] = (SERVICE_GALLERIES[service.slug] || []).map((item, idx) => ({
    id: `${service.slug}-photo-${idx}`,
    title: item.title,
    category: service.slug === 'counselling' ? 'Support Spaces' : 'Clinical Suites',
    caption: item.caption,
    image: item.src,
    alt: item.alt,
    verificationNote: 'Life of Wellness Hospital clinical service photography.',
  }));

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isVideoMuted;
    video.muted = nextMuted;
    setIsVideoMuted(nextMuted);
    if (video.paused) {
      video.play().catch(() => { });
    }
  };

  return (
    <div>
      <PageHero
        eyebrow={service.isEmergency ? 'Emergency & Urgent Guidance' : service.category}
        title={service.title}
        subtitle={service.tagline}
        breadcrumbs={[
          { label: 'Home', route: '/' },
          { label: 'Services', route: '/services' },
          { label: service.shortTitle },
        ]}
        onNavigate={onNavigate}
        image={service.heroImage}
        imageAlt={service.heroAlt}
        isEmergency={service.isEmergency}
      />

      {/* Dedicated Emergency Safety Banner ONLY on Emergency Care / EDU */}
      {service.isEmergency && (
        <section className="border-b border-[#EC1C25]/25 bg-[#EC1C25]/5 py-6">
          <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-10 xl:px-14">
            <div className="flex items-start gap-3.5">
              <Warning weight="duotone" className="mt-0.5 h-6 w-6 shrink-0 text-[#EC1C25]" />
              <div>
                <h2 className="font-[Manrope] text-base font-bold text-[#EC1C25]">
                  24/7 Emergency Care Hotline &amp; Urgent Guidance
                </h2>
                <p className="mt-1 text-sm text-[#17324D]">
                  Life of Wellness Hospital Emergency Care operates <strong>24 hours a day, 7 days a week</strong> via{' '}
                  <strong>{HOSPITAL_INFO.phoneDisplay}</strong> with dedicated case management. In an immediate
                  life-threatening emergency anywhere in Sri Lanka, you may also dial <strong>1990</strong> (Suwa Seriya
                  National Ambulance Service).
                </p>
              </div>
            </div>
            <a
              href={HOSPITAL_INFO.phoneHref}
              className="btn-emergency w-full shrink-0 sm:w-auto"
            >
              <PhoneCall weight="fill" className="h-4 w-4" />
              <span>Main Desk: {HOSPITAL_INFO.phoneDisplay}</span>
            </a>
          </div>
        </section>
      )}

      {/* Main Content + Access Sidebar */}
      <section className="bg-[#FFFFF0] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12">
            {/* Left 8 Columns: Overview, Features, Journey, FAQs */}
            <div className="space-y-10 sm:space-y-14 lg:col-span-8">
              {/* Service Introduction */}
              <div>
                <SectionHeading eyebrow="Service Overview" title={`About ${service.title}`} />
                <div className="mt-6 space-y-4 text-base leading-relaxed text-[#64748B]">
                  {service.overview.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Dedicated Bypass Heart Surgery Video on Cardiology page */}
              {service.slug === 'cardiology' && (
                <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-[#17324D] shadow-sm">
                  <div className="relative aspect-video w-full bg-black">
                    <video
                      ref={videoRef}
                      src="/videos/bypass-surgery.mp4"
                      poster="/images/hospital/departments/cardiac-cath-lab.webp"
                      autoPlay
                      muted={isVideoMuted}
                      loop
                      playsInline
                      preload="auto"
                      aria-label="Bypass Heart Surgery Programme video"
                      className="h-full w-full object-cover"
                    >
                      Your browser does not support embedded video playback.
                    </video>
                    <button
                      type="button"
                      onClick={toggleSound}
                      aria-label={isVideoMuted ? 'Turn sound on' : 'Turn sound off'}
                      className="absolute bottom-3.5 right-3.5 inline-flex h-10 items-center gap-2 rounded-full border border-white/25 bg-[#0F2337]/75 px-3.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-[#1B80F3] active:scale-95 cursor-pointer"
                    >
                      {isVideoMuted ? (
                        <>
                          <SpeakerSlash weight="fill" className="h-4 w-4" />
                          <span>Sound Off</span>
                        </>
                      ) : (
                        <>
                          <SpeakerHigh weight="fill" className="h-4 w-4" />
                          <span>Sound On</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="p-4 sm:p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
                      Featured Video · Cardiac Care Mission
                    </p>
                    <p className="mt-1 text-sm text-slate-200">
                      Bypass Heart Surgery awareness &amp; Life of Wellness Hospital cardiac care overview.
                    </p>
                  </div>
                </div>
              )}

              {/* Service Photo Showcase */}
              {servicePhotos.length > 0 && (
                <div>
                  <h3 className="font-[Manrope] text-xl font-bold text-[#17324D] sm:text-2xl">
                    Inside Our {service.shortTitle} Unit
                  </h3>
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {servicePhotos.map((photo, idx) => (
                      <Reveal
                        key={photo.id}
                        direction={idx === 0 ? 'left' : idx === 2 ? 'right' : 'up'}
                        delayMs={idx * 120}
                        durationMs={1500}
                        mobileSameSide
                        className="flex"
                      >
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          className="group w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:border-[#1B80F3]/40 hover:shadow-md cursor-pointer"
                        >
                          <div className="aspect-[4/3] overflow-hidden bg-[#F4F7FA]">
                            <img
                              src={photo.image}
                              alt={photo.alt}
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                          </div>
                          <div className="p-4">
                            <h4 className="font-[Manrope] text-sm font-bold text-[#17324D] group-hover:text-[#1B80F3]">
                              {photo.title}
                            </h4>
                            <p className="mt-1 text-xs leading-relaxed text-[#64748B]">{photo.caption}</p>
                          </div>
                        </button>
                      </Reveal>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Care Components */}
              <div>
                <h3 className="font-[Plus_Jakarta_Sans] text-2xl font-bold text-[#17324D]">
                  What This Service Covers
                </h3>
                <div className="mt-6 flex flex-wrap justify-center gap-5">
                  {service.features.map((feat, idx) => {
                    const accents = service.isEmergency
                      ? [
                          {
                            card: 'border-[#EC1C25]/25 border-t-[#EC1C25] bg-[#EC1C25]/[0.05]',
                            badge: 'bg-[#EC1C25]/15 text-[#EC1C25]',
                            title: 'text-[#EC1C25]',
                          },
                          {
                            card: 'border-[#17324D]/20 border-t-[#17324D] bg-[#17324D]/[0.04]',
                            badge: 'bg-[#17324D]/12 text-[#17324D]',
                            title: 'text-[#17324D]',
                          },
                        ]
                      : [
                          {
                            card: 'border-[#1B80F3]/20 border-t-[#1B80F3] bg-[#1B80F3]/[0.05]',
                            badge: 'bg-[#1B80F3]/15 text-[#1B80F3]',
                            title: 'text-[#1B80F3]',
                          },
                          {
                            card: 'border-[#17324D]/20 border-t-[#17324D] bg-[#17324D]/[0.04]',
                            badge: 'bg-[#17324D]/12 text-[#17324D]',
                            title: 'text-[#17324D]',
                          },
                          {
                            card: 'border-[#FFCA02]/45 border-t-[#FFCA02] bg-[#FFCA02]/[0.10]',
                            badge: 'bg-[#FFCA02]/25 text-[#9A6E00]',
                            title: 'text-[#8C6400]',
                          },
                        ];
                    const theme = accents[idx % accents.length];
                    return (
                      <Reveal
                        key={feat.title}
                        direction={idx % 2 === 0 ? 'left' : 'right'}
                        delayMs={(idx % 2) * 120}
                        durationMs={1500}
                        mobileSameSide
                        className="flex w-full sm:w-[calc(50%-0.625rem)]"
                      >
                        <div
                          className={`w-full rounded-2xl border border-t-[3.5px] p-6 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${theme.card}`}
                        >
                          <div className="flex items-start gap-3.5">
                            <span
                              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${theme.badge}`}
                            >
                              <Check weight="bold" className="h-4 w-4" />
                            </span>
                            <div>
                              <h4 className={`font-[Plus_Jakarta_Sans] text-lg font-bold leading-snug ${theme.title}`}>
                                {feat.title}
                              </h4>
                              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{feat.description}</p>
                              {feat.statusNote && (
                                <span className="mt-3 inline-block rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#17324D] shadow-2xs ring-1 ring-slate-200/80">
                                  {feat.statusNote}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </Reveal>
                    );
                  })}
                </div>
              </div>

              {/* Patient Care Journey (if applicable) */}
              {service.careJourney && (
                <div>
                  <h3 className="font-[Plus_Jakarta_Sans] text-2xl font-bold text-[#17324D]">
                    Patient Care Process
                  </h3>
                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {service.careJourney.map((step, idx) => {
                      const stepThemes = [
                        {
                          borderLeft: 'border-l-[#1B80F3]',
                          pill: 'bg-[#1B80F3]/10 text-[#1B80F3]',
                          num: 'text-[#1B80F3]/15',
                        },
                        {
                          borderLeft: 'border-l-[#17324D]',
                          pill: 'bg-[#17324D]/10 text-[#17324D]',
                          num: 'text-[#17324D]/12',
                        },
                        {
                          borderLeft: 'border-l-[#FFCA02]',
                          pill: 'bg-[#FFCA02]/25 text-[#8C6400]',
                          num: 'text-[#FFCA02]/35',
                        },
                      ];
                      const st = stepThemes[idx % stepThemes.length];
                      return (
                        <Reveal
                          key={step.step}
                          direction={idx % 2 === 0 ? 'left' : 'right'}
                          delayMs={(idx % 2) * 120}
                          durationMs={1500}
                          className="flex"
                        >
                          <div
                            className={`relative w-full overflow-hidden rounded-2xl border border-slate-200/90 border-l-4 ${st.borderLeft} bg-white p-6 shadow-[0_12px_28px_-14px_rgba(23,50,77,0.14)] transition duration-200 hover:-translate-y-0.5 hover:shadow-md`}
                          >
                            <span
                              aria-hidden="true"
                              className={`pointer-events-none absolute right-4 top-2 font-[Plus_Jakarta_Sans] text-5xl font-extrabold leading-none ${st.num}`}
                            >
                              {step.step}
                            </span>
                            <span
                              className={`inline-flex items-center rounded-full px-3 py-1 font-[Plus_Jakarta_Sans] text-[11px] font-bold uppercase tracking-wider ${st.pill}`}
                            >
                              Step {step.step}
                            </span>
                            <h4 className="relative mt-3.5 font-[Plus_Jakarta_Sans] text-base font-bold text-[#17324D]">
                              {step.title}
                            </h4>
                            <p className="relative mt-2 text-sm leading-relaxed text-[#64748B]">{step.description}</p>
                          </div>
                        </Reveal>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Medical Team Note */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8">
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-[#F4F7FA] text-[#1B80F3]">
                      <Stethoscope weight="duotone" className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-[Manrope] text-lg font-bold text-[#17324D]">Clinical &amp; Nursing Team</h3>
                      <p className="mt-1 text-sm text-[#64748B]">{service.teamNote}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('/doctors')}
                    className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1B80F3] hover:text-[#1468C9] cursor-pointer"
                  >
                    <span>View Doctors</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* FAQs */}
              <div>
                <h3 className="mb-6 font-[Manrope] text-2xl font-bold text-[#17324D]">
                  Frequently Asked Questions
                </h3>
                <FaqAccordion items={service.faqs} />
              </div>
            </div>

            {/* Right 4 Columns: Access Info Sticky Card */}
            <aside className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-28">
                <div
                  className={`rounded-2xl border p-6 shadow-sm ${service.isEmergency
                      ? 'border-[#EC1C25]/35 bg-white'
                      : 'border-slate-200/80 bg-white'
                    }`}
                >
                  <h3 className="font-[Manrope] text-lg font-bold text-[#17324D]">How to Access This Service</h3>

                  <div className="mt-5 space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <Clock
                        weight="duotone"
                        className={`mt-0.5 h-4 w-4 shrink-0 ${service.isEmergency ? 'text-[#EC1C25]' : 'text-[#1B80F3]'
                          }`}
                      />
                      <div>
                        <p className="font-semibold text-[#17324D]">Operating Hours</p>
                        <p className="mt-0.5 text-[#64748B]">{service.accessInfo.hours}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin weight="duotone" className="mt-0.5 h-4 w-4 shrink-0 text-[#1B80F3]" />
                      <div>
                        <p className="font-semibold text-[#17324D]">Location</p>
                        <p className="mt-0.5 text-[#64748B]">{service.accessInfo.location}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <FileText weight="duotone" className="mt-0.5 h-4 w-4 shrink-0 text-[#1B80F3]" />
                      <div>
                        <p className="font-semibold text-[#17324D]">Access &amp; Referral</p>
                        <p className="mt-0.5 text-[#64748B]">{service.accessInfo.referralNote}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <PhoneCall weight="duotone" className="mt-0.5 h-4 w-4 shrink-0 text-[#1B80F3]" />
                      <div>
                        <p className="font-semibold text-[#17324D]">Telephone</p>
                        <p className="mt-0.5 text-[#64748B]">{service.accessInfo.contactPhone}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-3">
                    <a
                      href={HOSPITAL_INFO.phoneHref}
                      className={`w-full ${service.isEmergency ? 'btn-emergency' : 'btn-primary'}`}
                    >
                      <PhoneCall weight="fill" className="h-4 w-4" />
                      <span>Call {HOSPITAL_INFO.phoneDisplay}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onNavigate('/contact')}
                      className="btn-secondary w-full"
                    >
                      <span>Send General Enquiry</span>
                    </button>
                  </div>
                </div>

                {/* Quick Service Switcher */}
                <div className="rounded-2xl border border-slate-200/80 bg-[#F4F7FA] p-6">
                  <h4 className="font-[Manrope] text-sm font-bold uppercase tracking-wider text-[#17324D]">
                    Other Clinical Services
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {otherServices.map((other) => (
                      <li key={other.slug}>
                        <button
                          type="button"
                          onClick={() => onNavigate(other.route)}
                          className="flex w-full items-center justify-between rounded-xl bg-white px-4 py-3 text-left text-sm font-medium text-[#17324D] transition hover:text-[#1B80F3] cursor-pointer"
                        >
                          <span>{other.shortTitle}</span>
                          <ArrowRight className="h-4 w-4 text-[#1B80F3]" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <LightboxModal
        photos={servicePhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
