import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Phone, Search, ShieldCheck, UserRound } from 'lucide-react';
import { PageHero, VerificationNotice } from '../components/UI';
import { DOCTORS, HOSPITAL_INFO } from '../data/hospitalData';
import { RoutePath } from '../types/hospital';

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
                    <UserRound className="h-14 w-14" />
                  </div>
                  <h2 className="mt-5 font-[Manrope] text-xl font-bold text-[#17324D]">{doctor.name}</h2>
                  <p className="mt-1 text-sm font-medium text-[#1B80F3]">{doctor.specialty}</p>
                  <p className="mt-2 text-xs text-[#64748B]">{doctor.department}</p>

                  <div className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-left text-xs text-[#64748B]">
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1B80F3]" />
                      <span>{doctor.registrationNote}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1B80F3]" />
                      <span>{doctor.consultationHours}</span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <a
                      href={HOSPITAL_INFO.phoneHref}
                      className="btn-primary w-full"
                    >
                      <Phone className="h-4 w-4" />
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
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1B80F3]" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <VerificationNotice
                  title="Verified Staff Governance"
                  message="Life of Wellness Hospital does not publish unverified doctor biographies, registration numbers, or consultation schedules. Official physician photographs and credentials will populate this profile once confirmed by hospital management."
                />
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
        image="/images/hospital/team-opd-care.webp"
        imageAlt="Compassionate physician consulting with a patient"
      />

      <section className="bg-[#FFFFF0] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          {/* Search & Specialty Filter Bar */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5">
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-12 md:gap-4">
              <div className="relative md:col-span-7">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by department, role, or specialty..."
                  aria-label="Search doctors and medical team"
                  className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-[#F4F7FA]/60 py-2.5 pl-10 pr-4 text-base text-[#17324D] placeholder:text-slate-400 focus:border-[#1B80F3] focus:bg-white focus:outline-none sm:text-sm"
                />
              </div>
              <div className="md:col-span-5">
                <select
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  aria-label="Filter by specialty"
                  className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-[#F4F7FA]/60 px-4 py-2.5 text-base text-[#17324D] focus:border-[#1B80F3] focus:bg-white focus:outline-none sm:text-sm"
                >
                  {specialties.map((spec) => (
                    <option key={spec} value={spec}>
                      {spec === 'All' ? 'All Clinical Specialties' : spec}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Results Grid */}
          {filteredDoctors.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-12 text-center">
              <p className="font-[Manrope] text-lg font-bold text-[#17324D]">No matching clinical profiles found</p>
              <p className="mt-2 text-sm text-[#64748B]">Try clearing your search query or selecting All Specialties.</p>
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
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredDoctors.map((doc) => (
                <article
                  key={doc.slug}
                  className="card-interactive flex flex-col p-6"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#F4F7FA] text-[#1B80F3] border border-slate-200">
                      <UserRound className="h-8 w-8" />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1B80F3]">
                        {doc.specialty}
                      </span>
                      <h2 className="mt-0.5 font-[Manrope] text-lg font-bold text-[#17324D]">{doc.name}</h2>
                    </div>
                  </div>

                  <p className="mt-4 text-sm font-medium text-[#17324D]">{doc.designation}</p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#64748B]">{doc.bio}</p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                    <span className="text-xs text-[#64748B]">{doc.department}</span>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/doctors/${doc.slug}`)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-[#1B80F3] hover:text-[#1468C9] cursor-pointer"
                    >
                      <span>View Profile</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-12">
            <VerificationNotice message="To protect clinical accuracy, Life of Wellness Hospital does not publish unconfirmed doctor names, medical degrees, SLMC numbers, or consultation hours. Official staff records will replace these templates upon management verification." />
          </div>
        </div>
      </section>
    </div>
  );
}
