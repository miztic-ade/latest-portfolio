import { ArrowRight, ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import type { EditorTab } from './components/CustomizeDrawer';
import { Navbar } from './components/Navbar';
import { ProjectMockup } from './components/ProjectMockup';
import { usePortfolioData } from './hooks/usePortfolioData';

const CaseStudyDrawer = lazy(() =>
  import('./components/CaseStudyDrawer').then((mod) => ({ default: mod.CaseStudyDrawer }))
);
const CustomizeDrawer = lazy(() =>
  import('./components/CustomizeDrawer').then((mod) => ({ default: mod.CustomizeDrawer }))
);

type FilterMode = 'all' | 'dev' | 'design' | 'va';

export default function App() {
  const {
    data,
    storageWarning,
    updateProfile,
    updateCaseStudy,
    addCaseStudy,
    deleteCaseStudy,
    updateTestimonial,
    addTestimonial,
    deleteTestimonial,
    resetToDefaults,
  } = usePortfolioData();

  const [filter, setFilter] = useState<FilterMode>('all');
  const [selectedStudyId, setSelectedStudyId] = useState<string | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<EditorTab>('profile');
  const [editorProjectId, setEditorProjectId] = useState<string | null>(null);
  const [portraitError, setPortraitError] = useState(false);
  const [footerLogoError, setFooterLogoError] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
    }
    toastTimer.current = window.setTimeout(() => setToast(null), 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const counts = useMemo(() => {
    const dev = data.caseStudies.filter((c) => c.discipline === 'dev').length;
    const design = data.caseStudies.filter((c) => c.discipline === 'design').length;
    const va = data.caseStudies.filter((c) => c.discipline === 'va').length;
    return { all: data.caseStudies.length, dev, design, va };
  }, [data.caseStudies]);

  const filteredStudies = useMemo(() => {
    if (filter === 'all') return data.caseStudies;
    return data.caseStudies.filter((item) => item.discipline === filter);
  }, [data.caseStudies, filter]);

  const selectedStudy = useMemo(
    () => data.caseStudies.find((item) => item.id === selectedStudyId) ?? null,
    [data.caseStudies, selectedStudyId]
  );

  const openEditor = (tab: EditorTab, projectId?: string) => {
    setSelectedStudyId(null);
    setEditorTab(tab);
    setEditorProjectId(projectId ?? null);
    setEditorOpen(true);
  };

  return (
    <div id="top" className="min-h-screen bg-[#0B0F17] text-slate-100">
      <Navbar brandName={data.profile.brandName} />

      <main>
        {/* Hero Split */}
        <section className="mx-auto max-w-6xl px-6 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between py-2 lg:py-4">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-400">
                  <span className="text-blue-400 font-medium">{data.profile.roleTitle}</span>
                  <span aria-hidden="true">·</span>
                  <span>{data.profile.availabilityText}</span>
                </div>

                <h1 className="mt-6 font-display text-[clamp(2.35rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-slate-50 text-balance">
                  {data.profile.heroHeadline}{' '}
                  <span className="font-editorial font-normal italic text-slate-300">
                    {data.profile.heroHighlight}
                  </span>
                </h1>

                <p className="mt-6 max-w-xl text-base sm:text-[17px] leading-relaxed text-slate-400">
                  {data.profile.heroLead}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href="#work"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] px-6 py-3 text-sm font-medium text-white hover:bg-[#2546A8] transition-colors duration-150 whitespace-nowrap"
                  >
                    Explore Selected Work
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-slate-400/22 px-6 py-3 text-sm font-medium text-slate-200 hover:bg-slate-800/55 hover:border-slate-300/35 transition-colors duration-150 whitespace-nowrap"
                  >
                    Get in Touch
                  </a>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-slate-400/14 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-400">
                <span>Frontend &amp; React</span>
                <span aria-hidden="true">·</span>
                <span>Backend &amp; APIs</span>
                <span aria-hidden="true">·</span>
                <span>Mobile Apps</span>
                <span aria-hidden="true">·</span>
                <span>WordPress</span>
                <span aria-hidden="true">·</span>
                <span>Graphic Design</span>
                <span aria-hidden="true">·</span>
                <span>Google Forms &amp; Data Cleaning</span>
                <span aria-hidden="true">·</span>
                <span>Virtual Assistant</span>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-stretch">
              <div className="relative w-full max-w-[300px] sm:max-w-[320px] md:max-w-[340px] lg:max-w-none overflow-hidden rounded-2xl border border-slate-400/16 bg-[#111827] aspect-[4/5] max-h-[385px] sm:max-h-[405px] md:max-h-[420px] lg:max-h-none lg:aspect-auto lg:min-h-[490px]">
                {!portraitError ? (
                  <img
                    src={data.profile.portraitUrl}
                    alt={`${data.profile.brandName} studio portrait`}
                    width={800}
                    height={1067}
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#162033] to-[#0B0F17] p-8 text-center">
                    <span className="font-display text-3xl font-bold text-slate-100">
                      {data.profile.brandName}
                    </span>
                    <span className="mt-2 text-sm text-slate-400">
                      {data.profile.roleTitle}
                    </span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0F17]/75 via-[#0B0F17]/20 to-transparent"
                />
                <div className="absolute inset-x-5 bottom-4 flex items-center justify-between text-xs text-slate-200/95">
                  <span className="font-medium">{data.profile.brandName}</span>
                  <span className="text-slate-300/90">{data.profile.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Proof & Metrics Strip */}
          <div className="mt-14 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 border-y border-slate-400/14 divide-y lg:divide-y-0 lg:divide-x divide-slate-400/14">
            {data.profile.metrics.map((metric, idx) => (
              <div
                key={idx}
                className={`py-7 ${
                  idx % 2 === 1 ? 'pl-6 lg:pl-8' : 'pr-6 lg:pr-8'
                } ${idx > 0 ? 'lg:pl-8' : ''} ${idx < 3 ? 'lg:pr-8' : ''}`}
              >
                <div className="font-mono-num text-3xl sm:text-4xl font-medium tracking-tight text-slate-50">
                  {metric.value}
                </div>
                <div className="mt-2 text-sm font-medium text-slate-200">{metric.label}</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{metric.context}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Services Section */}
        <section
          id="services"
          className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-8 lg:py-24 scroll-mt-16"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-slate-400/14">
            <div>
              <p className="text-sm font-medium text-blue-400">Core Capabilities</p>
              <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 text-balance">
                Engineering first, supported by design &amp; operations
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-slate-400">
              End-to-end frontend, backend, mobile app, and WordPress development alongside
              graphic design and reliable virtual assistant support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-b border-slate-400/14">
            {data.services
              .filter((s) => s.discipline === 'dev')
              .map((service, idx, arr) => (
                <article
                  key={service.id}
                  className={`py-8 sm:py-9 flex flex-col justify-between gap-5 border-b border-slate-400/14 ${
                    idx % 2 === 1 ? 'md:pl-10 md:border-l' : 'md:pr-10'
                  } ${idx >= arr.length - 2 ? 'md:border-b-0' : ''} last:border-b-0`}
                >
                  <div>
                    <div className="flex items-center gap-3 text-xs text-slate-400">
                      <span className="font-mono-num text-blue-400">{service.index}.</span>
                      <span>Web &amp; Mobile Development</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold tracking-tight text-slate-50">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400 max-w-lg">
                      {service.description}
                    </p>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {service.tools.join('  ·  ')}
                  </p>
                </article>
              ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-b border-slate-400/14">
            {data.services
              .filter((s) => s.discipline !== 'dev')
              .map((service, idx) => (
                <article
                  key={service.id}
                  className={`py-8 sm:py-9 flex flex-col justify-between gap-5 border-b md:border-b-0 last:border-b-0 border-slate-400/14 ${
                    idx === 0
                      ? 'md:pr-8'
                      : idx === 1
                        ? 'md:px-8 md:border-l'
                        : 'md:pl-8 md:border-l'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3 text-xs text-slate-400">
                      <span className="font-mono-num text-blue-400">{service.index}.</span>
                      <span>
                        {service.discipline === 'design' ? 'Graphic Design' : 'Virtual Assistant'}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-slate-50">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {service.description}
                    </p>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {service.tools.join('  ·  ')}
                  </p>
                </article>
              ))}
          </div>
        </section>

        {/* Filterable Selected Work */}
        <section
          id="work"
          className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:px-8 lg:py-24 scroll-mt-16"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-sm font-medium text-blue-400">Selected Case Studies</p>
              <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 text-balance">
                Web, mobile, WordPress, design &amp; VA work
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter projects by discipline"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-[#111827] p-1 border border-slate-400/14 self-start md:self-auto"
            >
              {(
                [
                  { id: 'all', label: `All (${counts.all})` },
                  { id: 'dev', label: `Development (${counts.dev})` },
                  { id: 'design', label: `Design (${counts.design})` },
                  { id: 'va', label: `VA (${counts.va})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={filter === tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-md px-3 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    filter === tab.id
                      ? 'bg-[#1E3A8A] text-white'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredStudies.map((study) => (
              <article
                key={study.id}
                onClick={() => setSelectedStudyId(study.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedStudyId(study.id);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Open case study for ${study.title}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-400/14 bg-[#111827] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/35 cursor-pointer"
              >
                <div className="overflow-hidden border-b border-slate-400/12">
                  <div className="transition-transform duration-300 group-hover:scale-[1.02]">
                    <ProjectMockup study={study} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                      <span>{study.categoryLabel}</span>
                      <span className="font-mono-num shrink-0">{study.year}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-xl sm:text-2xl font-semibold tracking-tight text-slate-50 group-hover:text-white transition-colors">
                      {study.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{study.tagline}</p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-400/12 flex items-center justify-between gap-4">
                    <span className="text-xs text-slate-300 truncate">
                      {study.outcomes[0]
                        ? `${study.outcomes[0].value} · ${study.outcomes[0].label}`
                        : study.role}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 group-hover:text-blue-300 whitespace-nowrap shrink-0">
                      Read Case Study
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredStudies.length === 0 && (
            <div className="mt-10 rounded-2xl border border-slate-400/14 bg-[#111827] px-6 py-14 text-center">
              <p className="text-sm text-slate-300">No projects in this category yet.</p>
              <button
                type="button"
                onClick={() => openEditor('projects')}
                className="mt-4 rounded-lg bg-[#1E3A8A] px-4 py-2 text-xs font-medium text-white hover:bg-[#2546A8] transition-colors"
              >
                Add a Project
              </button>
            </div>
          )}
        </section>

        {/* Testimonials Section */}
        <section
          id="testimonials"
          className="border-t border-slate-400/14 py-16 sm:py-20 lg:py-24 scroll-mt-16"
        >
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-blue-400">Client Feedback</p>
              <h2 className="mt-2.5 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 text-balance">
                Trusted by founders and operations leads
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
              {data.testimonials.map((item) => (
                <figure
                  key={item.id}
                  className="flex flex-col justify-between border-t border-slate-400/20 pt-6"
                >
                  <blockquote className="font-editorial text-lg leading-relaxed text-slate-200">
                    “{item.quote}”
                  </blockquote>

                  <figcaption className="mt-7 space-y-1">
                    <div className="text-sm font-semibold text-slate-100">{item.author}</div>
                    <div className="text-xs text-slate-400">
                      {item.role} · {item.organization}
                    </div>
                    {item.outcome && (
                      <div className="pt-2 text-xs font-medium text-blue-400">{item.outcome}</div>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* About & Validated Contact Section */}
        <ContactSection profile={data.profile} onNotify={showToast} />
      </main>

      <footer className="border-t border-slate-400/14 bg-[#080B12]">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-6 py-8 lg:px-8">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-xs text-slate-400">
            {!footerLogoError ? (
              <img
                src="/assets/aistudio/obatech_logo.webp"
                alt={data.profile.brandName}
                width={200}
                height={166}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setFooterLogoError(true)}
                className="h-10 w-auto bg-transparent object-contain"
              />
            ) : (
              <span className="font-medium text-slate-200">{data.profile.brandName}</span>
            )}
            <span aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()} All rights reserved</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <a href="#services" className="hover:text-slate-100 transition-colors whitespace-nowrap">
              Services
            </a>
            <a href="#work" className="hover:text-slate-100 transition-colors whitespace-nowrap">
              Work
            </a>
            <a href="#contact" className="hover:text-slate-100 transition-colors whitespace-nowrap">
              Contact
            </a>
            <button
              type="button"
              onClick={() => openEditor('profile')}
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-blue-400 transition-colors whitespace-nowrap"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Customize Portfolio
            </button>
          </div>
        </div>
      </footer>

      {selectedStudy && (
        <Suspense fallback={null}>
          <CaseStudyDrawer
            study={selectedStudy}
            allStudies={data.caseStudies}
            onClose={() => setSelectedStudyId(null)}
            onSelectStudy={(id) => setSelectedStudyId(id)}
            onEditStudy={(id) => openEditor('projects', id)}
          />
        </Suspense>
      )}

      {editorOpen && (
        <Suspense fallback={null}>
          <CustomizeDrawer
            isOpen={editorOpen}
            initialTab={editorTab}
            initialProjectId={editorProjectId}
            data={data}
            storageWarning={storageWarning}
            onClose={() => setEditorOpen(false)}
            onUpdateProfile={updateProfile}
            onUpdateCaseStudy={updateCaseStudy}
            onAddCaseStudy={addCaseStudy}
            onDeleteCaseStudy={deleteCaseStudy}
            onUpdateTestimonial={updateTestimonial}
            onAddTestimonial={addTestimonial}
            onDeleteTestimonial={deleteTestimonial}
            onResetDefaults={resetToDefaults}
            onNotify={showToast}
          />
        </Suspense>
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-lg border border-blue-400/30 bg-[#162033] px-4 py-2.5 text-xs font-medium text-slate-100 shadow-lg animate-toast-up whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
