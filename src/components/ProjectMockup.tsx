import { useEffect, useState } from 'react';
import type { CaseStudy } from '../types/portfolio';

interface ProjectMockupProps {
  study: CaseStudy;
  compact?: boolean;
}

function BrandIdentityVisual({ title }: { title: string }) {
  const monogram = title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 1)
    .map((w) => w[0]?.toUpperCase() ?? 'K')
    .join('');

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0E1420] p-6 sm:p-7 select-none overflow-hidden">
      <div className="grid h-full grid-cols-12 gap-3.5">
        <div className="col-span-7 flex flex-col justify-between rounded-xl bg-[#F4EFE6] p-5 text-[#141923]">
          <div className="flex items-center justify-between text-[11px] font-mono-num tracking-wide text-[#5B5449]">
            <span>Identity Sheet</span>
            <span>01 / 16</span>
          </div>

          <div className="my-auto flex items-center gap-3.5 py-2">
            <svg
              viewBox="0 0 48 48"
              className="h-11 w-11 shrink-0"
              aria-hidden="true"
            >
              <rect width="48" height="48" rx="12" fill="#141923" />
              <circle cx="24" cy="24" r="12" stroke="#C89B6E" strokeWidth="2" fill="none" />
              <path
                d="M19 16 C27 20, 21 28, 29 32"
                stroke="#F4EFE6"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            <div className="min-w-0">
              <div className="font-editorial text-xl font-medium tracking-tight text-[#141923] truncate">
                {monogram ? title.split(' ')[0] : 'Kora'}
              </div>
              <div className="text-[11px] tracking-[0.14em] text-[#5B5449] uppercase">
                Specialty Roasters
              </div>
            </div>
          </div>

          <div className="flex items-baseline justify-between border-t border-[#141923]/12 pt-2.5">
            <span className="font-editorial text-base text-[#141923]">Aa Bb</span>
            <span className="font-mono-num text-[10px] text-[#5B5449]">Clear space 1×</span>
          </div>
        </div>

        <div className="col-span-5 flex flex-col gap-3.5">
          <div className="flex flex-1 flex-col justify-between rounded-xl bg-[#16274C] p-4 text-slate-100">
            <span className="font-mono-num text-[10px] text-slate-300/80">Primary Mark</span>
            <div className="my-auto flex items-center justify-center">
              <span className="font-editorial text-3xl font-normal tracking-tight text-[#F4EFE6]">
                {monogram || 'K'}
              </span>
            </div>
            <span className="text-[10px] text-slate-300/80">Dark packaging</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="h-12 rounded-lg bg-[#1E3A8A]" title="#1E3A8A" />
            <div className="h-12 rounded-lg bg-[#C89B6E]" title="#C89B6E" />
            <div className="h-12 rounded-lg bg-[#F4EFE6]" title="#F4EFE6" />
          </div>
        </div>
      </div>
    </div>
  );
}

function PrintPosterVisual({ title }: { title: string }) {
  const shortTitle = title.split(' ').slice(0, 2).join(' ');

  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#0E1522] p-6 sm:p-7 select-none overflow-hidden">
      <div className="grid h-full w-full grid-cols-12 items-stretch gap-3.5">
        <div className="col-span-7 flex flex-col justify-between rounded-xl bg-[#172C5C] p-5 text-[#F1F5F9]">
          <div className="flex items-start justify-between border-b border-white/15 pb-3">
            <span className="font-mono-num text-[10px] text-blue-200/90">A1 Series</span>
            <span className="font-mono-num text-[10px] text-blue-200/90">Oct 14–16</span>
          </div>

          <div className="my-auto py-3">
            <div className="font-display text-2xl sm:text-[26px] font-bold leading-[1.06] tracking-tight text-white">
              {shortTitle}
            </div>
            <div className="mt-2 font-editorial italic text-sm text-blue-200">
              Architecture, print &amp; civic systems
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 border-t border-white/15 pt-3 text-[10px] font-mono-num text-blue-100/85">
            <span>09:30</span>
            <span>Hall B</span>
            <span className="text-right">3mm Bleed</span>
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-between rounded-xl bg-[#E9EDF5] p-4 text-[#0F172A]">
          <div className="flex items-center justify-between text-[10px] font-mono-num text-slate-600">
            <span>Flyer</span>
            <span>CMYK</span>
          </div>

          <div className="space-y-2 my-auto py-2">
            <div className="flex items-center gap-2">
              <div className="h-5 w-5 rounded bg-[#1E3A8A] shrink-0" />
              <div className="h-2 flex-1 rounded bg-slate-900/80" />
            </div>
            <div className="h-1.5 w-5/6 rounded bg-slate-400/60" />
            <div className="h-1.5 w-4/6 rounded bg-slate-400/60" />
            <div className="pt-2 space-y-1.5 border-t border-slate-300">
              <div className="flex justify-between text-[9px] font-mono-num text-slate-700">
                <span>Day 01</span>
                <span>Opening Keynote</span>
              </div>
              <div className="flex justify-between text-[9px] font-mono-num text-slate-700">
                <span>Day 02</span>
                <span>Print Workshops</span>
              </div>
              <div className="flex justify-between text-[9px] font-mono-num text-slate-700">
                <span>Day 03</span>
                <span>Design Showcase</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-300 pt-2">
            <span className="text-[10px] font-medium text-slate-700">Pocket Guide</span>
            <div className="h-5 w-5 rounded-sm bg-slate-900/90" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}

function InboxCalendarVisual() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0E1420] p-6 sm:p-7 select-none overflow-hidden">
      <div className="flex h-full flex-col gap-3 rounded-xl bg-[#131C2E] p-4 border border-slate-400/12">
        <div className="flex items-center justify-between border-b border-slate-400/12 pb-2.5">
          <span className="text-xs font-medium text-slate-200">Daily Executive Brief</span>
          <span className="font-mono-num text-[10px] text-slate-400">08:30 WAT · 07:30 GMT</span>
        </div>

        <div className="grid flex-1 grid-cols-12 gap-3">
          <div className="col-span-6 flex flex-col gap-2">
            <div className="text-[10px] font-mono-num text-slate-400">Priority Inbox</div>
            {[
              { subject: 'Board deck sign-off', tag: 'Action Today', active: true },
              { subject: 'London flight receipt', tag: 'Travel Pack', active: false },
              { subject: 'Q2 retainer schedule', tag: 'Awaiting', active: false },
            ].map((row) => (
              <div
                key={row.subject}
                className={`rounded-lg px-2.5 py-2 border ${
                  row.active
                    ? 'bg-[#1E3A8A]/45 border-blue-400/30 text-slate-100'
                    : 'bg-[#0B0F17]/60 border-slate-400/10 text-slate-300'
                }`}
              >
                <div className="text-[11px] font-medium truncate">{row.subject}</div>
                <div className="mt-0.5 font-mono-num text-[9px] text-slate-400">{row.tag}</div>
              </div>
            ))}
          </div>

          <div className="col-span-6 flex flex-col gap-2">
            <div className="text-[10px] font-mono-num text-slate-400">Weekly Schedule</div>
            <div className="grid flex-1 grid-cols-3 gap-1.5">
              {[
                { day: 'Mon', slots: ['h-6 bg-blue-500/30', 'h-9 bg-slate-700/40', 'h-5 bg-[#1E3A8A]/70'] },
                { day: 'Tue', slots: ['h-4 bg-slate-700/40', 'h-8 bg-[#1E3A8A]/70', 'h-8 bg-blue-500/25'] },
                { day: 'Wed', slots: ['h-9 bg-[#1E3A8A]/70', 'h-5 bg-slate-700/40', 'h-6 bg-blue-500/30'] },
              ].map((col) => (
                <div
                  key={col.day}
                  className="flex flex-col gap-1.5 rounded-lg bg-[#0B0F17]/60 p-1.5 border border-slate-400/10"
                >
                  <span className="text-center font-mono-num text-[9px] text-slate-400">
                    {col.day}
                  </span>
                  {col.slots.map((cls, i) => (
                    <div key={i} className={`w-full rounded ${cls}`} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DataResearchVisual() {
  const rows = [
    { vendor: 'Meridian Freight', region: 'West Coast', lead: '4 Days', status: 'Verified' },
    { vendor: 'Atlas Haulage Co.', region: 'National', lead: '2 Days', status: 'Verified' },
    { vendor: 'HarborLink Group', region: 'Regional', lead: '5 Days', status: 'Reviewed' },
    { vendor: 'Crestline Cargo', region: 'Cross-Border', lead: '3 Days', status: 'Verified' },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0E1420] p-6 sm:p-7 select-none overflow-hidden">
      <div className="flex h-full flex-col rounded-xl bg-[#131C2E] p-4 border border-slate-400/12">
        <div className="flex items-center justify-between border-b border-slate-400/12 pb-2.5">
          <span className="text-xs font-medium text-slate-200">Google Forms → Clean Sheet</span>
          <span className="font-mono-num text-[10px] text-blue-300">140 Rows · 99.4% Cleaned</span>
        </div>

        <div className="mt-2.5 grid grid-cols-12 gap-2 px-2 pb-1.5 text-[9px] font-mono-num text-slate-500 border-b border-slate-400/10">
          <span className="col-span-5">Supplier</span>
          <span className="col-span-3">Coverage</span>
          <span className="col-span-2 text-right">Lead</span>
          <span className="col-span-2 text-right">Audit</span>
        </div>

        <div className="flex flex-1 flex-col justify-evenly divide-y divide-slate-400/10">
          {rows.map((r) => (
            <div
              key={r.vendor}
              className="grid grid-cols-12 items-center gap-2 px-2 py-2 text-[11px]"
            >
              <span className="col-span-5 font-medium text-slate-200 truncate">{r.vendor}</span>
              <span className="col-span-3 text-slate-400 truncate">{r.region}</span>
              <span className="col-span-2 text-right font-mono-num text-[10px] text-slate-300">
                {r.lead}
              </span>
              <span className="col-span-2 text-right font-mono-num text-[10px] text-blue-300">
                {r.status}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-slate-400/12 pt-2.5 font-mono-num text-[10px] text-slate-400">
          <span>Duplicates removed: 28</span>
          <span className="text-slate-200">Quote time: −65%</span>
        </div>
      </div>
    </div>
  );
}

function FullStackAppVisual() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0E1420] p-6 sm:p-7 select-none overflow-hidden">
      <div className="flex h-full flex-col rounded-xl bg-[#131C2E] border border-slate-400/14 overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-400/12 bg-[#0B101A] px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-slate-600" />
            <span className="h-2 w-2 rounded-full bg-slate-600" />
            <span className="h-2 w-2 rounded-full bg-slate-600" />
          </div>
          <span className="font-mono-num text-[10px] text-slate-400">app.payledger.io</span>
          <span className="font-mono-num text-[10px] text-blue-300">React · Node</span>
        </div>

        <div className="grid flex-1 grid-cols-12 gap-3 p-4">
          <div className="col-span-4 flex flex-col gap-2 rounded-lg bg-[#0B0F17]/70 p-3 border border-slate-400/10">
            <span className="text-[10px] font-medium text-slate-300">Portal</span>
            {['Overview', 'Invoices', 'Clients', 'Reports'].map((item, idx) => (
              <div
                key={item}
                className={`rounded px-2 py-1 text-[10px] ${
                  idx === 1
                    ? 'bg-[#1E3A8A]/70 text-white font-medium'
                    : 'text-slate-400'
                }`}
              >
                {item}
              </div>
            ))}
          </div>

          <div className="col-span-8 flex flex-col gap-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg bg-[#0B0F17]/70 p-2.5 border border-slate-400/10">
                <div className="text-[9px] text-slate-400">Collected</div>
                <div className="mt-0.5 font-mono-num text-sm font-medium text-slate-100">
                  $48,240
                </div>
              </div>
              <div className="rounded-lg bg-[#0B0F17]/70 p-2.5 border border-slate-400/10">
                <div className="text-[9px] text-slate-400">Open</div>
                <div className="mt-0.5 font-mono-num text-sm font-medium text-blue-300">
                  6 Invoices
                </div>
              </div>
            </div>

            <div className="flex-1 rounded-lg bg-[#0B0F17]/70 p-2.5 border border-slate-400/10 space-y-2">
              {[
                { id: 'INV-204', amount: '$4,200', state: 'Paid' },
                { id: 'INV-205', amount: '$2,850', state: 'Sent' },
                { id: 'INV-206', amount: '$6,100', state: 'Paid' },
              ].map((row) => (
                <div
                  key={row.id}
                  className="flex items-center justify-between text-[10px] font-mono-num border-b border-slate-400/8 pb-1.5 last:border-0 last:pb-0"
                >
                  <span className="text-slate-300">{row.id}</span>
                  <span className="text-slate-100">{row.amount}</span>
                  <span className={row.state === 'Paid' ? 'text-blue-300' : 'text-slate-400'}>
                    {row.state}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BackendApiVisual() {
  const endpoints = [
    { method: 'POST', path: '/v1/dispatches', ms: '38ms' },
    { method: 'GET', path: '/v1/shipments/:id', ms: '24ms' },
    { method: 'POST', path: '/v1/webhooks/retry', ms: '41ms' },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0E1420] p-6 sm:p-7 select-none overflow-hidden">
      <div className="flex h-full flex-col rounded-xl bg-[#0B101A] border border-slate-400/14 p-4 font-mono-num">
        <div className="flex items-center justify-between border-b border-slate-400/12 pb-2.5 text-[10px]">
          <span className="text-slate-200 font-medium">REST API · PostgreSQL</span>
          <span className="text-blue-300">99.9% Uptime</span>
        </div>

        <div className="mt-3 space-y-2">
          {endpoints.map((ep) => (
            <div
              key={ep.path}
              className="flex items-center justify-between rounded-lg bg-[#131C2E] px-3 py-2 border border-slate-400/10 text-[10px]"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-blue-300 font-medium shrink-0">{ep.method}</span>
                <span className="text-slate-200 truncate">{ep.path}</span>
              </div>
              <span className="text-slate-400 shrink-0 pl-2">{ep.ms}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-3">
          <div className="rounded-lg bg-[#111827] border border-slate-400/10 px-3 py-2.5 text-[10px] leading-relaxed text-slate-300">
            <div>
              <span className="text-slate-500">{'{'}</span>{' '}
              <span className="text-blue-300">&quot;status&quot;</span>: &quot;in_transit&quot;,{' '}
              <span className="text-blue-300">&quot;retries&quot;</span>: 0{' '}
              <span className="text-slate-500">{'}'}</span>
            </div>
            <div className="mt-1 text-slate-500">HTTP 200 · JWT verified · Signed webhook</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WordPressSiteVisual({ title }: { title: string }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0E1420] p-6 sm:p-7 select-none overflow-hidden">
      <div className="flex h-full flex-col rounded-xl bg-[#F2F4F8] text-[#111827] overflow-hidden border border-slate-300/40">
        <div className="flex items-center justify-between border-b border-slate-300/70 bg-white px-4 py-2.5">
          <span className="font-editorial text-sm font-medium text-[#0F172A] truncate">
            {title.split(' ')[0]}
          </span>
          <div className="flex items-center gap-3 text-[10px] text-slate-600">
            <span>Catalog</span>
            <span>Projects</span>
            <span className="rounded bg-[#1E3A8A] px-2 py-0.5 text-white">Quote</span>
          </div>
        </div>

        <div className="grid flex-1 grid-cols-12 gap-3 p-4">
          <div className="col-span-7 flex flex-col justify-between">
            <div>
              <div className="text-[9px] font-mono-num text-[#1E3A8A]">WordPress · WooCommerce</div>
              <div className="mt-1 font-editorial text-xl leading-tight text-[#0F172A]">
                Tailored living spaces &amp; showroom catalog
              </div>
              <div className="mt-2 h-1.5 w-5/6 rounded bg-slate-300" />
              <div className="mt-1.5 h-1.5 w-3/6 rounded bg-slate-300" />
            </div>
            <div className="grid grid-cols-2 gap-2 pt-3">
              <div className="h-12 rounded-lg bg-[#1E3A8A]/90 p-2 text-white flex flex-col justify-end">
                <span className="text-[9px] font-mono-num">96 Score</span>
              </div>
              <div className="h-12 rounded-lg bg-slate-800/90 p-2 text-white flex flex-col justify-end">
                <span className="text-[9px] font-mono-num">1.8s FCP</span>
              </div>
            </div>
          </div>

          <div className="col-span-5 flex flex-col gap-2">
            <div className="flex-1 rounded-lg bg-[#16274C] p-3 text-slate-100 flex flex-col justify-between">
              <span className="text-[9px] font-mono-num text-blue-200">Custom Theme</span>
              <div className="space-y-1">
                <div className="h-1.5 w-full rounded bg-white/30" />
                <div className="h-1.5 w-2/3 rounded bg-white/20" />
              </div>
            </div>
            <div className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-[9px] font-mono-num text-slate-600 flex justify-between">
              <span>SEO Ready</span>
              <span>+44% Leads</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileAppVisual({ title }: { title: string }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#0E1420] p-5 sm:p-6 select-none overflow-hidden">
      <div className="flex h-full w-full items-center justify-center gap-4">
        {/* Primary phone */}
        <div className="flex h-full w-[148px] sm:w-[162px] flex-col rounded-[22px] border border-slate-400/25 bg-[#080D16] p-2.5 shadow-lg">
          <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-slate-700" aria-hidden="true" />
          <div className="flex items-center justify-between text-[9px] text-slate-400 px-0.5">
            <span className="font-medium text-slate-200 truncate">{title.split(' ')[0]}</span>
            <span className="font-mono-num text-blue-300">iOS</span>
          </div>

          <div className="mt-2.5 rounded-xl bg-[#1E3A8A] p-3 text-white">
            <div className="text-[8px] text-blue-200/90">Monthly Expenses</div>
            <div className="mt-0.5 font-mono-num text-base font-medium">$1,840</div>
            <div className="mt-2 flex items-center justify-between text-[8px] font-mono-num text-blue-200">
              <span>12 Receipts</span>
              <span>Synced</span>
            </div>
          </div>

          <div className="mt-2.5 flex-1 space-y-1.5 overflow-hidden">
            {[
              { label: 'Client lunch', amt: '$48.20' },
              { label: 'Fuel receipt', amt: '$62.00' },
              { label: 'Transit pass', amt: '$24.50' },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-lg bg-[#111827] px-2 py-1.5 text-[9px] border border-slate-400/10"
              >
                <span className="text-slate-300 truncate">{row.label}</span>
                <span className="font-mono-num text-slate-100 shrink-0 pl-1">{row.amt}</span>
              </div>
            ))}
          </div>

          <div className="mt-2 grid grid-cols-3 gap-1 border-t border-slate-400/12 pt-1.5 text-center text-[7px] text-slate-400">
            <span className="text-blue-300 font-medium">Home</span>
            <span>Scan</span>
            <span>Sync</span>
          </div>
        </div>

        {/* Secondary phone */}
        <div className="hidden sm:flex h-[88%] w-[132px] flex-col rounded-[20px] border border-slate-400/18 bg-[#0B111E] p-2.5">
          <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-slate-700/80" aria-hidden="true" />
          <div className="text-[9px] font-medium text-slate-300 px-0.5">Receipt Capture</div>

          <div className="mt-2.5 flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-blue-400/35 bg-[#111827]/70 p-2 text-center">
            <div className="h-8 w-8 rounded-lg bg-[#1E3A8A]/60 flex items-center justify-center text-[10px] font-mono-num text-blue-200">
              OCR
            </div>
            <div className="mt-2 text-[8px] text-slate-300 leading-snug">
              Offline queue ready
            </div>
            <div className="mt-1 font-mono-num text-[7px] text-blue-300">Auto-sync on Wi-Fi</div>
          </div>

          <div className="mt-2 rounded-lg bg-[#1E3A8A]/80 py-1.5 text-center text-[8px] font-medium text-white">
            Save Receipt
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectMockup({ study, compact = false }: ProjectMockupProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [study.customImageUrl]);

  if (study.customImageUrl && !imageError) {
    return (
      <div className={`relative w-full overflow-hidden bg-[#0E1420] ${compact ? 'h-full' : 'aspect-[4/3]'}`}>
        <img
          src={study.customImageUrl}
          alt={`${study.title} preview`}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full overflow-hidden ${compact ? 'h-full' : 'aspect-[4/3]'}`}>
      {study.mockupVariant === 'fullstack-app' && <FullStackAppVisual />}
      {study.mockupVariant === 'backend-api' && <BackendApiVisual />}
      {study.mockupVariant === 'wordpress-site' && <WordPressSiteVisual title={study.title} />}
      {study.mockupVariant === 'mobile-app' && <MobileAppVisual title={study.title} />}
      {study.mockupVariant === 'brand-identity' && <BrandIdentityVisual title={study.title} />}
      {study.mockupVariant === 'print-poster' && <PrintPosterVisual title={study.title} />}
      {study.mockupVariant === 'inbox-calendar' && <InboxCalendarVisual />}
      {study.mockupVariant === 'data-research' && <DataResearchVisual />}
    </div>
  );
}
