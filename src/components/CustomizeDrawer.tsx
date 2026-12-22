import { ImagePlus, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { type ChangeEvent, useEffect, useState } from 'react';
import type {
  CaseStudy,
  Discipline,
  MockupVariant,
  PortfolioData,
  ProfileData,
  Testimonial,
} from '../types/portfolio';

export type EditorTab = 'profile' | 'projects' | 'testimonials';

interface CustomizeDrawerProps {
  isOpen: boolean;
  initialTab: EditorTab;
  initialProjectId?: string | null;
  data: PortfolioData;
  storageWarning: string | null;
  onClose: () => void;
  onUpdateProfile: (patch: Partial<ProfileData>) => void;
  onUpdateCaseStudy: (id: string, patch: Partial<CaseStudy>) => void;
  onAddCaseStudy: (study: CaseStudy) => void;
  onDeleteCaseStudy: (id: string) => void;
  onUpdateTestimonial: (id: string, patch: Partial<Testimonial>) => void;
  onAddTestimonial: (testimonial: Testimonial) => void;
  onDeleteTestimonial: (id: string) => void;
  onResetDefaults: () => void;
  onNotify: (message: string) => void;
}

const INPUT_CLASS =
  'w-full rounded-lg border border-slate-400/20 bg-[#0B0F17] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-400 focus:outline-none transition-colors';

const LABEL_CLASS = 'block text-xs font-medium text-slate-400 mb-1.5';

export function CustomizeDrawer({
  isOpen,
  initialTab,
  initialProjectId,
  data,
  storageWarning,
  onClose,
  onUpdateProfile,
  onUpdateCaseStudy,
  onAddCaseStudy,
  onDeleteCaseStudy,
  onUpdateTestimonial,
  onAddTestimonial,
  onDeleteTestimonial,
  onResetDefaults,
  onNotify,
}: CustomizeDrawerProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>(initialTab);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    initialProjectId ?? data.caseStudies[0]?.id ?? ''
  );
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmDeleteProject, setConfirmDeleteProject] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setActiveTab(initialTab);
    if (initialProjectId) {
      setSelectedProjectId(initialProjectId);
    } else if (!data.caseStudies.some((c) => c.id === selectedProjectId)) {
      setSelectedProjectId(data.caseStudies[0]?.id ?? '');
    }
    setConfirmReset(false);
    setConfirmDeleteProject(false);
    // Only reset editor state when the drawer opens or its requested target changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialTab, initialProjectId]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentProject =
    data.caseStudies.find((c) => c.id === selectedProjectId) ?? data.caseStudies[0];

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !currentProject) return;
    if (file.size > 2.5 * 1024 * 1024) {
      onNotify('Please pick an image smaller than 2.5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateCaseStudy(currentProject.id, { customImageUrl: reader.result });
        onNotify('Project preview image updated.');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleAddProject = () => {
    const id = `project-${Date.now()}`;
    const newStudy: CaseStudy = {
      id,
      title: 'New Client Project',
      client: 'Client Name',
      industry: 'Industry',
      discipline: 'dev',
      categoryLabel: 'Full-Stack Web Development',
      year: String(new Date().getFullYear()),
      duration: '4 Weeks',
      role: 'Full-Stack Developer',
      tagline: 'Short one-line description of what you built or managed.',
      summary: 'Summarize the goal, scope, and result in two concise sentences.',
      challenge: 'Describe the problem or bottleneck the client faced.',
      approach: [
        'Describe your first discovery or planning step.',
        'Describe how you executed the deliverable.',
      ],
      deliverables: ['Primary Deliverable', 'Secondary Deliverable'],
      tools: ['React', 'Node.js', 'WordPress'],
      outcomes: [
        { value: '+25%', label: 'Key improvement achieved' },
        { value: '100%', label: 'Delivered on schedule' },
      ],
      mockupVariant: 'fullstack-app',
      externalUrl: '',
    };
    onAddCaseStudy(newStudy);
    setSelectedProjectId(id);
    onNotify('Added a new project ready for editing.');
  };

  const handleAddTestimonial = () => {
    const newItem: Testimonial = {
      id: `testimonial-${Date.now()}`,
      quote: 'Clear communication, reliable turnaround, and thoughtful attention to detail.',
      author: 'Client Full Name',
      role: 'Role Title',
      organization: 'Company Name',
      discipline: 'design',
      outcome: 'Delivered ahead of schedule',
    };
    onAddTestimonial(newItem);
    onNotify('Added a new testimonial card.');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-drawer-title"
    >
      <div
        className="fixed inset-0 bg-[#05080F]/75 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-[#0F1623] border-l border-slate-400/15 animate-drawer-in">
        <div className="flex items-center justify-between gap-4 border-b border-slate-400/14 px-6 py-4 shrink-0">
          <div>
            <h2
              id="customize-drawer-title"
              className="font-display text-lg font-semibold text-slate-50"
            >
              Customize Portfolio
            </h2>
            <p className="text-xs text-slate-400">
              Updates save automatically in your browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-400/20 text-slate-200 hover:bg-slate-800/70 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-4 border-b border-slate-400/14 px-6 py-3 shrink-0">
          <div className="flex items-center gap-1 rounded-lg bg-[#0B0F17] p-1 border border-slate-400/12">
            {(
              [
                { id: 'profile', label: 'Profile' },
                { id: 'projects', label: `Projects (${data.caseStudies.length})` },
                { id: 'testimonials', label: `Reviews (${data.testimonials.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-[#1E3A8A] text-white'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Samples
            </button>
          ) : (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onResetDefaults();
                  setConfirmReset(false);
                  onNotify('Restored default OBATech sample content.');
                }}
                className="rounded-md bg-rose-600/90 px-2.5 py-1 text-xs font-medium text-white hover:bg-rose-500 transition-colors whitespace-nowrap"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-xs text-slate-400 hover:text-slate-200"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {storageWarning && (
          <div className="mx-6 mt-4 rounded-lg border border-amber-400/30 bg-amber-950/30 px-4 py-2.5 text-xs text-amber-200">
            {storageWarning}
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {activeTab === 'profile' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS} htmlFor="edit-brand">
                    Brand or Full Name
                  </label>
                  <input
                    id="edit-brand"
                    className={INPUT_CLASS}
                    value={data.profile.brandName}
                    onChange={(e) => onUpdateProfile({ brandName: e.target.value })}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS} htmlFor="edit-role">
                    Role Title
                  </label>
                  <input
                    id="edit-role"
                    className={INPUT_CLASS}
                    value={data.profile.roleTitle}
                    onChange={(e) => onUpdateProfile({ roleTitle: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={LABEL_CLASS} htmlFor="edit-email">
                    Contact Email
                  </label>
                  <input
                    id="edit-email"
                    type="email"
                    className={INPUT_CLASS}
                    value={data.profile.email}
                    onChange={(e) => onUpdateProfile({ email: e.target.value })}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS} htmlFor="edit-phone">
                    Phone or WhatsApp (Optional)
                  </label>
                  <input
                    id="edit-phone"
                    className={INPUT_CLASS}
                    placeholder="+234 ..."
                    value={data.profile.phone}
                    onChange={(e) => onUpdateProfile({ phone: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className={LABEL_CLASS} htmlFor="edit-availability">
                  Availability Line
                </label>
                <input
                  id="edit-availability"
                  className={INPUT_CLASS}
                  value={data.profile.availabilityText}
                  onChange={(e) => onUpdateProfile({ availabilityText: e.target.value })}
                />
              </div>

              <div>
                <label className={LABEL_CLASS} htmlFor="edit-lead">
                  Hero Summary
                </label>
                <textarea
                  id="edit-lead"
                  rows={3}
                  className={INPUT_CLASS}
                  value={data.profile.heroLead}
                  onChange={(e) => onUpdateProfile({ heroLead: e.target.value })}
                />
              </div>

              <div>
                <label className={LABEL_CLASS} htmlFor="edit-bio">
                  About Bio
                </label>
                <textarea
                  id="edit-bio"
                  rows={4}
                  className={INPUT_CLASS}
                  value={data.profile.aboutBio}
                  onChange={(e) => onUpdateProfile({ aboutBio: e.target.value })}
                />
              </div>

              <div className="border-t border-slate-400/14 pt-5 space-y-4">
                <h3 className="text-sm font-semibold text-slate-200">Social &amp; Resume Links</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={LABEL_CLASS} htmlFor="edit-linkedin">
                      LinkedIn URL
                    </label>
                    <input
                      id="edit-linkedin"
                      className={INPUT_CLASS}
                      value={data.profile.linkedinUrl}
                      onChange={(e) => onUpdateProfile({ linkedinUrl: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS} htmlFor="edit-behance">
                      GitHub / Behance URL
                    </label>
                    <input
                      id="edit-behance"
                      className={INPUT_CLASS}
                      value={data.profile.behanceUrl}
                      onChange={(e) => onUpdateProfile({ behanceUrl: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS} htmlFor="edit-instagram">
                      Instagram URL
                    </label>
                    <input
                      id="edit-instagram"
                      className={INPUT_CLASS}
                      value={data.profile.instagramUrl}
                      onChange={(e) => onUpdateProfile({ instagramUrl: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS} htmlFor="edit-resume">
                      Resume PDF URL (Optional)
                    </label>
                    <input
                      id="edit-resume"
                      className={INPUT_CLASS}
                      placeholder="https://..."
                      value={data.profile.resumeUrl}
                      onChange={(e) => onUpdateProfile({ resumeUrl: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {data.caseStudies.map((study) => (
                    <button
                      key={study.id}
                      type="button"
                      onClick={() => {
                        setSelectedProjectId(study.id);
                        setConfirmDeleteProject(false);
                      }}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors border ${
                        currentProject?.id === study.id
                          ? 'bg-[#1E3A8A] border-blue-400/40 text-white'
                          : 'bg-[#0B0F17] border-slate-400/15 text-slate-300 hover:text-white'
                      }`}
                    >
                      {study.title}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleAddProject}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 px-3 py-1.5 text-xs font-medium text-slate-100 hover:bg-slate-800/70 transition-colors whitespace-nowrap"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  Add Project
                </button>
              </div>

              {currentProject && (
                <div className="space-y-4 border-t border-slate-400/14 pt-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={LABEL_CLASS}>Project Title</label>
                      <input
                        className={INPUT_CLASS}
                        value={currentProject.title}
                        onChange={(e) =>
                          onUpdateCaseStudy(currentProject.id, { title: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Client Name</label>
                      <input
                        className={INPUT_CLASS}
                        value={currentProject.client}
                        onChange={(e) =>
                          onUpdateCaseStudy(currentProject.id, { client: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className={LABEL_CLASS}>Discipline</label>
                      <select
                        className={INPUT_CLASS}
                        value={currentProject.discipline}
                        onChange={(e) =>
                          onUpdateCaseStudy(currentProject.id, {
                            discipline: e.target.value as Discipline,
                          })
                        }
                      >
                        <option value="dev">Web Development</option>
                        <option value="design">Graphic Design</option>
                        <option value="va">Virtual Assistant</option>
                      </select>
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Year</label>
                      <input
                        className={INPUT_CLASS}
                        value={currentProject.year}
                        onChange={(e) =>
                          onUpdateCaseStudy(currentProject.id, { year: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Mockup Style</label>
                      <select
                        className={INPUT_CLASS}
                        value={currentProject.mockupVariant}
                        onChange={(e) =>
                          onUpdateCaseStudy(currentProject.id, {
                            mockupVariant: e.target.value as MockupVariant,
                          })
                        }
                      >
                        <option value="fullstack-app">Full-Stack Web App</option>
                        <option value="backend-api">Backend &amp; REST API</option>
                        <option value="wordpress-site">WordPress Website</option>
                        <option value="mobile-app">Mobile App Development</option>
                        <option value="brand-identity">Brand Identity Board</option>
                        <option value="print-poster">Print &amp; Poster Spread</option>
                        <option value="inbox-calendar">Inbox &amp; Calendar Ops</option>
                        <option value="data-research">Data &amp; Research Sheet</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={LABEL_CLASS}>Category Label</label>
                      <input
                        className={INPUT_CLASS}
                        value={currentProject.categoryLabel}
                        onChange={(e) =>
                          onUpdateCaseStudy(currentProject.id, { categoryLabel: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Your Role &amp; Duration</label>
                      <input
                        className={INPUT_CLASS}
                        value={currentProject.role}
                        onChange={(e) =>
                          onUpdateCaseStudy(currentProject.id, { role: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>Short Tagline (Shown on Card)</label>
                    <input
                      className={INPUT_CLASS}
                      value={currentProject.tagline}
                      onChange={(e) =>
                        onUpdateCaseStudy(currentProject.id, { tagline: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>Project Summary</label>
                    <textarea
                      rows={2}
                      className={INPUT_CLASS}
                      value={currentProject.summary}
                      onChange={(e) =>
                        onUpdateCaseStudy(currentProject.id, { summary: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>Challenge</label>
                    <textarea
                      rows={2}
                      className={INPUT_CLASS}
                      value={currentProject.challenge}
                      onChange={(e) =>
                        onUpdateCaseStudy(currentProject.id, { challenge: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>
                      Process Steps (One step per line)
                    </label>
                    <textarea
                      rows={3}
                      className={INPUT_CLASS}
                      value={currentProject.approach.join('\n')}
                      onChange={(e) =>
                        onUpdateCaseStudy(currentProject.id, {
                          approach: e.target.value.split('\n').filter((line) => line.trim() !== ''),
                        })
                      }
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={LABEL_CLASS}>
                        Deliverables (One per line)
                      </label>
                      <textarea
                        rows={3}
                        className={INPUT_CLASS}
                        value={currentProject.deliverables.join('\n')}
                        onChange={(e) =>
                          onUpdateCaseStudy(currentProject.id, {
                            deliverables: e.target.value
                              .split('\n')
                              .filter((line) => line.trim() !== ''),
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>
                        Tools Used (Comma-separated)
                      </label>
                      <textarea
                        rows={3}
                        className={INPUT_CLASS}
                        value={currentProject.tools.join(', ')}
                        onChange={(e) =>
                          onUpdateCaseStudy(currentProject.id, {
                            tools: e.target.value
                              .split(',')
                              .map((t) => t.trim())
                              .filter(Boolean),
                          })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>External Project Link (Optional)</label>
                    <input
                      className={INPUT_CLASS}
                      placeholder="https://behance.net/..."
                      value={currentProject.externalUrl ?? ''}
                      onChange={(e) =>
                        onUpdateCaseStudy(currentProject.id, { externalUrl: e.target.value })
                      }
                    />
                  </div>

                  <div className="rounded-xl border border-slate-400/14 bg-[#0B0F17] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <div className="text-xs font-medium text-slate-200">
                        Custom Project Screenshot
                      </div>
                      <p className="mt-0.5 text-xs text-slate-400">
                        Replace the built-in mockup with your own image (PNG/JPG, max 2.5 MB).
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-400/20 px-3 py-2 text-xs font-medium text-slate-100 hover:bg-slate-800/70 transition-colors">
                        <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                        Upload Image
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={handleImageUpload}
                        />
                      </label>
                      {currentProject.customImageUrl && (
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateCaseStudy(currentProject.id, { customImageUrl: undefined });
                            onNotify('Reverted to built-in editorial mockup.');
                          }}
                          className="text-xs text-slate-400 hover:text-slate-100 px-2 py-1"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>

                  {data.caseStudies.length > 1 && (
                    <div className="pt-2 flex justify-end">
                      {!confirmDeleteProject ? (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteProject(true)}
                          className="inline-flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Delete Project
                        </button>
                      ) : (
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-slate-400">Delete this project?</span>
                          <button
                            type="button"
                            onClick={() => {
                              const remaining = data.caseStudies.filter(
                                (c) => c.id !== currentProject.id
                              );
                              onDeleteCaseStudy(currentProject.id);
                              setSelectedProjectId(remaining[0]?.id ?? '');
                              setConfirmDeleteProject(false);
                              onNotify('Project removed.');
                            }}
                            className="rounded-md bg-rose-600/90 px-3 py-1 text-xs font-medium text-white hover:bg-rose-500 transition-colors"
                          >
                            Confirm Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteProject(false)}
                            className="text-xs text-slate-400 hover:text-slate-200"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'testimonials' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-400">
                  Update client feedback as new reviews come in.
                </p>
                <button
                  type="button"
                  onClick={handleAddTestimonial}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 px-3 py-1.5 text-xs font-medium text-slate-100 hover:bg-slate-800/70 transition-colors whitespace-nowrap"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  Add Review
                </button>
              </div>

              {data.testimonials.map((t, index) => (
                <div
                  key={t.id}
                  className="space-y-3 rounded-xl border border-slate-400/14 bg-[#0B0F17]/60 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-num text-xs text-slate-400">
                      Review {String(index + 1).padStart(2, '0')}
                    </span>
                    {data.testimonials.length > 1 && (
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteTestimonial(t.id);
                          onNotify('Review removed.');
                        }}
                        className="inline-flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Remove
                      </button>
                    )}
                  </div>
                  <textarea
                    rows={3}
                    className={INPUT_CLASS}
                    value={t.quote}
                    onChange={(e) => onUpdateTestimonial(t.id, { quote: e.target.value })}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      className={INPUT_CLASS}
                      placeholder="Client name"
                      value={t.author}
                      onChange={(e) => onUpdateTestimonial(t.id, { author: e.target.value })}
                    />
                    <input
                      className={INPUT_CLASS}
                      placeholder="Role"
                      value={t.role}
                      onChange={(e) => onUpdateTestimonial(t.id, { role: e.target.value })}
                    />
                    <input
                      className={INPUT_CLASS}
                      placeholder="Company"
                      value={t.organization}
                      onChange={(e) =>
                        onUpdateTestimonial(t.id, { organization: e.target.value })
                      }
                    />
                  </div>
                  <input
                    className={INPUT_CLASS}
                    placeholder="Concrete outcome (e.g., 14 hours saved weekly)"
                    value={t.outcome}
                    onChange={(e) => onUpdateTestimonial(t.id, { outcome: e.target.value })}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-slate-400/14 bg-[#0B0F17] px-6 py-4 flex items-center justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#1E3A8A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#2546A8] transition-colors"
          >
            Done Editing
          </button>
        </div>
      </div>
    </div>
  );
}
