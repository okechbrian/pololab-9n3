'use client';

import {
  Building2,
  Check,
  Cpu,
  Droplets,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { usePoloStore } from '@/store/usePoloStore';
import type { PricingModalTab } from '@/types/polo';

export default function PricingToolsModal() {
  const pricingModalOpen = usePoloStore((s) => s.pricingModalOpen);
  const pricingModalTab = usePoloStore((s) => s.pricingModalTab);
  const demoProUnlocked = usePoloStore((s) => s.demoProUnlocked);
  const openPricingModal = usePoloStore((s) => s.openPricingModal);
  const closePricingModal = usePoloStore((s) => s.closePricingModal);
  const toggleDemoProUnlocked = usePoloStore((s) => s.toggleDemoProUnlocked);

  if (!pricingModalOpen) return null;

  const tabs: { id: PricingModalTab; label: string; icon: typeof Sparkles }[] =
    [
      { id: 'learners', label: 'One-Time Passes', icon: Sparkles },
      { id: 'schools', label: 'TVET & Schools', icon: GraduationCap },
      { id: 'tools', label: 'OBD, Fluids & Garages', icon: Wrench },
    ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="PoloLab Uganda Academy Pricing and Tools"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={closePricingModal}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-5 py-3.5">
          <div>
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              PoloLab Uganda Automotive Academy
            </h2>
            <p className="text-xs text-[var(--ink-muted)]">
              Zero subscriptions · One-time lifetime unlocks via MTN MoMo,
              Airtel Money &amp; Card
            </p>
          </div>
          <button
            type="button"
            onClick={closePricingModal}
            aria-label="Close modal"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-3 gap-1 border-b border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-5 py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = pricingModalTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => openPricingModal(tab.id)}
                className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? 'border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--accent-primary)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="studio-scroll flex-1 overflow-y-auto p-5">
          {pricingModalTab === 'learners' && (
            <div className="space-y-4">
              <div className="grid gap-3 md:grid-cols-3">
                {/* Free Starter */}
                <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-4">
                  <div>
                    <div className="text-xs font-bold text-[var(--ink-muted)] uppercase">
                      Free Starter
                    </div>
                    <div className="mt-1 font-mono text-2xl font-extrabold text-[var(--ink-primary)]">
                      UGX 0
                    </div>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">
                      No account needed · Instant 3D browser access
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-[var(--ink-secondary)]">
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        First 3 core chapters free forever
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        Interactive 3D cutaway &amp; 2D schematics
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        Low-data WebGL mode for 4G phones
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Single-Vehicle Pass */}
                <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-4">
                  <div>
                    <div className="text-xs font-bold text-[var(--accent-primary)] uppercase">
                      Single-Vehicle Pass
                    </div>
                    <div className="mt-1 font-mono text-2xl font-extrabold text-[var(--ink-primary)]">
                      UGX 20,000
                    </div>
                    <p className="mt-1 text-xs text-[var(--ink-muted)]">
                      One-time · Lifetime access for 1 vehicle model
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-[var(--ink-secondary)]">
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        All 5+ RHD systems for your chosen car
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        Full OBD-II / VCDS / Techstream fault codes
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        Verified fluid specs &amp; counterfeit-part alerts
                      </li>
                    </ul>
                  </div>
                </div>

                {/* All-Access Academy Pass (Spark to Wheels Parchment Highlight) */}
                <div className="flex flex-col justify-between rounded-2xl border-2 border-[#b83b28]/60 bg-[#f7f3ea] p-4 text-[#24211d] shadow-md dark:border-amber-400/50 dark:bg-[#1e1a12] dark:text-amber-50">
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold uppercase">
                        All-Access Academy
                      </span>
                      <span className="rounded bg-[#b83b28] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                        40% OFF
                      </span>
                    </div>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="font-mono text-2xl font-extrabold text-[#16222e] dark:text-amber-200">
                        UGX 35,000
                      </span>
                      <span className="font-mono text-xs text-[#736b5e] line-through dark:text-amber-200/60">
                        60,000
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#5a5347] dark:text-amber-100/75">
                      One-time lifetime unlock · No monthly fees
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs">
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                        All Core 3D Engineering Chapters (32 lessons)
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                        Every Uganda Fleet Track (VW, Fielder, Aqua, Prado,
                        Subaru, Mazda)
                      </li>
                      <li className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                        Linked permanently to Google account or phone
                      </li>
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={toggleDemoProUnlocked}
                    className="mt-4 w-full rounded-xl bg-[#174e67] px-3 py-2 text-xs font-bold text-white transition hover:opacity-90 dark:bg-sky-500 dark:text-slate-950 cursor-pointer"
                  >
                    {demoProUnlocked
                      ? 'Disable Pro Preview State'
                      : 'Preview Pro Unlocked (Demo)'}
                  </button>
                </div>
              </div>

              {/* Uganda Mobile Money Rails Banner */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-4 py-3 text-xs">
                <div className="flex items-center gap-2 font-semibold text-[var(--ink-primary)]">
                  <Smartphone className="h-4 w-4 text-[var(--accent-primary)]" />
                  <span>Planned Uganda Checkout Rails (Phase C):</span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] font-bold">
                  <span className="rounded-md bg-amber-400/25 px-2 py-0.5 text-amber-800 dark:text-amber-300">
                    MTN MoMo
                  </span>
                  <span className="rounded-md bg-rose-500/20 px-2 py-0.5 text-rose-700 dark:text-rose-300">
                    Airtel Money
                  </span>
                  <span className="rounded-md bg-sky-500/15 px-2 py-0.5 text-sky-700 dark:text-sky-300">
                    Flutterwave / Pesapal (BoU PSO)
                  </span>
                </div>
              </div>
            </div>
          )}

          {pricingModalTab === 'schools' && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-primary)] uppercase">
                      <Building2 className="h-4 w-4" />
                      TVET Institutes, Driving Schools &amp; Garages
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold text-[var(--ink-primary)]">
                      Institutional Classroom &amp; Workshop License
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      Built for formal NCAM automotive colleges (Nakawa VTC,
                      Ntinda VTI, Lugogo VTI, Lake Katwe TI), UVTAB/DIT
                      modular assessment centers, and Kisekka/Katwe workshop
                      apprentice training.
                    </p>
                  </div>
                  <div className="shrink-0 rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] px-3 py-2 text-right">
                    <div className="font-mono text-sm font-extrabold text-[var(--ink-primary)]">
                      UGX 500k – 1.5M
                    </div>
                    <div className="text-[10px] text-[var(--ink-muted)]">
                      per year · 25–100 seats
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {[
                    'Projector-ready Light Blueprint classroom mode',
                    'UVTAB & DIT Worker’s PAS aligned diagnostic checks',
                    'RHD Ugandan fleet focus (1NZ-FE, Aqua Hybrid, 1KD-FTV)',
                    'Zero heavy GLB downloads — runs on school computer labs',
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] p-2.5 text-xs text-[var(--ink-primary)]"
                    >
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {pricingModalTab === 'tools' && (
            <div className="space-y-3">
              <p className="text-xs text-[var(--ink-muted)]">
                Adapting Spark to Wheels’ hardware-kit layer for Uganda:
                verified diagnostic tools, genuine fluid specifications, and
                vetted local specialist workshops.
              </p>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-primary)]">
                    <Cpu className="h-4 w-4" />
                    OBD-II Scanners
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    Curated ELM327 Bluetooth, ThinkDiag, and Autel scanners
                    tested for Toyota Techstream &amp; VW VCDS fault reading in
                    Kampala.
                  </p>
                  <div className="mt-2 font-mono text-[10px] font-semibold text-[var(--ink-muted)]">
                    Est. UGX 45,000 – 380,000
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-primary)]">
                    <Droplets className="h-4 w-4" />
                    Genuine Fluids &amp; Parts
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    Exact spec sheets (VW G 004 000 M2 green PS fluid, JWS 3309
                    ATF, 6LL Cupra solid bushes, Toyota WS &amp; CVT-FE) linked
                    to vetted genuine dealers.
                  </p>
                  <div className="mt-2 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                    Anti-Counterfeit Verified Specs
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-primary)]">
                    <MapPin className="h-4 w-4" />
                    Vetted UG Garages
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    Specialist directory for Hybrid HV battery conditioning,
                    CVT/09G servicing, Subaru boxers, and VW diagnostics in
                    Kampala, Entebbe, Jinja &amp; Mbarara.
                  </p>
                  <div className="mt-2 font-mono text-[10px] font-semibold text-[var(--ink-muted)]">
                    Partner Onboarding Open
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
