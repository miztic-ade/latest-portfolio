import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Mail,
  Send,
} from 'lucide-react';
import { type FormEvent, useState } from 'react';
import type { ProfileData } from '../types/portfolio';

interface ContactSectionProps {
  profile: ProfileData;
  onNotify: (message: string) => void;
}

interface FormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const TOPICS = [
  'Full-Stack Web Development',
  'Frontend & React Engineering',
  'Backend & API Development',
  'Mobile App Development',
  'WordPress Website & WooCommerce',
  'Brand Identity & Print Design',
  'Google Forms & Data Cleaning',
  'Virtual Assistant & Admin Support',
  'Full-Time Role Inquiry',
];

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.topic.trim()) {
    errors.topic = 'Please choose an inquiry type.';
  }
  if (values.message.trim().length < 20) {
    errors.message = 'Share a few details about your project or role (20+ characters).';
  }
  return errors;
}

export function ContactSection({ profile, onNotify }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    topic: TOPICS[0],
    message: '',
  });
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);

  const errors = validate(form);

  const handleField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleBlur = (key: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, topic: true, message: true });
    if (Object.keys(errors).length > 0) return;
    setSubmitted({ ...form });
    onNotify('Inquiry validated and ready to send.');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      onNotify(`Copied ${profile.email}`);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      onNotify(`Email: ${profile.email}`);
    }
  };

  const buildMailtoHref = (payload: FormState) => {
    const subject = encodeURIComponent(`[${profile.brandName} Inquiry] ${payload.topic}`);
    const body = encodeURIComponent(
      `Hi ${profile.brandName},\n\nName: ${payload.name}\nEmail: ${payload.email}\nTopic: ${payload.topic}\n\n${payload.message}\n`
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const directLinks = [
    profile.linkedinUrl ? { label: 'LinkedIn', href: profile.linkedinUrl } : null,
    profile.behanceUrl
      ? {
          label: profile.behanceUrl.toLowerCase().includes('github') ? 'GitHub' : 'Behance',
          href: profile.behanceUrl,
        }
      : null,
    profile.instagramUrl ? { label: 'Instagram', href: profile.instagramUrl } : null,
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <section
      id="about"
      className="border-t border-slate-400/14 py-20 sm:py-24 lg:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-blue-400">About &amp; Contact</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-50 text-balance leading-[1.14]">
                {profile.aboutHeading}
              </h2>
            </div>

            <p className="text-[15px] leading-relaxed text-slate-300">{profile.aboutBio}</p>
            <p className="text-[15px] leading-relaxed text-slate-400">
              {profile.aboutPhilosophy}
            </p>

            <div className="border-t border-slate-400/14 pt-6 space-y-4">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-400">
                <span className="text-slate-200 font-medium">{profile.location}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.timezone}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-400/20 bg-[#111827] px-4 py-2.5 text-sm font-medium text-slate-100 hover:border-blue-400/50 transition-colors"
                >
                  <Mail className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />
                  <span className="truncate max-w-[220px]">{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-400/20 px-3.5 py-2.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 transition-colors whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {profile.phone && (
                <p className="font-mono-num text-sm text-slate-300">
                  Direct / WhatsApp: {profile.phone}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
                {directLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-slate-300 hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
                {profile.resumeUrl && (
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    Resume PDF
                  </a>
                )}
              </div>
            </div>
          </div>

          <div
            id="contact"
            className="lg:col-span-7 scroll-mt-24 rounded-2xl border border-slate-400/14 bg-[#111827] p-6 sm:p-8 lg:p-10"
          >
            {submitted ? (
              <div className="space-y-6 py-4 animate-fade-in">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-slate-50">
                      Inquiry ready to send
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      Thank you, {submitted.name}. Your message has been validated—open it in
                      your email client below to deliver it directly to{' '}
                      <span className="text-slate-100 font-medium">{profile.email}</span>.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-400/14 bg-[#0B0F17] p-5 space-y-2 text-sm">
                  <div className="flex flex-wrap gap-x-2 text-slate-400">
                    <span className="text-slate-200 font-medium">Topic:</span>
                    <span>{submitted.topic}</span>
                  </div>
                  <div className="flex flex-wrap gap-x-2 text-slate-400">
                    <span className="text-slate-200 font-medium">Reply to:</span>
                    <span>{submitted.email}</span>
                  </div>
                  <p className="pt-2 text-slate-300 leading-relaxed whitespace-pre-line">
                    {submitted.message}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoHref(submitted)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1E3A8A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#2546A8] transition-colors"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Open in Email App
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setForm({ name: '', email: '', topic: TOPICS[0], message: '' });
                      setTouched({});
                    }}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-400/20 px-5 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800/60 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-display text-xl font-semibold text-slate-50">
                    Start a conversation
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Share your role, project timeline, or weekly support needs.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => handleField('name', e.target.value)}
                      onBlur={() => handleBlur('name')}
                      aria-invalid={Boolean(touched.name && errors.name)}
                      aria-describedby={touched.name && errors.name ? 'error-name' : undefined}
                      placeholder="e.g. Jordan Rivera"
                      className={`w-full rounded-lg border bg-[#0B0F17] px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none transition-colors ${
                        touched.name && errors.name
                          ? 'border-rose-400/70 focus:border-rose-400'
                          : 'border-slate-400/20 focus:border-blue-400'
                      }`}
                    />
                    {touched.name && errors.name && (
                      <p
                        id="error-name"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleField('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      aria-invalid={Boolean(touched.email && errors.email)}
                      aria-describedby={touched.email && errors.email ? 'error-email' : undefined}
                      placeholder="you@company.com"
                      className={`w-full rounded-lg border bg-[#0B0F17] px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none transition-colors ${
                        touched.email && errors.email
                          ? 'border-rose-400/70 focus:border-rose-400'
                          : 'border-slate-400/20 focus:border-blue-400'
                      }`}
                    />
                    {touched.email && errors.email && (
                      <p
                        id="error-email"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    How can I help?
                  </label>
                  <select
                    id="contact-topic"
                    value={form.topic}
                    onChange={(e) => handleField('topic', e.target.value)}
                    onBlur={() => handleBlur('topic')}
                    className="w-full rounded-lg border border-slate-400/20 bg-[#0B0F17] px-4 py-2.5 text-sm text-slate-100 focus:border-blue-400 focus:outline-none transition-colors"
                  >
                    {TOPICS.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-300 mb-1.5"
                  >
                    Project or Role Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => handleField('message', e.target.value)}
                    onBlur={() => handleBlur('message')}
                    aria-invalid={Boolean(touched.message && errors.message)}
                    aria-describedby={touched.message && errors.message ? 'error-message' : undefined}
                    placeholder="Briefly describe the deliverables, schedule, or role you're hiring for..."
                    className={`w-full rounded-lg border bg-[#0B0F17] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none transition-colors resize-y ${
                      touched.message && errors.message
                        ? 'border-rose-400/70 focus:border-rose-400'
                        : 'border-slate-400/20 focus:border-blue-400'
                    }`}
                  />
                  {touched.message && errors.message && (
                    <p
                      id="error-message"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
                  <p className="text-xs text-slate-400">
                    Typically replies within one business day.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#2546A8] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
