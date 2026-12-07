import { useState } from 'react';
import { Expand } from 'lucide-react';
import { LightboxModal, PageHero, VerificationNotice } from '../components/UI';
import { FACILITIES } from '../data/hospitalData';
import { RoutePath } from '../types/hospital';

const FACILITY_CATS = ['All', 'Campus', 'Clinical Suites', 'Patient Care', 'Support Spaces'] as const;

export default function FacilitiesPage({ onNavigate }: { onNavigate: (route: RoutePath) => void }) {
  const [category, setCategory] = useState<(typeof FACILITY_CATS)[number]>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos =
    category === 'All' ? FACILITIES : FACILITIES.filter((photo) => photo.category === category);

  return (
    <div>
      <PageHero
        eyebrow="Hospital Environment"
        title="Our Facilities"
        subtitle="Explore our serene clinical suites, patient care areas, and calm support lounges designed around hygiene, accessibility, and dignity."
        breadcrumbs={[{ label: 'Home', route: '/' }, { label: 'Facilities' }]}
        onNavigate={onNavigate}
        image="/images/hospital/campus-exterior.webp"
        imageAlt="Modern hospital building exterior"
      />

      <section className="bg-[#FFFFF0] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          {/* Category Filters */}
          <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:gap-2.5 sm:overflow-visible sm:px-0 sm:pb-0">
            {FACILITY_CATS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  category === cat
                    ? 'bg-[#1B80F3] text-white'
                    : 'border border-slate-200 bg-white text-[#17324D] hover:border-[#1B80F3]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visiblePhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`card-interactive group relative overflow-hidden text-left cursor-pointer ${
                  idx === 0 && category === 'All' ? 'md:col-span-2' : ''
                }`}
              >
                <div className={`relative overflow-hidden bg-[#F4F7FA] ${idx === 0 && category === 'All' ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#17324D]/75 text-white opacity-90 transition sm:right-4 sm:top-4 sm:opacity-0 sm:group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1B80F3]">
                    {photo.category}
                  </span>
                  <h2 className="mt-1 font-[Manrope] text-lg font-bold text-[#17324D]">{photo.title}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">{photo.caption}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-12">
            <VerificationNotice
              title="Photography Governance"
              message="Images shown above are representative healthcare visuals illustrating the Life of Wellness design direction. Prior to public launch, all gallery images should be replaced with genuine, hospital-approved photographs of the Seeduwa campus and clinical rooms."
            />
          </div>
        </div>
      </section>

      <LightboxModal
        photos={visiblePhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
