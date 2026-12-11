import { Clock, EnvelopeSimple, MapPin, PhoneCall, Warning } from '@phosphor-icons/react';
import { EnquiryForm, HospitalMapSection, PageHero, Reveal } from '../../../components/UI';
import { HOSPITAL_INFO } from '../../../data/hospitalData';
import { RoutePath } from '../../../types/hospital';

export default function ContactPage({ onNavigate }: { onNavigate: (route: RoutePath) => void }) {
  return (
    <div>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Life of Wellness Hospital"
        subtitle="Reach our Seeduwa reception team by telephone, email, or our general online enquiry form."
        breadcrumbs={[{ label: 'Home', route: '/' }, { label: 'Contact Us' }]}
        onNavigate={onNavigate}
        image="/images/hospital/campus/campus-entrance-pharmacy.webp"
        imageAlt="Life of Wellness Hospital entrance in Seeduwa"
      />

      <section className="bg-[#FFFFF0] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          {/* Quick Contact Cards */}
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
            <Reveal direction="left" durationMs={1500} mobileSameSide className="flex">
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="w-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:border-[#1B80F3]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-[#F4F7FA] text-[#1B80F3]">
                  <PhoneCall weight="duotone" className="h-6 w-6" />
                </div>
                <h2 className="mt-4 font-[Manrope] text-lg font-bold text-[#17324D]">Telephone</h2>
                <p className="mt-1 font-[Manrope] text-xl font-extrabold text-[#1B80F3]">
                  {HOSPITAL_INFO.phoneDisplay}
                </p>
                <p className="mt-2 text-xs text-[#64748B]">Tap to call hospital reception directly.</p>
              </a>
            </Reveal>

            <Reveal direction="up" delayMs={120} durationMs={1500} mobileSameSide className="flex">
              <a
                href={HOSPITAL_INFO.emailHref}
                className="w-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:border-[#1B80F3]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-[#F4F7FA] text-[#1B80F3]">
                  <EnvelopeSimple weight="duotone" className="h-6 w-6" />
                </div>
                <h2 className="mt-4 font-[Manrope] text-lg font-bold text-[#17324D]">Email Address</h2>
                <p className="mt-1 break-all font-[Manrope] text-base font-bold text-[#1B80F3]">
                  {HOSPITAL_INFO.email}
                </p>
                <p className="mt-2 text-xs text-[#64748B]">For general hospital enquiries and information.</p>
              </a>
            </Reveal>

            <Reveal direction="right" delayMs={240} durationMs={1500} mobileSameSide className="flex">
              <div className="w-full rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-[#F4F7FA] text-[#1B80F3]">
                  <Clock weight="duotone" className="h-6 w-6" />
                </div>
                <h2 className="mt-4 font-[Manrope] text-lg font-bold text-[#17324D]">Visiting &amp; Hospital Hours</h2>
                <p className="mt-1 text-sm font-semibold text-[#17324D]">Hospital &amp; Emergency: Open 24/7</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                  <strong className="text-[#17324D]">Patient Visiting Hours:</strong>
                  <br />
                  Morning: 9:00 AM – 11:00 AM · Evening: 4:00 PM – 6:00 PM
                </p>
              </div>
            </Reveal>
          </div>

          {/* Main Two-Column Section: Form + Location/Directions */}
          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal direction="left" durationMs={1600} className="lg:col-span-7">
              <h2 className="mb-4 font-[Manrope] text-2xl font-bold text-[#17324D]">Send a General Enquiry</h2>
              <EnquiryForm onNavigatePrivacy={() => onNavigate('/privacy-policy')} />
            </Reveal>

            <Reveal direction="right" delayMs={150} durationMs={1600} className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin weight="duotone" className="mt-1 h-5 w-5 shrink-0 text-[#1B80F3]" />
                  <div>
                    <h3 className="font-[Manrope] text-lg font-bold text-[#17324D]">Hospital Address</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      No. 385, Colombo Road,
                      <br />
                      Mukalangamuwa,
                      <br />
                      Seeduwa, Sri Lanka.
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#64748B]">
                      Located along the Colombo–Negombo Road (A3) corridor in Seeduwa, easily accessible from
                      Katunayake and Negombo.
                    </p>
                  </div>
                </div>
              </div>

              {/* Urgent Emergency Reminder (Red reserved strictly for urgent info) */}
              <div className="rounded-2xl border border-[#EC1C25]/35 bg-[#EC1C25]/5 p-6">
                <div className="flex items-start gap-3">
                  <Warning weight="duotone" className="mt-0.5 h-5 w-5 shrink-0 text-[#EC1C25]" />
                  <div>
                    <h3 className="font-[Manrope] text-base font-bold text-[#EC1C25]">24/7 Urgent Medical Emergencies</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#17324D]">
                      Do not use the general enquiry form for medical emergencies. Call our 24/7 Emergency Hotline on{' '}
                      <strong>{HOSPITAL_INFO.phoneDisplay}</strong>. For life-threatening emergencies in Sri Lanka, dial{' '}
                      <strong>1990</strong> (Suwa Seriya).
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('/services/emergency')}
                      className="mt-3 text-xs font-semibold text-[#EC1C25] underline cursor-pointer"
                    >
                      View Emergency Care / EDU Guidance &rarr;
                    </button>
                  </div>
                </div>
              </div>

              {/* Support & Donations Card */}
              <div className="rounded-2xl border border-[#1B80F3]/25 bg-white p-6 shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1B80F3]">
                  CGC Foundation Mission
                </p>
                <h3 className="mt-1.5 font-[Manrope] text-base font-bold text-[#17324D]">
                  Support Free Life-Saving Healthcare
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                  Life of Wellness Hospital is a charitable institution providing free OPD care, kidney dialysis, and
                  bypass heart surgeries to vulnerable individuals regardless of background. To contribute or partner
                  with our mission, please call{' '}
                  <a href={HOSPITAL_INFO.phoneHref} className="font-semibold text-[#1B80F3] underline">
                    {HOSPITAL_INFO.phoneDisplay}
                  </a>{' '}
                  or email{' '}
                  <a href={HOSPITAL_INFO.emailHref} className="font-semibold text-[#1B80F3] underline">
                    {HOSPITAL_INFO.email}
                  </a>
                  .
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Full-Width Interactive Map Section */}
      <HospitalMapSection className="bg-white" />
    </div>
  );
}
