import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  MapPin,
  Phone,
  Stethoscope,
} from 'lucide-react';
import { FaqAccordion, PageHero, SectionHeading, VerificationNotice } from '../components/UI';
import { HOSPITAL_INFO, SERVICES } from '../data/hospitalData';
import { RoutePath, ServiceSlug } from '../types/hospital';

export default function ServiceDetailPage({
  slug,
  onNavigate,
}: {
  slug: ServiceSlug;
  onNavigate: (route: RoutePath) => void;
}) {
  const service = SERVICES.find((s) => s.slug === slug) || SERVICES[0];
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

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
              <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-[#EC1C25]" />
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
              <Phone className="h-4 w-4" />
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
                  <video
                    src="/videos/bypass-surgery.mp4"
                    poster="/images/hospital/cardiac-cath-lab.webp"
                    controls
                    playsInline
                    preload="metadata"
                    className="aspect-video w-full bg-black object-cover"
                  >
                    Your browser does not support embedded video playback.
                  </video>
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

              {/* Key Care Components */}
              <div>
                <h3 className="font-[Manrope] text-2xl font-bold text-[#17324D]">What This Service Covers</h3>
                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {service.features.map((feat) => (
                    <div
                      key={feat.title}
                      className={`rounded-2xl border bg-white p-6 shadow-sm ${
                        service.isEmergency && feat.statusNote
                          ? 'border-[#EC1C25]/30'
                          : 'border-slate-200/80'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-[Manrope] text-lg font-bold text-[#17324D]">{feat.title}</h4>
                        <CheckCircle2
                          className={`mt-0.5 h-5 w-5 shrink-0 ${
                            service.isEmergency ? 'text-[#EC1C25]' : 'text-[#1B80F3]'
                          }`}
                        />
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">{feat.description}</p>
                      {feat.statusNote && (
                        <span className="mt-3 inline-block rounded-full bg-[#F4F7FA] px-3 py-1 text-[11px] font-semibold text-[#17324D]">
                          {feat.statusNote}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Patient Care Journey (if applicable) */}
              {service.careJourney && (
                <div>
                  <h3 className="font-[Manrope] text-2xl font-bold text-[#17324D]">Patient Care Process</h3>
                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {service.careJourney.map((step) => (
                      <div key={step.step} className="rounded-2xl border border-slate-200/80 bg-white p-6">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B80F3]/10 font-[Manrope] text-xs font-extrabold text-[#1B80F3]">
                          {step.step}
                        </span>
                        <h4 className="mt-3 font-[Manrope] text-base font-bold text-[#17324D]">{step.title}</h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">{step.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Medical Team Note */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8">
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F4F7FA] text-[#1B80F3]">
                      <Stethoscope className="h-6 w-6" />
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

              {/* Clinical Notice */}
              <VerificationNotice
                title={service.isEmergency ? 'Clinical Safety & Verification Notice' : 'Clinical Review Notice'}
                message={service.clinicalNotice}
                tone={service.isEmergency ? 'emergency' : 'info'}
              />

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
                  className={`rounded-2xl border p-6 shadow-sm ${
                    service.isEmergency
                      ? 'border-[#EC1C25]/35 bg-white'
                      : 'border-slate-200/80 bg-white'
                  }`}
                >
                  <h3 className="font-[Manrope] text-lg font-bold text-[#17324D]">How to Access This Service</h3>

                  <div className="mt-5 space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <Clock
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          service.isEmergency ? 'text-[#EC1C25]' : 'text-[#1B80F3]'
                        }`}
                      />
                      <div>
                        <p className="font-semibold text-[#17324D]">Operating Hours</p>
                        <p className="mt-0.5 text-[#64748B]">{service.accessInfo.hours}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1B80F3]" />
                      <div>
                        <p className="font-semibold text-[#17324D]">Location</p>
                        <p className="mt-0.5 text-[#64748B]">{service.accessInfo.location}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#1B80F3]" />
                      <div>
                        <p className="font-semibold text-[#17324D]">Access &amp; Referral</p>
                        <p className="mt-0.5 text-[#64748B]">{service.accessInfo.referralNote}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#1B80F3]" />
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
                      <Phone className="h-4 w-4" />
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
    </div>
  );
}
