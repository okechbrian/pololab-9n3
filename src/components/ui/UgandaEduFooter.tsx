'use client';

import {
  AlertTriangle,
  ArrowUp,
  CheckCircle2,
  Droplets,
  Gauge,
  GraduationCap,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { VEHICLES } from '@/data/vehicles';
import { usePoloStore } from '@/store/usePoloStore';
import { SpannerLabEmblem, SpannerLabWordmark } from './SpannerLabMark';

const UGANDA_PAIN_POINTS = [
  {
    code: '01',
    title: 'Murram & Pothole Suspension Wear',
    detail:
      'Torn control arm console bushes, blown strut seals, broken coil springs, and counterfeit ball joints are the #1 repair bill on Ugandan roads.',
  },
  {
    code: '02',
    title: 'Fuel Adulteration & Diesel Sulfur',
    detail:
      'Water/sediment and high-sulfur fuel rapidly foul petrol injectors, D4/GDI pumps, Toyota 1KD-FTV common-rail injectors, and Mazda SKYACTIV-D DPFs.',
  },
  {
    code: '03',
    title: 'CVT & Automatic Heat in Kampala Jam',
    detail:
      'Stop-start gridlock heat plus wrong ATF/CVTF destroys Toyota Super CVT-i belts, Subaru Lineartronic solenoids, and VW 09G valve bodies.',
  },
  {
    code: '04',
    title: 'Equatorial Cooling & Overheating',
    detail:
      'Red dust clogs radiator fins while stuck thermostats and weak water pumps cause warped cylinder heads—especially on Subaru EJ20 & older Toyotas.',
  },
  {
    code: '05',
    title: 'Hybrid HV Battery & Inverter Cooling',
    detail:
      'With URA’s 0% environmental levy under 8 years driving Toyota Aqua & Fielder Hybrid imports, clogged cabin HV fan filters cause premature P0A80 failures.',
  },
];

export default function UgandaEduFooter() {
  const setActiveVehicle = usePoloStore((s) => s.setActiveVehicle);
  const openPricingModal = usePoloStore((s) => s.openPricingModal);
  const openDashLights = usePoloStore((s) => s.openDashLights);
  const launchServiceGuide = usePoloStore((s) => s.launchServiceGuide);

  return (
    <section className="border-t border-[var(--border-card)] bg-[var(--bg-card)]">
      {/* Editorial SpannerLab Drafting Hero Band */}
      <div className="spanner-drafting-grid border-b border-[var(--border-card)] px-4 py-12 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-3 py-1 shadow-2xs">
                <GraduationCap className="h-3.5 w-3.5 text-[var(--accent-control)]" />
                <span className="font-mono text-[10.5px] font-bold tracking-wider text-[var(--ink-primary)] uppercase">
                  SpannerLab · East Africa RHD Edition
                </span>
              </div>

              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
                Master the Machine{' '}
                <span className="text-[var(--accent-primary)]">
                  Before Touching a Spanner.
                </span>
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
                SpannerLab replaces flat textbook drawings with living 3D
                cutaways, hands-on oil &amp; service mistake simulators, 31
                dashboard warning light triage guides, and real Kampala fault
                diagnostics. Engineered for everyday drivers, Kisekka &amp;
                Katwe apprentices preparing for DIT assessment, and NCAM
                students at Nakawa, Ntinda, and Lugogo TVET institutes.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <a
                  href="#app"
                  onClick={() =>
                    launchServiceGuide('vw-polo-9n3', 'gearbox-09g')
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:opacity-90"
                >
                  <Droplets className="h-3.5 w-3.5" />
                  Try 3D Gearbox Refill Simulator
                </a>
                <button
                  type="button"
                  onClick={() => openDashLights('polo-epc')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] px-4 py-2 text-xs font-bold text-[var(--ink-primary)] shadow-2xs transition hover:border-[var(--accent-control)] cursor-pointer"
                >
                  <Gauge className="h-3.5 w-3.5 text-[var(--accent-control)]" />
                  Diagnose a Dashboard Light (EPC)
                </button>
              </div>
            </div>

            {/* Precision 4-Metric Calibration Strip */}
            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              {[
                { value: '20', label: 'Interactive 3D Cutaways', accent: true },
                { value: '31', label: 'Dash Warning Light Guides', accent: false },
                { value: '60', label: 'UVTAB / DIT Quiz Scenarios', accent: false },
                { value: '6 / 6', label: 'Uganda RHD Fleet Live', accent: true },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="relative overflow-hidden rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] p-4 shadow-2xs"
                >
                  <div
                    className={`absolute inset-y-0 left-0 w-1 ${
                      stat.accent
                        ? 'bg-[var(--accent-control)]'
                        : 'bg-[var(--accent-primary)]'
                    }`}
                  />
                  <div className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)]">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Dossier Content */}
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-8">
        {/* Multi-Vehicle Uganda Fleet Garage Catalog */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="font-mono text-[10px] font-bold tracking-widest text-[var(--accent-control)] uppercase">
                BAY 01 — BAY 06 · 100% RIGHT-HAND DRIVE
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-[var(--ink-primary)]">
                SpannerLab Uganda 3D Garage Catalog
              </h3>
              <p className="text-xs text-[var(--ink-muted)]">
                Built around Uganda’s 90%+ RHD Japanese &amp; European import
                fleet and URA’s 8-year / 15-year import brackets.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openPricingModal('learners')}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-3.5 py-1.5 text-xs font-bold text-white transition hover:opacity-90 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              One-Time UGX Passes
            </button>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {VEHICLES.map((v, idx) => (
              <div
                key={v.id}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-4 transition hover:border-[var(--accent-primary)] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold text-[var(--ink-muted)] uppercase">
                      BAY 0{idx + 1} · {v.tier}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[9.5px] font-bold text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" />
                      LIVE 3D
                    </span>
                  </div>

                  <h4 className="mt-2 font-display text-base font-bold text-[var(--ink-primary)]">
                    {v.make} {v.model}
                  </h4>
                  <div className="mt-0.5 font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
                    {v.year} · {v.code} · {v.orientation}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {v.ugandaNotes}
                  </p>

                  <ul className="mt-3 space-y-1">
                    {v.keyFailures.slice(0, 2).map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-1.5 text-[11px] text-[var(--ink-muted)]"
                      >
                        <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0 text-[var(--accent-control)]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-card)] pt-2.5 text-[11px]">
                  <span className="font-mono font-semibold text-[var(--ink-muted)]">
                    Single Pass: UGX {v.singlePassUgx.toLocaleString()}
                  </span>
                  <a
                    href="#app"
                    onClick={() => setActiveVehicle(v.id)}
                    className="font-bold text-[var(--accent-primary)] group-hover:underline"
                  >
                    Launch 3D Bay ↑
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top 5 Ugandan Mechanical Failure Pillars */}
        <div className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[var(--accent-primary)]" />
            <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
              Top 5 Ugandan Road, Fuel &amp; Climate Failure Pillars
            </h3>
          </div>
          <div className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {UGANDA_PAIN_POINTS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] p-3"
              >
                <div className="font-mono text-[10px] font-bold text-[var(--accent-control)]">
                  PILLAR {item.code}
                </div>
                <h4 className="mt-1 font-display text-xs font-bold text-[var(--ink-primary)]">
                  {item.title}
                </h4>
                <p className="mt-1 text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Archival Parchment Brand Sign-Off Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#d6ccb8] bg-[#f6f1e6] p-5 text-[#24211d] dark:border-amber-500/30 dark:bg-[#1b1812] dark:text-amber-50">
          <div className="flex items-center gap-3.5">
            <SpannerLabEmblem size={42} className="shrink-0" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <SpannerLabWordmark />
                <span className="rounded border border-[#c84324]/40 bg-[#c84324]/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#c84324] dark:text-amber-300">
                  KAMPALA · RHD EDITION
                </span>
              </div>
              <div className="mt-0.5 text-xs text-[#5a5347] dark:text-amber-100/75">
                All-Access Pass: UGX 35,000 one-time via MTN MoMo / Airtel Money
                · TVET college &amp; workshop bulk licenses available.
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openPricingModal('learners')}
              className="rounded-xl bg-[#124559] px-4 py-2 text-xs font-bold text-white transition hover:opacity-90 dark:bg-sky-500 dark:text-slate-950 cursor-pointer"
            >
              Unlock Full Academy
            </button>
            <a
              href="#app"
              className="inline-flex items-center gap-1 rounded-xl border border-[#c8bca4] bg-white/80 px-3.5 py-2 text-xs font-semibold text-[#111e28] transition hover:bg-white dark:border-amber-500/30 dark:bg-slate-900/70 dark:text-amber-100"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Back to 3D Studio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
