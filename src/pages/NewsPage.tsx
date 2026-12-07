import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Search } from 'lucide-react';
import { PageHero, VerificationNotice } from '../components/UI';
import { HEALTH_ARTICLES } from '../data/hospitalData';
import { RoutePath } from '../types/hospital';

export default function NewsPage({
  selectedSlug,
  onNavigate,
}: {
  selectedSlug?: string;
  onNavigate: (route: RoutePath) => void;
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(HEALTH_ARTICLES.map((a) => a.category)))],
    []
  );

  const filtered = useMemo(() => {
    return HEALTH_ARTICLES.filter((article) => {
      const matchesCat = category === 'All' || article.category === category;
      const q = query.trim().toLowerCase();
      const matchesQ =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [category, query]);

  // Individual Article Reader View
  if (selectedSlug) {
    const article = HEALTH_ARTICLES.find((a) => a.slug === selectedSlug) || HEALTH_ARTICLES[0];
    const related = HEALTH_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

    return (
      <div>
        <PageHero
          eyebrow={article.category}
          title={article.title}
          subtitle={article.excerpt}
          breadcrumbs={[
            { label: 'Home', route: '/' },
            { label: 'News & Health Insights', route: '/news' },
            { label: article.category },
          ]}
          onNavigate={onNavigate}
          image={article.image}
          imageAlt={article.imageAlt}
        />

        <section className="bg-[#FFFFF0] py-12 sm:py-16 lg:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => onNavigate('/news')}
              className="mb-6 inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#1B80F3] hover:text-[#1468C9] sm:mb-8 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to All Health Insights</span>
            </button>

            <article className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
              <img
                src={article.image}
                alt={article.imageAlt}
                className="aspect-[16/9] w-full object-cover"
              />
              <div className="p-6 sm:p-10">
                <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#64748B]">
                  <span className="rounded-full bg-[#F4F7FA] px-3 py-1 font-semibold text-[#1B80F3]">
                    {article.category}
                  </span>
                  <span>{article.date}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readTime}
                  </span>
                </div>

                <div className="mt-8 space-y-5 text-base leading-relaxed text-[#17324D]">
                  {article.content.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>

                <div className="mt-10 rounded-2xl border border-slate-200/80 bg-[#F4F7FA] p-6">
                  <h2 className="font-[Manrope] text-lg font-bold text-[#17324D]">Key Takeaways</h2>
                  <ul className="mt-4 space-y-3">
                    {article.keyTakeaways.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm text-[#17324D]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B80F3]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <VerificationNotice
                    title="Medical Disclaimer & Review"
                    message={`${article.clinicalReviewNote} Health insights are intended for general community education and do not replace personalised medical diagnosis or treatment from a qualified clinician.`}
                  />
                </div>
              </div>
            </article>

            {/* Related Articles */}
            <div className="mt-14">
              <h2 className="font-[Manrope] text-2xl font-bold text-[#17324D]">Related Health Insights</h2>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {related.map((rel) => (
                  <button
                    key={rel.slug}
                    type="button"
                    onClick={() => onNavigate(`/news/${rel.slug}`)}
                    className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-left transition hover:shadow-md cursor-pointer"
                  >
                    <img src={rel.image} alt={rel.imageAlt} className="aspect-[16/9] w-full object-cover" />
                    <div className="p-5">
                      <span className="text-xs font-semibold text-[#1B80F3]">{rel.category}</span>
                      <h3 className="mt-1.5 font-[Manrope] text-base font-bold text-[#17324D] group-hover:text-[#1B80F3]">
                        {rel.title}
                      </h3>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Editorial Hub View
  return (
    <div>
      <PageHero
        eyebrow="Editorial & Health Education"
        title="News & Health Insights"
        subtitle="Thoughtful, accessible health guidance to support preventive wellness, family caregiving, and informed clinical conversations."
        breadcrumbs={[{ label: 'Home', route: '/' }, { label: 'News & Health Insights' }]}
        onNavigate={onNavigate}
        image="/images/hospital/diagnostics-lab.webp"
        imageAlt="Physician reviewing health information"
      />

      <section className="bg-[#FFFFF0] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">
          {/* Filter & Search Bar */}
          <div className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar -mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                    category === cat
                      ? 'bg-[#1B80F3] text-white'
                      : 'border border-slate-200 bg-[#F4F7FA] text-[#17324D] hover:border-[#1B80F3]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search health topics..."
                aria-label="Search health insights"
                className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-[#F4F7FA]/60 py-2 pl-10 pr-4 text-base text-[#17324D] focus:border-[#1B80F3] focus:bg-white focus:outline-none sm:text-sm"
              />
            </div>
          </div>

          {/* Article Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 md:grid-cols-2 md:gap-8">
            {filtered.map((article) => (
              <article
                key={article.slug}
                className="card-interactive group flex flex-col overflow-hidden"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#F4F7FA]">
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between text-xs font-medium text-[#64748B]">
                    <span className="font-semibold text-[#1B80F3]">{article.category}</span>
                    <span>
                      {article.date} · {article.readTime}
                    </span>
                  </div>
                  <h2 className="mt-3 font-[Manrope] text-xl font-bold leading-snug text-[#17324D] group-hover:text-[#1B80F3] transition">
                    {article.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#64748B]">{article.excerpt}</p>
                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/news/${article.slug}`)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B80F3] cursor-pointer"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
