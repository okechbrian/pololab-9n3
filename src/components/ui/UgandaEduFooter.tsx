'use client';

import {
  AlertTriangle,
  ArrowUp,
  CarFront,
  CheckCircle2,
  Clock,
  GraduationCap,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { VEHICLES } from '@/data/vehicles';
import { usePoloStore } from '@/store/usePoloStore';

const UGANDA_PAIN_POINTS = [
  {
    title: '1. Murram & Pothole Suspension Wear',
    detail:
      'Torn control arm console bushes, blown strut seals, broken coil springs, and counterfeit ball joints are the #1 repair bill on Ugandan roads.',
  },
  {
    title: '2. Fuel Adulteration & Diesel Sulfur',
    detail:
      'Water/sediment and high-sulfur fuel rapidly foul petrol injectors, D4/GDI pumps, Toyota 1KD-FTV common-rail injectors, and Mazda SkyActiv-D DPFs.',
  },
  {
    title: '3. CVT & Automatic Heat in Kampala Traffic',
    detail:
      'Stop-start gridlock heat plus wrong ATF/CVTF destroys Toyota Super CVT-i belts, Subaru Lineartronic solenoids, and VW 09G valve bodies.',
  },
  {
    title: '4. Equatorial Cooling & Overheating',
    detail:
      'Red dust clogs radiator fins while stuck thermostats and weak water pumps cause warped cylinder heads—especially on Subaru EJ20 & older Toyotas.',
  },
  {
    title: '5. Hybrid HV Battery & Inverter Cooling',
    detail:
      'With URA’s 0% environmental levy under 8 years driving Toyota Aqua & Fielder Hybrid imports, clogged cabin HV fan filters cause premature P0A80 failures.',
  },
];

export default function UgandaEduFooter() {
  const setActiveVehicle = usePoloStore((s) => s.setActiveVehicle);
  const openPricingModal = usePoloStore((s) => s.openPricingModal);

  return (
    <section className="border-t border-[var(--border-card)] bg-[var(--bg-card)] px-4 py-12 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-10">
        {/* Editorial Intro & Key Metrics (Spark to Wheels below-the-fold pattern) */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-primary-soft)] px-3 py-1 font-mono text-[11px] font-bold text-[var(--accent-primary)]">
              <GraduationCap className="h-3.5 w-3.5" />
              3D AUTOMOTIVE ENGINEERING GUIDE · UGANDA EDITION
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
              Learn How Right-Hand Drive Cars Work Inside Out—Built for Uganda’s
              Roads &amp; Mechanics
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              Instead of static textbook diagrams, PoloLab links real-time 3D
              mechanical cutaways to exact OEM part numbers, Kampala road
              failure symptoms, fluid specs, and OBD-II fault codes. Built for
              car owners, Kisekka &amp; Katwe apprentices pursuing DIT
              assessment, and NCAM students at Nakawa, Ntinda, and Lugogo TVET
              institutes.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 self-start">
            {[
              { value: '14', label: 'Live 3D Systems' },
              { value: '4 / 6', label: 'Live Uganda Cars' },
              { value: '100%', label: 'Right-Hand Drive' },
              { value: 'UGX 35k', label: 'One-Time All-Access' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3.5"
              >
                <div className="font-mono text-xl font-extrabold text-[var(--accent-primary)]">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Multi-Vehicle Uganda Fleet Roadmap */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                Uganda Multi-Vehicle 3D Garage Catalog
              </h3>
              <p className="text-xs text-[var(--ink-muted)]">
                Prioritized from Uganda’s 90%+ RHD Japanese &amp; European
                import fleet and URA’s 8-year / 15-year age brackets.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openPricingModal('learners')}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-3.5 py-1.5 text-xs font-bold text-white transition hover:opacity-90 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              View One-Time UGX Passes
            </button>
          </div>

          <div className="mt-4 grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {VEHICLES.map((v) => (
              <div
                key={v.id}
                className={`flex flex-col justify-between rounded-2xl border p-4 ${
                  v.status === 'live'
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]/50'
                    : 'border-[var(--border-card)] bg-[var(--bg-card-subtle)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold text-[var(--ink-muted)] uppercase">
                      {v.tier}
                    </span>
                    {v.status === 'live' ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" />
                        LIVE 3D
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-700 dark:text-amber-300">
                        <Clock className="h-3 w-3" />
                        ROADMAP
                      </span>
                    )}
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
                        <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0 text-amber-500" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-card)] pt-2.5 text-[11px]">
                  <span className="font-mono font-semibold text-[var(--ink-muted)]">
                    Single Pass: UGX {v.singlePassUgx.toLocaleString()}
                  </span>
                  {v.status === 'live' ? (
                    <a
                      href="#app"
                      onClick={() => setActiveVehicle(v.id)}
                      className="font-bold text-[var(--accent-primary)] hover:underline"
                    >
                      Open 3D Lab ↑
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openPricingModal('learners')}
                      className="font-semibold text-[var(--accent-primary)] hover:underline cursor-pointer"
                    >
                      Included in All-Access
                    </button>
                  )}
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
              Top 5 Ugandan Road, Fuel &amp; Climate Failure Modules
            </h3>
          </div>
          <div className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {UGANDA_PAIN_POINTS.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] p-3"
              >
                <h4 className="text-xs font-bold text-[var(--ink-primary)]">
                  {item.title}
                </h4>
                <p className="mt-1 text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Warm Parchment Bottom Banner + Back to 3D Workspace */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#dfd7c8] bg-[#f7f3ea] p-5 text-[#24211d] dark:border-amber-500/30 dark:bg-[#1e1a12] dark:text-amber-50">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#174e67] text-white dark:bg-sky-500 dark:text-slate-950">
              <CarFront className="h-5 w-5" />
            </div>
            <div>
              <div className="font-display text-base font-bold">
                Ready for all 32 core lessons + Uganda’s top 6 RHD vehicles?
              </div>
              <div className="text-xs text-[#5a5347] dark:text-amber-100/75">
                Launch offer: UGX 35,000 one-time via MTN MoMo / Airtel Money ·
                TVET school bulk seats available.
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openPricingModal('learners')}
              className="rounded-xl bg-[#174e67] px-4 py-2 text-xs font-bold text-white transition hover:opacity-90 dark:bg-sky-500 dark:text-slate-950 cursor-pointer"
            >
              Unlock Full Academy
            </button>
            <a
              href="#app"
              className="inline-flex items-center gap-1 rounded-xl border border-[#c8bca4] bg-white/80 px-3.5 py-2 text-xs font-semibold text-[#16222e] transition hover:bg-white dark:border-amber-500/30 dark:bg-slate-900/70 dark:text-amber-100"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Back to 3D Workspace
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
