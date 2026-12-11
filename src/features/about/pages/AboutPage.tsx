import { useState } from 'react';
import {
  ArrowRight,
  ArrowsOutSimple,
  Check,
  CheckCircle,
  Drop,
  Globe,
  Heart,
  Heartbeat,
  Hospital,
  PhoneCall,
  ShieldCheck,
} from '@phosphor-icons/react';
import { LightboxModal, PageHero, Reveal, SectionHeading } from '../../../components/UI';
import { CORE_VALUES, FACILITIES, GOVERNING_BOARD, HOSPITAL_INFO, HOSPITAL_PHASES } from '../../../data/hospitalData';
import { RoutePath } from '../../../types/hospital';

export default function AboutPage({ onNavigate }: { onNavigate: (route: RoutePath) => void }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const facilityPreview = FACILITIES.slice(0, 3);

  return (
    <div>
      {/* 1. Hero: Our Story */}
      <PageHero
        eyebrow="About Life of Wellness Hospital"
        title="Our Story of Compassion & Accessible Healthcare"
        subtitle="Founded in Seeduwa, Sri Lanka to extend quality medical care, dignity, and hope to every person in need—without discrimination."
        breadcrumbs={[{ label: 'Home', route: '/' }, { label: 'About Us' }]}
        onNavigate={onNavigate}
        image="/images/hospital/campus/campus-exterior.webp"
        imageAlt="Life of Wellness Hospital building in Seeduwa"
      />

      {/* 2. Hospital Introduction */}
      <section className="bg-[#FFFFF0] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <SectionHeading
                eyebrow="Who We Are"
                title="A Sanctuary of Healing in Seeduwa, Sri Lanka"
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#64748B]">
                <p>
                  Life of Wellness Hospital is a community-focused healthcare institution located at No. 385, Colombo
                  Road, Mukalangamuwa, Seeduwa. We exist to ensure that compassionate, well-organised medical care is
                  within reach for individuals and families who need it most.
                </p>
                <p>
                  From everyday Outpatient Department consultations and diagnostic support to specialised kidney
                  dialysis, cardiovascular care pathways, dental services, and emotional counselling, every department
                  is centred on clinical care delivered with human warmth.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-lg">
                <img
                  src="/images/hospital/campus/campus-entrance-pharmacy.webp"
                  alt="Life of Wellness Hospital main entrance and pharmacy in Seeduwa"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Founding Vision */}
      <section id="about-founding-vision" className="scroll-mt-20 border-y border-slate-200/70 bg-white py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <Reveal>
            <SectionHeading
              eyebrow="Founding Heritage"
              title="Our Founding Vision"
              subtitle="Rooted in humanitarian service and unconditional care for all people."
            />
            <div className="mt-8 grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200/80 bg-[#FFFFF0] p-5 sm:rounded-3xl sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md">
                  <img
                    src="/images/hospital/doctors/founder-kingsley.webp"
                    alt="Rev. Prophet W.A.D. Kingsley, Founder of Life of Wellness Hospital"
                    className="aspect-[4/3] w-full object-cover object-top"
                  />
                  <div className="border-t border-slate-100 bg-white px-5 py-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1B80F3]">
                      Founder &amp; Visionary
                    </p>
                    <h3 className="mt-0.5 font-[Manrope] text-lg font-bold text-[#17324D]">
                      Rev. Prophet W.A.D. Kingsley
                    </h3>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      Christ&apos;s Gospel Church Sri Lanka · CGC Foundation
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-sm leading-relaxed text-[#64748B] sm:text-base lg:col-span-7">
                <p>
                  Life of Wellness Hospital is a faith-based humanitarian initiative established through{' '}
                  <strong className="text-[#17324D]">Christ&apos;s Gospel Church Sri Lanka</strong> and the{' '}
                  <strong className="text-[#17324D]">CGC Foundation</strong>, rooted in the divine calling received by{' '}
                  <strong className="text-[#17324D]">Rev. Prophet W.A.D. Kingsley</strong>.
                </p>
                <p>
                  The vision was sparked following a life-changing hospital experience in which Rev. Prophet Kingsley
                  witnessed a vulnerable, unaccompanied patient suddenly collapse after visiting a cardiologist. Deeply
                  moved by compassion and the reality that many face critical health crises without financial resources
                  or family support, he stepped in to cover the patient&apos;s medical costs—and was inspired to build a
                  sanctuary of healing, refuge, and hope in Sri Lanka.
                </p>
                <p>
                  Guided by the motto <strong className="text-[#17324D]">&ldquo;Your Health, Our Mission,&rdquo;</strong>{' '}
                  Life of Wellness Hospital operates with an unwavering commitment to inclusivity: life-changing medical
                  care—including Outpatient Department (OPD) consultations, Kidney Dialysis, and Bypass Heart
                  Surgeries—is extended free of charge to underprivileged and vulnerable people without discrimination
                  based on religion, ethnicity, caste, or social background.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4 & 5. Mission & Vision */}
      <section className="bg-[#17324D] py-12 text-white sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            <Reveal>
              <div className="h-full rounded-2xl border border-white/15 bg-white/[0.06] p-6 sm:rounded-3xl sm:p-10">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B80F3] text-white">
                  <Heart weight="duotone" className="h-6 w-6" />
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#93C5FD]">Our Mission</p>
                <h3 className="mt-2 font-[Manrope] text-2xl font-bold text-white sm:text-3xl">
                  Your Health, Our Mission
                </h3>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  To serve humanity selflessly under the CGC Foundation by offering accessible, high-quality medical
                  services—including OPD consultations, kidney dialysis, and bypass heart surgeries—free of charge to
                  underprivileged and vulnerable individuals without discrimination.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={100}>
              <div className="h-full rounded-2xl border border-white/15 bg-white/[0.06] p-6 sm:rounded-3xl sm:p-10">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFCA02] text-[#17324D]">
                  <ShieldCheck weight="duotone" className="h-6 w-6" />
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#93C5FD]">Our Vision</p>
                <h3 className="mt-2 font-[Manrope] text-2xl font-bold text-white sm:text-3xl">
                  A Sanctuary of Refuge, Hope &amp; Healing
                </h3>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  To create a place where medical care transcends standard treatment and compassion takes center
                  stage—delivering life-saving healthcare to the people of Sri Lanka, especially the poor and most
                  vulnerable, free of financial barriers.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Core Values */}
      <section className="bg-[#FFFFF0] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <SectionHeading
            eyebrow="What Guides Us"
            title="Our Core Values"
            subtitle="The principles that shape every consultation, clinical procedure, and patient interaction."
          />
          <div className="mt-12 flex flex-wrap justify-center gap-5">
              {CORE_VALUES.map((val, idx) => {
                const accents = [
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
                const dir = idx % 3 === 0 ? 'left' : idx % 3 === 2 ? 'right' : 'up';
                return (
                  <Reveal
                    key={val.title}
                    direction={dir}
                    delayMs={idx * 100}
                    durationMs={1500}
                    mobileSameSide
                    className="flex w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.85rem)]"
                  >
                    <div
                      className={`h-full rounded-2xl border border-t-[3.5px] p-6 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:shadow-md ${theme.card}`}
                    >
                      <div className="flex items-start gap-3.5">
                        <span
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${theme.badge}`}
                        >
                          <Check weight="bold" className="h-4 w-4" />
                        </span>
                        <div>
                          <h3 className={`font-[Plus_Jakarta_Sans] text-lg font-bold leading-snug ${theme.title}`}>
                            {val.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{val.description}</p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
          </div>
        </div>
      </section>

      {/* 7. Commitment to Healthcare */}
      <section className="bg-[#F4F7FA] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Our Commitment"
                title="Healthcare Without Barriers"
                subtitle="We believe financial hardship or social background should never stand in the way of being treated with kindness and clinical attentiveness."
              />
              <ul className="mt-8 space-y-4">
                {[
                  'Equal, non-discriminatory care for people of all religions, ethnicities, castes, and backgrounds.',
                  'Respectful communication with patients and family caregivers throughout every care stage.',
                  'Transparent hospital information—publishing verified clinical details without exaggerated claims.',
                  'Focus on both physical treatment and emotional peace through Counselling & Support.',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-[#17324D] sm:text-base">
                    <CheckCircle weight="duotone" className="mt-0.5 h-5 w-5 shrink-0 text-[#1B80F3]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <img
                  src="/images/hospital/campus/reception-lounge.webp"
                  alt="Welcoming reception and patient lounge at Life of Wellness Hospital in Seeduwa"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Operating Under CGC Foundation & Governing Board */}
      <section id="about-governing-board" className="scroll-mt-20 bg-white py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <SectionHeading
            eyebrow="Operating Under the Trust of CGC Foundation"
            title="Governing Board of CGC Foundation"
            subtitle="Life of Wellness Hospital operates under the trusted guidance of the CGC Foundation, a non-profit organization committed to providing free, high-quality healthcare services to underserved communities in Sri Lanka."
          />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {GOVERNING_BOARD.map((member) => (
              <div
                key={member.name}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-[#FFFFF0] shadow-sm transition hover:border-[#1B80F3]/40 hover:shadow-md"
              >
                <div className="aspect-[4/4] overflow-hidden bg-white">
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1B80F3]">{member.role}</p>
                  <h3 className="mt-1 font-[Manrope] text-base font-bold text-[#17324D]">{member.name}</h3>
                  <p className="mt-1 text-xs text-[#64748B]">{member.org}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Hospital Phases of Operation */}
          <div id="about-phases" className="mt-16 scroll-mt-24 border-t border-slate-200/70 pt-14">
            <SectionHeading
              eyebrow="Strategic Roadmap"
              title="Hospital Phases of Operation"
              subtitle="Our phased journey of expanding accessible, free life-saving healthcare across Sri Lanka."
            />
            <div className="relative mt-10">
              {/* Horizontal Milestone Connector Line on Desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[16%] right-[16%] top-6 hidden h-[2px] bg-gradient-to-r from-[#1B80F3]/40 via-[#17324D]/35 to-[#FFCA02]/70 md:block"
              />

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {HOSPITAL_PHASES.map((phase, idx) => {
                  const stageConfig = [
                    {
                      icon: Globe,
                      node: 'bg-[#1B80F3] text-white ring-4 ring-[#1B80F3]/15',
                      borderLeft: 'border-l-[#1B80F3]',
                      pill: 'bg-[#1B80F3]/10 text-[#1B80F3]',
                      num: 'text-[#1B80F3]/15',
                    },
                    {
                      icon: Drop,
                      node: 'bg-[#17324D] text-white ring-4 ring-[#17324D]/12',
                      borderLeft: 'border-l-[#17324D]',
                      pill: 'bg-[#17324D]/10 text-[#17324D]',
                      num: 'text-[#17324D]/12',
                    },
                    {
                      icon: Heartbeat,
                      node: 'bg-[#FFCA02] text-[#17324D] ring-4 ring-[#FFCA02]/25',
                      borderLeft: 'border-l-[#FFCA02]',
                      pill: 'bg-[#FFCA02]/25 text-[#8C6400]',
                      num: 'text-[#FFCA02]/35',
                    },
                  ][idx % 3];
                  const Icon = stageConfig.icon;
                  const dir = idx === 0 ? 'left' : idx === 2 ? 'right' : 'up';
                  return (
                    <Reveal key={phase.stage} direction={dir} delayMs={idx * 130} durationMs={1600} mobileSameSide className="flex">
                      <div className="relative flex w-full flex-col items-start md:items-center">
                        {/* Circular Milestone Node */}
                        <div
                          className={`relative z-10 mb-4 flex h-12 w-12 items-center justify-center rounded-full shadow-md ${stageConfig.node}`}
                        >
                          <Icon weight="duotone" className="h-5 w-5" />
                        </div>

                        {/* Elevated White Stage Card */}
                        <div
                          className={`relative flex w-full flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200/90 border-l-4 ${stageConfig.borderLeft} bg-white p-6 shadow-[0_14px_34px_-14px_rgba(23,50,77,0.12)] transition duration-200 hover:-translate-y-0.5 hover:shadow-lg`}
                        >
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute right-4 top-2 font-[Plus_Jakarta_Sans] text-5xl font-extrabold leading-none ${stageConfig.num}`}
                          >
                            0{idx + 1}
                          </span>
                          <span
                            className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${stageConfig.pill}`}
                          >
                            {phase.stage}
                          </span>
                          <h3 className="relative mt-4 font-[Plus_Jakarta_Sans] text-lg font-bold leading-snug text-[#17324D]">
                            {phase.title}
                          </h3>
                          <p className="relative mt-2.5 text-sm leading-relaxed text-[#64748B]">{phase.description}</p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Our Facilities Preview */}
      <section className="border-t border-slate-200/70 bg-[#FFFFF0] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-6">
            <SectionHeading
              eyebrow="Environment of Care"
              title="Our Facilities"
              subtitle="Explore the clinical spaces and patient support rooms designed around hygiene and calm."
            />
            <button
              type="button"
              onClick={() => onNavigate('/facilities')}
              className="btn-primary w-full sm:w-auto sm:self-start md:self-auto"
            >
              <Hospital weight="duotone" className="h-4 w-4" />
              <span>Explore All Facilities</span>
            </button>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-3 sm:gap-6">
            {facilityPreview.map((item, idx) => (
              <Reveal
                key={item.id}
                direction={idx === 0 ? 'left' : idx === 2 ? 'right' : 'up'}
                delayMs={idx * 120}
                durationMs={1500}
                mobileSameSide
                className="flex"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-[#17324D] text-left shadow-[0_18px_42px_-16px_rgba(23,50,77,0.22)] transition duration-300 hover:-translate-y-1 hover:ring-2 hover:ring-[#1B80F3]/60 cursor-pointer sm:aspect-[5/4]"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2337]/92 via-[#0F2337]/30 to-transparent" />

                  {/* Top Row: Frosted Category Pill + Expand Icon */}
                  <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-white/25 bg-[#0F2337]/55 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                      {item.category}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#0F2337]/55 text-white backdrop-blur-md transition group-hover:bg-[#1B80F3]">
                      <ArrowsOutSimple weight="bold" className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Bottom Editorial Title Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <div className="mb-2.5 h-[3px] w-8 rounded-full bg-[#FFCA02] transition-all duration-300 group-hover:w-12" />
                    <h3 className="font-[Plus_Jakarta_Sans] text-lg font-bold leading-snug text-white">
                      {item.title}
                    </h3>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Contact CTA */}
      <section className="bg-[#17324D] py-12 text-white sm:py-16">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-10 xl:px-14">
          <div>
            <h2 className="font-[Manrope] text-2xl font-bold sm:text-3xl">
              Have Questions About Our Hospital or Services?
            </h2>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              Speak with our Seeduwa reception team or send a general enquiry online.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="btn-primary w-full sm:w-auto"
            >
              <span>Contact the Hospital</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href={HOSPITAL_INFO.phoneHref}
              className="btn-glass w-full sm:w-auto"
            >
              <PhoneCall weight="fill" className="h-4 w-4" />
              <span>{HOSPITAL_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      <LightboxModal
        photos={facilityPreview}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
