import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, Clock, MagnifyingGlass, PhoneCall, ShieldCheck, UserCircle } from '@phosphor-icons/react';
import { PageHero, Reveal, SelectDropdown } from '../../../components/UI';
import { DOCTORS, HOSPITAL_INFO } from '../../../data/hospitalData';
import { RoutePath } from '../../../types/hospital';

export default function DoctorsPage({
  selectedSlug,
  onNavigate,
}: {
  selectedSlug?: string;
  onNavigate: (route: RoutePath) => void;
}) {
  const [query, setQuery] = useState('');
  const [specialty, setSpecialty] = useState('All');

  const specialties = useMemo(
    () => ['All', ...Array.from(new Set(DOCTORS.map((d) => d.specialty)))],
    []
  );

  const filteredDoctors = useMemo(() => {
    return DOCTORS.filter((doc) => {
      const matchesSpec = specialty === 'All' || doc.specialty === specialty;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.specialty.toLowerCase().includes(q) ||
        doc.department.toLowerCase().includes(q) ||
        doc.designation.toLowerCase().includes(q);
      return matchesSpec && matchesQuery;
    });
  }, [query, specialty]);

  // Individual Doctor Profile Page View
  if (selectedSlug) {
    const doctor = DOCTORS.find((d) => d.slug === selectedSlug) || DOCTORS[0];
    return (
      <div>
        <PageHero
          eyebrow={doctor.specialty}
          title={doctor.name}
          subtitle={doctor.designation}
          breadcrumbs={[
            { label: 'Home', route: '/' },
            { label: 'Doctors & Medical Team', route: '/doctors' },
            { label: doctor.name },
          ]}
          onNavigate={onNavigate}
        />

        <section className="bg-[#FFFFF0] py-12 sm:py-16 lg:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => onNavigate('/doctors')}
              className="mb-6 inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#1B80F3] hover:text-[#1468C9] sm:mb-8 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to All Doctors</span>
            </button>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-sm">
                  <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-3xl bg-[#F4F7FA] text-[#1B80F3] border border-slate-200">
                    <UserCircle weight="duotone" className="h-14 w-14" />
                  </div>
                  <h2 className="mt-5 font-[Manrope] text-xl font-bold text-[#17324D]">{doctor.name}</h2>
                  <p className="mt-1 text-sm font-medium text-[#1B80F3]">{doctor.specialty}</p>
                  <p className="mt-2 text-xs text-[#64748B]">{doctor.department}</p>

                  <div className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-left text-xs text-[#64748B]">
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck weight="duotone" className="mt-0.5 h-4 w-4 shrink-0 text-[#1B80F3]" />
                      <span>{doctor.registrationNote}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock weight="duotone" className="mt-0.5 h-4 w-4 shrink-0 text-[#1B80F3]" />
                      <span>{doctor.consultationHours}</span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <a
                      href={HOSPITAL_INFO.phoneHref}
                      className="btn-primary w-full"
                    >
                      <PhoneCall weight="fill" className="h-4 w-4" />
                      <span>Enquire: {HOSPITAL_INFO.phoneDisplay}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onNavigate(doctor.serviceRoute)}
                      className="btn-secondary w-full"
                    >
                      <span>View Department Service</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-8">
                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
                  <h3 className="font-[Manrope] text-xl font-bold text-[#17324D]">Clinical Profile Template</h3>
                  <p className="mt-3 text-base leading-relaxed text-[#64748B]">{doctor.bio}</p>

                  <div className="mt-6 border-t border-slate-100 pt-6">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-[#17324D]">
                      Qualifications &amp; Credentials
                    </h4>
                    <p className="mt-2 text-sm text-[#64748B]">{doctor.qualifications}</p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-6">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-[#17324D]">
                      Department Clinical Focus
                    </h4>
                    <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {doctor.focusAreas.map((area) => (
                        <li key={area} className="flex items-center gap-2 text-sm text-[#17324D]">
                          <CheckCircle weight="duotone" className="h-4 w-4 shrink-0 text-[#1B80F3]" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Main Doctor Directory View
  return (
    <div>
      <PageHero
        eyebrow="Medical Team"
        title="Doctors & Medical Team"
        subtitle="Search by department or clinical specialty. Verified physician profiles and schedules are published upon confirmation by hospital management."
        breadcrumbs={[{ label: 'Home', route: '/' }, { label: 'Doctors & Medical Team' }]}
        onNavigate={onNavigate}
        image="/images/hospital/doctors/team-opd-care.webp"
        imageAlt="Compassionate physician consulting with a patient"
      />

      <section className="bg-[#FFFFF0] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          {/* Compact Labeled Search & Specialty Filter */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="w-full sm:w-64">
              <label htmlFor="doctor-search" className="block text-xs font-semibold text-[#17324D]">
                Search
              </label>
              <div className="relative mt-1.5">
                <MagnifyingGlass
                  weight="bold"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="doctor-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Name or specialty"
                  className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-base text-[#17324D] placeholder:text-slate-400 focus:border-[#1B80F3] focus:outline-none sm:text-sm"
                />
              </div>
            </div>

            <div className="w-full sm:w-64">
              <label htmlFor="doctor-specialty" className="block text-xs font-semibold text-[#17324D]">
                Specialty
              </label>
              <SelectDropdown
                id="doctor-specialty"
                value={specialty}
                onChange={setSpecialty}
                options={specialties}
                className="mt-1.5"
              />
            </div>
          </div>

          {/* Results Grid */}
          {filteredDoctors.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-12 text-center">
              <p className="font-[Plus_Jakarta_Sans] text-lg font-bold text-[#17324D]">
                No matching clinical profiles found
              </p>
              <p className="mt-2 text-sm text-[#64748B]">Try clearing your search query or selecting All.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSpecialty('All');
                }}
                className="btn-primary mt-5"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-8 flex flex-wrap justify-center gap-6">
              {filteredDoctors.map((doc, idx) => (
                <Reveal
                  key={doc.slug}
                  direction={idx % 3 === 0 ? 'left' : idx % 3 === 2 ? 'right' : 'up'}
                  delayMs={idx * 95}
                  durationMs={1500}
                  mobileSameSide
                  className="flex w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate(`/doctors/${doc.slug}`)}
                    className="card-interactive group flex w-full flex-col overflow-hidden bg-gradient-to-b from-white to-[#F4F7FA]/85 text-left cursor-pointer"
                  >
                  {/* 3-Segment Brand Color Top Bar */}
                  <div className="grid h-1.5 w-full grid-cols-3">
                    <span className="bg-[#17324D]" />
                    <span className="bg-[#1B80F3]" />
                    <span className="bg-[#FFCA02]" />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div className="py-2 text-center">
                      <h2 className="font-[Plus_Jakarta_Sans] text-base font-extrabold uppercase tracking-tight text-[#17324D] transition group-hover:text-[#1B80F3] sm:text-lg">
                        {doc.name}
                      </h2>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#1B80F3]">
                        {doc.specialty}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center rounded-full border border-slate-200/80 bg-[#F4F7FA] px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#17324D]">
                        {doc.department}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B80F3] transition group-hover:translate-x-0.5">
                        <span>Profile</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                  </button>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
