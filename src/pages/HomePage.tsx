import { useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  Clock,
  Heartbeat,
  PhoneCall,
  SpeakerHigh,
  SpeakerSlash,
  Stethoscope,
} from '@phosphor-icons/react';
import { HospitalMapSection, LightboxModal, Reveal, SectionHeading } from '../components/UI';
import {
  FACILITIES,
  GOVERNING_BOARD,
  HEALTH_ARTICLES,
  HOSPITAL_INFO,
  SERVICES,
} from '../data/hospitalData';
import { RoutePath } from '../types/hospital';

interface HomePageProps {
  onNavigate: (route: RoutePath) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const bypassVideoRef = useRef<HTMLVideoElement | null>(null);
  const galleryPreview = FACILITIES.slice(0, 5);

  const toggleVideoSound = () => {
    const video = bypassVideoRef.current;
    if (!video) return;
    const nextMuted = !isVideoMuted;
    video.muted = nextMuted;
    setIsVideoMuted(nextMuted);
    if (video.paused) {
      video.play().catch(() => {});
    }
  };

  return (
    <div className="bg-[#FFFFF0] text-[#17324D]">
      {/* SECTION 01A — MOBILE & TABLET FULL-SCREEN BRIGHT SPLIT HERO */}
      <section className="flex min-h-[calc(100svh-64px)] flex-col bg-[#FFFFF0] lg:hidden">
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#17324D] sm:aspect-[16/9]">
          <img
            src="/images/hero-care.webp"
            alt="Compassionate physician consulting warmly with a patient at Life of Wellness Hospital"
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div className="mx-auto flex max-w-xl flex-1 flex-col justify-center px-5 pb-10 pt-7 text-center sm:px-6 sm:pt-9">
          <div className="animate-hero-1 inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#17324D] shadow-xs">
            <span className="h-2 w-2 rounded-full bg-[#FFCA02]" />
            <span>Your Health, Our Mission</span>
          </div>

          <h1 className="animate-hero-2 mt-5 font-[Plus_Jakarta_Sans] text-[2rem] font-extrabold leading-[1.14] tracking-tight text-[#17324D] sm:text-4xl">
            Compassionate Care.
            <span className="block text-[#1B80F3]">Hope for Every Life.</span>
          </h1>

          <p className="animate-hero-3 mt-4 text-[15px] leading-relaxed text-[#64748B] sm:text-base">
            Operating under the CGC Foundation in Seeduwa, we provide accessible, dignified healthcare—including free
            Outpatient care, Kidney Dialysis, and Bypass Heart Surgeries—for people in need regardless of background.
          </p>

          <div className="animate-hero-4 mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="btn-primary min-h-[50px] w-full sm:w-auto"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>Contact the Hospital</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="btn-secondary min-h-[48px] w-full sm:w-auto"
            >
              <span>Explore Clinical Services</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 01B — DESKTOP FULL-SCREEN EDITORIAL HERO */}
      <section className="relative hidden bg-[#17324D] lg:block">
        <div className="relative flex min-h-[calc(100svh-76px)] items-center overflow-hidden">
          <img
            src="/images/hero-care.webp"
            alt="Compassionate physician consulting warmly with a patient at Life of Wellness Hospital"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F2337]/92 via-[#17324D]/70 to-[#17324D]/25" />

          <div className="relative mx-auto flex w-full max-w-[1600px] items-center px-10 pb-28 pt-20 xl:px-14">
            <div className="max-w-2xl">
              <div className="animate-hero-1">
                <div className="mb-4 h-1 w-12 bg-[#FFCA02]" />
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-sky-300">
                  Life of Wellness Hospital · Seeduwa, Sri Lanka
                </p>
              </div>

              <h1 className="animate-hero-2 mt-3 font-[Plus_Jakarta_Sans] text-[3.5rem] font-extrabold leading-[1.08] tracking-tight text-white">
                Compassionate Care.
                <span className="block font-semibold text-sky-200">Hope for Every Life.</span>
              </h1>

              <p className="animate-hero-3 mt-5 max-w-xl text-lg leading-relaxed text-slate-200">
                Operating under the CGC Foundation, we provide accessible, dignified healthcare—including free
                Outpatient care, Kidney Dialysis, and Bypass Heart Surgeries—for people in need regardless of
                background.
              </p>

              <div className="animate-hero-4 mt-8 flex items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="btn-primary min-h-[50px] px-7"
                >
                  <span>Contact the Hospital</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="btn-glass min-h-[50px] px-7"
                >
                  <span>Explore Clinical Services</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK-ACTION SERVICE DOCK (Overlaps hero on desktop, flows cleanly on mobile) */}
      <section className="relative z-10 pb-6 sm:pb-10 lg:-mt-14">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_14px_36px_-12px_rgba(23,50,77,0.12)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            <a
              href={HOSPITAL_INFO.phoneHref}
              className="group flex items-start gap-4 p-5 transition hover:bg-red-50/40 sm:border-b sm:border-r sm:border-slate-200 lg:border-b-0 lg:border-r-0 lg:p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#EC1C25]/20 bg-[#EC1C25]/[0.06] text-[#EC1C25] transition-transform duration-200 group-hover:scale-105">
                <PhoneCall weight="duotone" className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#EC1C25]">24/7 Emergency</p>
                <p className="mt-1 font-[Plus_Jakarta_Sans] text-lg font-bold text-[#17324D] group-hover:text-[#EC1C25]">
                  {HOSPITAL_INFO.phoneDisplay}
                </p>
                <p className="mt-0.5 text-xs text-[#64748B]">Immediate 24-hour urgent response</p>
              </div>
            </a>

            <button
              type="button"
              onClick={() => onNavigate('/services/opd')}
              className="group flex items-start gap-4 p-5 text-left transition hover:bg-[#F4F7FA] sm:border-b sm:border-slate-200 lg:border-b-0 lg:p-6 cursor-pointer"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-[#F4F7FA] text-[#1B80F3] transition-transform duration-200 group-hover:scale-105 group-hover:border-[#1B80F3]/30">
                <Stethoscope weight="duotone" className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1B80F3]">Outpatient (OPD)</p>
                <p className="mt-1 font-[Plus_Jakarta_Sans] text-base font-bold text-[#17324D] group-hover:text-[#1B80F3]">
                  General Consultations
                </p>
                <p className="mt-0.5 text-xs text-[#64748B]">Preventive care &amp; screenings</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/services/kidney-dialysis')}
              className="group flex items-start gap-4 p-5 text-left transition hover:bg-[#F4F7FA] sm:border-r sm:border-slate-200 lg:border-r-0 lg:p-6 cursor-pointer"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-[#F4F7FA] text-[#1B80F3] transition-transform duration-200 group-hover:scale-105 group-hover:border-[#1B80F3]/30">
                <Heartbeat weight="duotone" className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1B80F3]">Renal Care</p>
                <p className="mt-1 font-[Plus_Jakarta_Sans] text-base font-bold text-[#17324D] group-hover:text-[#1B80F3]">
                  Kidney Dialysis Unit
                </p>
                <p className="mt-0.5 text-xs text-[#64748B]">Free dialysis for patients in need</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="group flex items-start gap-4 p-5 text-left transition hover:bg-[#F4F7FA] lg:p-6 cursor-pointer"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-[#F4F7FA] text-[#1B80F3] transition-transform duration-200 group-hover:scale-105 group-hover:border-[#1B80F3]/30">
                <Clock weight="duotone" className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1B80F3]">Visiting Hours</p>
                <p className="mt-1 font-[Plus_Jakarta_Sans] text-sm font-bold text-[#17324D] group-hover:text-[#1B80F3]">
                  9:00–11:00 AM · 4:00–6:00 PM
                </p>
                <p className="mt-0.5 text-xs text-[#64748B]">No. 385, Colombo Rd, Seeduwa</p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 02 — ABOUT & FOUNDING HERITAGE */}
      <section className="bg-[#FFFFF0] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-3 sm:gap-4">
                <div className="col-span-12 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <img
                    src="/images/hospital/campus-exterior.webp"
                    alt="Life of Wellness Hospital building in Seeduwa, Sri Lanka"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="col-span-7 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <img
                    src="/images/hospital/campus-entrance-pharmacy.webp"
                    alt="Main hospital entrance and on-site pharmacy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="col-span-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <img
                    src="/images/hospital/ward-beds.webp"
                    alt="Clean inpatient care ward at Life of Wellness Hospital"
                    className="aspect-[16/10] h-full w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={80} className="lg:col-span-6">
              <SectionHeading
                eyebrow="About Life of Wellness Hospital"
                title="Healthcare Built on Compassion, Accessible to Everyone"
              />
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
                <p>
                  Located along Colombo Road in Mukalangamuwa, Seeduwa, Life of Wellness Hospital operates under the
                  trusted guidance of the <strong className="text-[#17324D]">CGC Foundation</strong> and{' '}
                  <strong className="text-[#17324D]">Christ&apos;s Gospel Church Sri Lanka</strong>, guided by a clear
                  motto: <strong className="text-[#17324D]">Your Health, Our Mission</strong>.
                </p>
                <p>
                  Founded through the humanitarian calling of{' '}
                  <strong className="text-[#17324D]">Rev. Prophet W.A.D. Kingsley</strong>, the hospital serves people
                  from every religion, ethnicity, caste, and background—providing free Outpatient (OPD) consultations,
                  life-saving Kidney Dialysis, and Bypass Heart Surgeries for vulnerable individuals in need.
                </p>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-4 border-y border-slate-200 py-5 sm:grid-cols-4">
                {[
                  { value: '24/7', label: 'Emergency & Care' },
                  { value: '7', label: 'Clinical Units' },
                  { value: 'Free', label: 'Care for Those in Need' },
                  { value: 'Seeduwa', label: 'Colombo Rd (A3)' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-[Plus_Jakarta_Sans] text-xl font-extrabold text-[#1B80F3] sm:text-2xl">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#64748B]">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="btn-navy w-full sm:w-auto"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="btn-secondary w-full sm:w-auto"
                >
                  <span>View All Services</span>
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 03 — CLINICAL SERVICES / CENTRES OF CARE */}
      <section className="border-y border-slate-200/80 bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Clinical Services"
              title="Comprehensive Medical Care Under One Roof"
              subtitle="Dedicated departments combining clinical safety, attentive nursing, and compassionate patient support."
            />
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="btn-secondary w-full sm:w-auto sm:self-start md:self-auto"
            >
              <span>All Clinical Services</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-6">
            {SERVICES.map((service, idx) => (
              <Reveal
                key={service.slug}
                delayMs={idx * 45}
                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
              >
                <article className="card-interactive group flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={service.heroImage}
                      alt={service.heroAlt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                    {service.isEmergency && (
                      <span className="absolute right-3 top-3 rounded bg-[#EC1C25] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                        24/7 Urgent Care
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col items-center p-5 text-center sm:p-6">
                    <h3 className="font-[Plus_Jakarta_Sans] text-lg font-bold text-[#17324D] transition group-hover:text-[#1B80F3] sm:text-xl">
                      {service.title}
                    </h3>
                    <div className="mt-4 w-full border-t border-slate-100 pt-3.5">
                      <button
                        type="button"
                        onClick={() => onNavigate(service.route)}
                        className="inline-flex min-h-[36px] items-center justify-center gap-1.5 text-sm font-semibold text-[#1B80F3] transition group-hover:gap-2.5 cursor-pointer"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 — HOSPITAL PHASES & BYPASS HEART SURGERY VIDEO */}
      <section className="bg-[#17324D] py-14 text-white sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Our Phased Mission"
                title="Life-Saving Care for Those in Need"
                light
              />

              <div className="mt-7 space-y-3">
                {[
                  {
                    stage: '1st Stage',
                    title: 'Website Launch — 23rd December',
                    summary: 'Digital access and community healthcare outreach.',
                  },
                  {
                    stage: '2nd Stage',
                    title: 'Free Kidney Dialysis Services',
                    summary: 'Life-saving renal care for underprivileged patients.',
                  },
                  {
                    stage: '3rd Stage',
                    title: 'Free Bypass Heart Surgeries',
                    summary: 'Essential cardiac surgery free of financial barriers.',
                  },
                ].map((phase) => (
                  <div
                    key={phase.stage}
                    className="flex items-start gap-4 rounded-xl border border-white/12 bg-white/[0.05] px-5 py-4"
                  >
                    <span className="mt-0.5 shrink-0 rounded-full bg-[#FFCA02]/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#FFCA02]">
                      {phase.stage}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-[Plus_Jakarta_Sans] text-base font-bold text-white">{phase.title}</h3>
                      <p className="mt-0.5 text-xs text-slate-300">{phase.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#0F2337] shadow-2xl">
                <div className="relative aspect-video w-full bg-black">
                  <video
                    ref={bypassVideoRef}
                    src="/videos/bypass-surgery.mp4"
                    poster="/images/hospital/cardiac-cath-lab.webp"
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
                    onClick={toggleVideoSound}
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
                <div className="flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
                  <div className="flex items-start gap-3">
                    <Heartbeat weight="duotone" className="mt-0.5 h-6 w-6 shrink-0 text-sky-400" />
                    <div>
                      <p className="font-[Plus_Jakarta_Sans] text-base font-bold text-white">
                        Bypass Heart Surgery Programme
                      </p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        Free life-saving cardiac surgery pathways for patients in dire need.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('/services/cardiology')}
                    className="btn-primary min-h-[42px] w-full shrink-0 px-5 py-2 text-xs sm:w-auto"
                  >
                    <span>Cardiology Details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — INSIDE OUR HOSPITAL (FACILITIES GALLERY) */}
      <section className="bg-[#FFFFF0] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Hospital Environment"
              title="Inside Life of Wellness Hospital"
              subtitle="Explore our Seeduwa campus, inpatient wards, dialysis stations, surgical suites, and diagnostic laboratory."
            />
            <button
              type="button"
              onClick={() => onNavigate('/facilities')}
              className="btn-secondary w-full sm:w-auto sm:self-start md:self-auto"
            >
              <span>View All 12 Facilities</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              className="group relative overflow-hidden rounded-xl border border-slate-200 text-left lg:col-span-7 cursor-pointer"
            >
              <img
                src={galleryPreview[0].image}
                alt={galleryPreview[0].alt}
                className="aspect-[16/11] h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2337]/85 via-[#0F2337]/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                  {galleryPreview[0].category}
                </p>
                <h3 className="mt-1 font-[Plus_Jakarta_Sans] text-lg font-bold text-white sm:text-2xl">
                  {galleryPreview[0].title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-slate-200 sm:text-sm">{galleryPreview[0].caption}</p>
              </div>
            </button>

            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:col-span-5">
              {galleryPreview.slice(1).map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx + 1)}
                  className="group relative overflow-hidden rounded-xl border border-slate-200 text-left cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="aspect-[4/3] h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2337]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
                    <h3 className="line-clamp-1 font-[Plus_Jakarta_Sans] text-xs font-bold text-white sm:text-sm">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-300">{item.category}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — GOVERNING BOARD & LEADERSHIP */}
      <section className="border-y border-slate-200/80 bg-[#F4F7FA] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="CGC Foundation Governance"
              title="Governing Board & Leadership"
              subtitle="Steered by dedicated leaders committed to ethical, non-discriminatory healthcare for underserved communities across Sri Lanka."
            />
            <button
              type="button"
              onClick={() => onNavigate('/doctors')}
              className="btn-navy w-full sm:w-auto sm:self-start md:self-auto"
            >
              <span>Doctors &amp; Medical Team</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {GOVERNING_BOARD.map((member, idx) => (
              <Reveal key={member.name} delayMs={idx * 55}>
                <div className="card-interactive group flex h-full flex-col overflow-hidden">
                  <div className="aspect-[4/4] overflow-hidden bg-slate-100">
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1B80F3]">{member.role}</p>
                    <h3 className="mt-1 font-[Plus_Jakarta_Sans] text-base font-bold text-[#17324D]">{member.name}</h3>
                    <p className="mt-1 text-xs text-[#64748B]">{member.org}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07 — NEWS & HEALTH INSIGHTS */}
      <section className="bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Health Education"
              title="News & Health Insights"
              subtitle="Practical wellness guidance for patients, families, and caregivers."
            />
            <button
              type="button"
              onClick={() => onNavigate('/news')}
              className="btn-secondary w-full sm:w-auto sm:self-start md:self-auto"
            >
              <span>All Health Insights</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HEALTH_ARTICLES.slice(0, 3).map((article, idx) => (
              <Reveal key={article.slug} delayMs={idx * 65}>
                <article className="card-interactive group flex h-full flex-col overflow-hidden">
                  <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
                      <span className="font-semibold text-[#1B80F3]">{article.category}</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="mt-2.5 font-[Plus_Jakarta_Sans] text-base font-bold leading-snug text-[#17324D] transition group-hover:text-[#1B80F3] sm:text-lg">
                      {article.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#64748B]">{article.excerpt}</p>
                    <div className="mt-4 border-t border-slate-100 pt-3.5">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/news/${article.slug}`)}
                        className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-[#1B80F3] transition group-hover:gap-2.5 cursor-pointer"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08 — INTERACTIVE GOOGLE MAP LOCATION */}
      <HospitalMapSection />

      <LightboxModal
        photos={galleryPreview}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
