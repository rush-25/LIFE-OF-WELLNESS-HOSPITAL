import { useState } from 'react';
import { ChevronLeft, ChevronRight, HeartHandshake, Quote } from 'lucide-react';
import { PageHero, SectionHeading, VerificationNotice } from '../components/UI';
import { PATIENT_STORIES } from '../data/hospitalData';
import { RoutePath } from '../types/hospital';

export default function PatientStoriesPage({ onNavigate }: { onNavigate: (route: RoutePath) => void }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const story = PATIENT_STORIES[activeIndex];

  return (
    <div>
      <PageHero
        eyebrow="Patient Voices"
        title="Patient Stories"
        subtitle="Real experiences of compassion, care, and recovery—shared respectfully and exclusively with documented patient consent."
        breadcrumbs={[{ label: 'Home', route: '/' }, { label: 'Patient Stories' }]}
        onNavigate={onNavigate}
        image="/images/hospital/counselling-support.webp"
        imageAlt="Warm supportive lounge at Life of Wellness Hospital"
      />

      <section className="bg-[#FFFFF0] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Featured Story Carousel */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:rounded-3xl sm:p-10 lg:p-12">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F4F7FA] px-3.5 py-1.5 text-xs font-semibold text-[#1B80F3] sm:px-4">
                <HeartHandshake className="h-4 w-4 shrink-0" />
                <span>{story.department}</span>
              </span>
              <Quote className="h-7 w-7 shrink-0 text-[#FFCA02] sm:h-9 sm:w-9" />
            </div>

            <blockquote className="mt-5 font-[Manrope] text-xl font-bold leading-relaxed text-[#17324D] sm:mt-6 sm:text-3xl">
              &ldquo;{story.quote}&rdquo;
            </blockquote>

            <div className="mt-6 flex flex-col justify-between gap-5 border-t border-slate-100 pt-5 sm:mt-8 sm:flex-row sm:items-center sm:pt-6">
              <div>
                <p className="font-semibold text-[#17324D]">{story.attribution}</p>
                <p className="text-xs text-[#64748B]">{story.consentStatus}</p>
              </div>
              <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
                <button
                  type="button"
                  aria-label="Previous patient story"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + PATIENT_STORIES.length) % PATIENT_STORIES.length)
                  }
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#17324D] hover:border-[#1B80F3] hover:text-[#1B80F3] cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="text-xs font-semibold text-[#64748B]">
                  {activeIndex + 1} / {PATIENT_STORIES.length}
                </span>
                <button
                  type="button"
                  aria-label="Next patient story"
                  onClick={() => setActiveIndex((activeIndex + 1) % PATIENT_STORIES.length)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#17324D] hover:border-[#1B80F3] hover:text-[#1B80F3] cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* All Story Cards */}
          <div className="mt-14">
            <SectionHeading
              eyebrow="Editorial Standards"
              title="Respecting Patient Privacy & Consent"
              subtitle="We never fabricate testimonials or share personal health stories without explicit written permission."
            />
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {PATIENT_STORIES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`rounded-2xl border p-6 text-left transition cursor-pointer ${
                    idx === activeIndex
                      ? 'border-[#1B80F3] bg-white shadow-md'
                      : 'border-slate-200/80 bg-white/70 hover:bg-white'
                  }`}
                >
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1B80F3]">
                    {item.department}
                  </span>
                  <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-[#64748B]">&ldquo;{item.quote}&rdquo;</p>
                  <p className="mt-4 text-xs font-semibold text-[#17324D]">{item.attribution}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <VerificationNotice message="Approved patient testimonials and permitted names will be published by Life of Wellness Hospital administration following documented patient consent." />
          </div>
        </div>
      </section>
    </div>
  );
}
