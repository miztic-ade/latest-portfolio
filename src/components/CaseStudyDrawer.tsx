import { ArrowLeft, ArrowRight, ArrowUpRight, Pencil, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { CaseStudy } from '../types/portfolio';
import { ProjectMockup } from './ProjectMockup';

interface CaseStudyDrawerProps {
  study: CaseStudy | null;
  allStudies: CaseStudy[];
  onClose: () => void;
  onSelectStudy: (id: string) => void;
  onEditStudy: (id: string) => void;
}

export function CaseStudyDrawer({
  study,
  allStudies,
  onClose,
  onSelectStudy,
  onEditStudy,
}: CaseStudyDrawerProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!study) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [study, onClose]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [study?.id]);

  if (!study) return null;

  const currentIndex = allStudies.findIndex((item) => item.id === study.id);
  const prevStudy =
    allStudies.length > 1
      ? allStudies[(currentIndex - 1 + allStudies.length) % allStudies.length]
      : null;
  const nextStudy =
    allStudies.length > 1 ? allStudies[(currentIndex + 1) % allStudies.length] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#05080F]/75 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full max-w-3xl flex-col bg-[#0F1623] border-l border-slate-400/15 animate-drawer-in">
        <div className="flex items-center justify-between gap-4 border-b border-slate-400/14 px-6 py-4 sm:px-8 shrink-0">
          <div className="flex items-center gap-2 text-xs text-slate-400 truncate">
            <span className="font-mono-num text-slate-300">
              {String(currentIndex + 1).padStart(2, '0')} /{' '}
              {String(allStudies.length).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">
              {study.discipline === 'dev'
                ? 'Web Development'
                : study.discipline === 'design'
                  ? 'Graphic Design'
                  : 'Virtual Assistant'}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onEditStudy(study.id)}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-400/20 px-3.5 text-xs font-medium text-slate-200 hover:bg-slate-800/70 transition-colors whitespace-nowrap shrink-0"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Edit Details
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-400/20 text-slate-200 hover:bg-slate-800/70 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-8 sm:px-8 sm:py-10">
          <div className="space-y-2">
            <p className="text-sm text-blue-400 font-medium">{study.categoryLabel}</p>
            <h2
              id="case-study-drawer-title"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 text-balance"
            >
              {study.title}
            </h2>
            <p className="pt-1 text-base text-slate-300 leading-relaxed max-w-2xl">
              {study.summary}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-y border-slate-400/14 py-4 text-sm text-slate-400">
            <span>
              <strong className="font-medium text-slate-200">Client:</strong> {study.client}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="font-medium text-slate-200">Role:</strong> {study.role}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="font-medium text-slate-200">Timeline:</strong> {study.duration}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num text-slate-300">{study.year}</span>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-400/14">
            <ProjectMockup study={study} />
          </div>

          {study.outcomes.length > 0 && (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-b border-slate-400/14 pb-8">
              {study.outcomes.map((outcome, idx) => (
                <div key={idx}>
                  <div className="font-mono-num text-2xl sm:text-3xl font-medium tracking-tight text-slate-50">
                    {outcome.value}
                  </div>
                  <p className="mt-1.5 text-sm text-slate-400 leading-snug">{outcome.label}</p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 space-y-8">
            <section>
              <h3 className="font-display text-lg font-semibold text-slate-100">
                The Challenge
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-slate-300 max-w-2xl">
                {study.challenge}
              </p>
            </section>

            <section>
              <h3 className="font-display text-lg font-semibold text-slate-100">
                Process &amp; Execution
              </h3>
              <ol className="mt-4 divide-y divide-slate-400/12 border-t border-b border-slate-400/12">
                {study.approach.map((step, i) => (
                  <li key={i} className="flex gap-4 py-4 text-[15px] leading-relaxed">
                    <span className="font-mono-num text-xs text-blue-400 pt-1 shrink-0">
                      {String(i + 1).padStart(2, '0')}.
                    </span>
                    <span className="text-slate-300">{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
              <section>
                <h3 className="font-display text-base font-semibold text-slate-100">
                  Key Deliverables
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {study.deliverables.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 rounded-full bg-blue-400 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="font-display text-base font-semibold text-slate-100">
                  Tools &amp; Methods
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {study.tools.join('  ·  ')}
                </p>

                {study.externalUrl && (
                  <a
                    href={study.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    Open Live Reference
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </section>
            </div>
          </div>

          <div className="mt-10 rounded-xl bg-[#111827] border border-slate-400/14 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="font-display text-base font-semibold text-slate-100">
                Need similar support for your team?
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Available for full-time opportunities and project retainers.
              </p>
            </div>
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-lg bg-[#1E3A8A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#2546A8] transition-colors whitespace-nowrap shrink-0"
            >
              Start a Conversation
            </a>
          </div>
        </div>

        {(prevStudy || nextStudy) && (
          <div className="flex items-center justify-between gap-4 border-t border-slate-400/14 bg-[#0B0F17] px-6 py-4 sm:px-8 shrink-0">
            {prevStudy ? (
              <button
                type="button"
                onClick={() => onSelectStudy(prevStudy.id)}
                className="group flex items-center gap-2.5 text-left text-sm text-slate-400 hover:text-slate-100 transition-colors min-w-0"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="text-[11px] text-slate-500">Previous</div>
                  <div className="font-medium text-slate-200 truncate">{prevStudy.title}</div>
                </div>
              </button>
            ) : (
              <span />
            )}

            {nextStudy && (
              <button
                type="button"
                onClick={() => onSelectStudy(nextStudy.id)}
                className="group flex items-center gap-2.5 text-right text-sm text-slate-400 hover:text-slate-100 transition-colors min-w-0"
              >
                <div className="min-w-0">
                  <div className="text-[11px] text-slate-500">Next</div>
                  <div className="font-medium text-slate-200 truncate">{nextStudy.title}</div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
