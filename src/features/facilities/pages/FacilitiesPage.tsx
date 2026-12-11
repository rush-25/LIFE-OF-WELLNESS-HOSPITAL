import { useEffect, useState } from 'react';
import { ArrowsOutSimple } from '@phosphor-icons/react';
import { LightboxModal, PageHero, Reveal } from '../../../components/UI';
import { FACILITIES } from '../../../data/hospitalData';
import { RoutePath } from '../../../types/hospital';

const FACILITY_CATS = ['All', 'Campus', 'Clinical Suites', 'Patient Care', 'Support Spaces'] as const;

export default function FacilitiesPage({ onNavigate }: { onNavigate: (route: RoutePath) => void }) {
  const [category, setCategory] = useState<(typeof FACILITY_CATS)[number]>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const applyCategory = (cat?: string | null) => {
      if (cat && (FACILITY_CATS as readonly string[]).includes(cat)) {
        setCategory(cat as (typeof FACILITY_CATS)[number]);
      }
    };
    const pending = sessionStorage.getItem('lowh_facility_cat');
    if (pending) {
      applyCategory(pending);
      sessionStorage.removeItem('lowh_facility_cat');
    }
    const onSelectCat = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      applyCategory(detail);
      sessionStorage.removeItem('lowh_facility_cat');
    };
    window.addEventListener('lowh:select-facility-cat', onSelectCat);
    return () => window.removeEventListener('lowh:select-facility-cat', onSelectCat);
  }, []);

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
        image="/images/hospital/campus/campus-exterior.webp"
        imageAlt="Modern hospital building exterior"
      />

      <section id="facilities-gallery" className="scroll-mt-20 bg-[#FFFFF0] py-12 sm:py-16 lg:py-24">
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
          <div className="mt-8 flex flex-wrap justify-center gap-5 sm:mt-10 sm:gap-6">
            {visiblePhotos.map((photo, idx) => (
              <Reveal
                key={photo.id}
                direction={idx % 3 === 0 ? 'left' : idx % 3 === 2 ? 'right' : 'up'}
                delayMs={(idx % 3) * 110}
                durationMs={1500}
                mobileSameSide
                className={
                  idx === 0 && category === 'All'
                    ? 'flex w-full lg:w-[calc(66.666%-0.5rem)]'
                    : 'flex w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]'
                }
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="card-interactive group relative w-full overflow-hidden text-left cursor-pointer"
                >
                <div className={`relative overflow-hidden bg-[#F4F7FA] ${idx === 0 && category === 'All' ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#17324D]/75 text-white opacity-90 transition sm:right-4 sm:top-4 sm:opacity-0 sm:group-hover:opacity-100">
                    <ArrowsOutSimple weight="bold" className="h-4 w-4" />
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
              </Reveal>
            ))}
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
