import { useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { PageHero, SectionHeading, VerificationNotice } from '../components/UI';
import { HOSPITAL_INFO, SERVICES } from '../data/hospitalData';
import { RoutePath } from '../types/hospital';

const CATEGORIES = ['All', 'Primary Care', 'Specialist Care', 'Diagnostics', 'Urgent Care', 'Support Care'] as const;

export default function ServicesOverviewPage({ onNavigate }: { onNavigate: (route: RoutePath) => void }) {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered =
    selectedCategory === 'All' ? SERVICES : SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <div>
      <PageHero
        eyebrow="Clinical Services"
        title="Our Healthcare Services"
        subtitle="Compassionate medical care across outpatient consultations, kidney dialysis, cardiovascular pathways, dental care, diagnostics, urgent guidance, and counselling."
        breadcrumbs={[{ label: 'Home', route: '/' }, { label: 'Our Services' }]}
        onNavigate={onNavigate}
        image="/images/hospital/team-opd-care.webp"
        imageAlt="Doctor consulting with a patient"
      />

      <section className="bg-[#FFFFF0] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          {/* Category Filter Pills */}
          <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:gap-2.5 sm:overflow-visible sm:px-0 sm:pb-0">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-[#1B80F3] text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-[#17324D] hover:border-[#1B80F3] hover:text-[#1B80F3]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {filtered.map((service) => (
              <article
                key={service.slug}
                className="card-interactive group flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#F4F7FA]">
                  <img
                    src={service.heroImage}
                    alt={service.heroAlt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {service.isEmergency && (
                    <span className="absolute right-4 top-4 rounded-full bg-[#EC1C25] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                      Urgent Guidance
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1B80F3]">
                    {service.category}
                  </span>
                  <h2 className="mt-2 font-[Manrope] text-xl font-bold text-[#17324D]">{service.title}</h2>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#64748B]">
                    {service.shortDescription}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => onNavigate(service.route)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B80F3] hover:text-[#1468C9] cursor-pointer"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14">
            <VerificationNotice message="Specific clinical operating hours, procedure availability, and eligibility rules are subject to confirmation by Life of Wellness Hospital management. Please call 0112 260 369 before travelling for specialist services." />
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200/70 bg-white py-12 sm:py-16">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-10 xl:px-14">
          <SectionHeading
            eyebrow="Need Guidance?"
            title="Unsure Which Department to Contact?"
            subtitle="Our Seeduwa reception team will gladly direct your enquiry to the right clinical service."
          />
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <a
              href={HOSPITAL_INFO.phoneHref}
              className="btn-primary w-full sm:w-auto"
            >
              <Phone className="h-4 w-4" />
              <span>Call {HOSPITAL_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="btn-secondary w-full sm:w-auto"
            >
              <span>Online Enquiry</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
