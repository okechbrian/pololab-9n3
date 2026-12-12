'use client';

import { useMemo, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Crosshair,
  Gauge,
  Search,
  Wrench,
  X,
} from 'lucide-react';
import { DASH_WARNING_LIGHTS } from '@/data/curriculum/dashLights';
import { getVehicleById } from '@/data/vehicles';
import { usePoloStore } from '@/store/usePoloStore';

export default function DashLightTriageModal() {
  const dashLightsOpen = usePoloStore((s) => s.dashLightsOpen);
  const activeDashLightId = usePoloStore((s) => s.activeDashLightId);
  const activeVehicleId = usePoloStore((s) => s.activeVehicleId);
  const closeDashLights = usePoloStore((s) => s.closeDashLights);
  const jumpToFaultPart = usePoloStore((s) => s.jumpToFaultPart);

  const [scope, setScope] = useState<'current' | 'all'>('current');
  const [query, setQuery] = useState('');
  const [selectedLightId, setSelectedLightId] = useState<string | null>(null);
  const [activeSymptom, setActiveSymptom] = useState<string | null>(null);

  const vehicle = getVehicleById(activeVehicleId);

  const visibleLights = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DASH_WARNING_LIGHTS.filter((light) => {
      if (scope === 'current' && light.vehicleId !== activeVehicleId) {
        return false;
      }
      if (!q) return true;
      return (
        light.code.toLowerCase().includes(q) ||
        light.name.toLowerCase().includes(q) ||
        light.whatItMeans.toLowerCase().includes(q) ||
        light.symptoms.some((s) => s.toLowerCase().includes(q)) ||
        light.causes.some(
          (c) =>
            c.title.toLowerCase().includes(q) ||
            c.fix.toLowerCase().includes(q) ||
            c.obdCodes.some((code) => code.toLowerCase().includes(q)),
        )
      );
    });
  }, [scope, activeVehicleId, query]);

  if (!dashLightsOpen) return null;

  const effectiveLightId =
    selectedLightId ??
    activeDashLightId ??
    visibleLights[0]?.id ??
    DASH_WARNING_LIGHTS[0].id;

  const currentLight =
    visibleLights.find((l) => l.id === effectiveLightId) ??
    DASH_WARNING_LIGHTS.find((l) => l.id === effectiveLightId) ??
    visibleLights[0] ??
    DASH_WARNING_LIGHTS[0];

  const matchingCauses = activeSymptom
    ? currentLight.causes.filter((c) => c.symptomTags.includes(activeSymptom))
    : currentLight.causes;

  const displayedCauses =
    matchingCauses.length > 0 ? matchingCauses : currentLight.causes;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Dashboard Warning Lights and EPC Fault Triage"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 sm:p-4 backdrop-blur-xs"
      onClick={closeDashLights}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
              <Gauge className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-[var(--ink-primary)] sm:text-lg">
                Dashboard Warning Lights &amp; EPC Fault Triage
              </h2>
              <p className="text-xs text-[var(--ink-muted)]">
                Pick the glowing light on your instrument cluster → select your
                symptom → get the exact Uganda DIY test, UGX fix &amp; 3D part
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeDashLights}
            aria-label="Close dashboard warning lights triage"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Search + Vehicle Scope Bar */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border-card)] bg-[var(--bg-card)] px-5 py-2.5">
          <div className="relative min-w-[200px] flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search EPC, PRNDS, brake switch, P0571, overheat, airbag, DPF..."
              className="w-full rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] py-1.5 pr-3 pl-8 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-1 rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-1 text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => {
                setScope('current');
                setSelectedLightId(null);
                setActiveSymptom(null);
              }}
              className={`rounded-lg px-2.5 py-1 transition cursor-pointer ${
                scope === 'current'
                  ? 'bg-[var(--bg-card)] text-[var(--accent-primary)] shadow-xs'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {vehicle.make === 'Volkswagen' ? 'VW' : vehicle.make}{' '}
              {vehicle.model.split('/')[0].trim()} (
              {
                DASH_WARNING_LIGHTS.filter((l) => l.vehicleId === activeVehicleId)
                  .length
              }
              )
            </button>
            <button
              type="button"
              onClick={() => {
                setScope('all');
                setActiveSymptom(null);
              }}
              className={`rounded-lg px-2.5 py-1 transition cursor-pointer ${
                scope === 'all'
                  ? 'bg-[var(--bg-card)] text-[var(--accent-primary)] shadow-xs'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              All 6 Uganda Cars ({DASH_WARNING_LIGHTS.length})
            </button>
          </div>
        </div>

        {/* Instrument Cluster Light Strip */}
        <div className="studio-scroll flex items-center gap-1.5 overflow-x-auto border-b border-[var(--border-card)] bg-[#0f172a] px-5 py-2.5">
          {visibleLights.map((light) => {
            const isSelected = light.id === currentLight.id;
            const isRed = light.color === 'red';
            return (
              <button
                key={light.id}
                type="button"
                onClick={() => {
                  setSelectedLightId(light.id);
                  setActiveSymptom(null);
                }}
                className={`flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-extrabold transition cursor-pointer ${
                  isSelected
                    ? isRed
                      ? 'border-rose-400 bg-rose-500/25 text-rose-200 shadow-md ring-2 ring-rose-500/40'
                      : 'border-amber-400 bg-amber-500/25 text-amber-200 shadow-md ring-2 ring-amber-400/40'
                    : isRed
                      ? 'border-rose-500/30 bg-rose-950/40 text-rose-300/80 hover:border-rose-400/70'
                      : 'border-amber-500/30 bg-amber-950/35 text-amber-300/80 hover:border-amber-400/70'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    isRed ? 'bg-rose-500 animate-pulse' : 'bg-amber-400'
                  }`}
                />
                <span>{light.code}</span>
              </button>
            );
          })}
        </div>

        {/* Detailed Triage Body */}
        <div className="studio-scroll flex-1 space-y-4 overflow-y-auto p-5">
          {/* Active Light Header & Drive-Safety Banner */}
          <div
            className={`rounded-2xl border p-4 ${
              currentLight.urgency === 'STOP IMMEDIATELY'
                ? 'border-rose-500/50 bg-rose-500/10'
                : currentLight.urgency === 'DRIVE WITH CARE'
                  ? 'border-amber-500/50 bg-amber-500/10'
                  : 'border-sky-500/40 bg-sky-500/10'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-lg px-2.5 py-1 font-mono text-xs font-black ${
                    currentLight.color === 'red'
                      ? 'bg-rose-600 text-white'
                      : 'bg-amber-500 text-slate-950'
                  }`}
                >
                  {currentLight.code}
                </span>
                <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {currentLight.name}
                </h3>
              </div>

              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                  currentLight.urgency === 'STOP IMMEDIATELY'
                    ? 'bg-rose-600 text-white'
                    : currentLight.urgency === 'DRIVE WITH CARE'
                      ? 'bg-amber-500/25 text-amber-900 dark:text-amber-200'
                      : 'bg-sky-500/20 text-sky-800 dark:text-sky-200'
                }`}
              >
                {currentLight.urgency === 'STOP IMMEDIATELY' ? (
                  <AlertOctagon className="h-3 w-3" />
                ) : (
                  <AlertTriangle className="h-3 w-3" />
                )}
                {currentLight.urgency}
              </span>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
              <strong className="text-[var(--ink-primary)]">
                What it means:
              </strong>{' '}
              {currentLight.whatItMeans}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-primary)]">
              <strong>Can you drive?</strong> {currentLight.canDriveNote}
            </p>
          </div>

          {/* Interactive Symptom Filter */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
                1. Tap What Your Car Is Doing (Filter Causes)
              </span>
              {activeSymptom && (
                <button
                  type="button"
                  onClick={() => setActiveSymptom(null)}
                  className="text-[11px] font-semibold text-[var(--accent-primary)] hover:underline cursor-pointer"
                >
                  Show all causes
                </button>
              )}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {currentLight.symptoms.map((sym) => {
                const isPicked = activeSymptom === sym;
                return (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => setActiveSymptom(isPicked ? null : sym)}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                      isPicked
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white shadow-xs'
                        : 'border-[var(--border-card)] bg-[var(--bg-card-subtle)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)]'
                    }`}
                  >
                    {sym}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Ranked Causes & Fixes */}
          <div className="space-y-3">
            <div className="text-[11px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
              2. Ranked Causes &amp; Exact Fixes ({displayedCauses.length}{' '}
              {displayedCauses.length === 1 ? 'Match' : 'Matches'} · Cheapest /
              Most Common First)
            </div>

            {displayedCauses.map((cause) => (
              <div
                key={`${currentLight.id}-${cause.rank}`}
                className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent-primary)] font-mono text-xs font-bold text-white">
                      #{cause.rank}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-[var(--ink-primary)]">
                        {cause.title}
                      </h4>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        <span
                          className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                            cause.likelihood === 'Very Common'
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                              : cause.likelihood === 'Critical Check'
                                ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                                : 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
                          }`}
                        >
                          {cause.likelihood}
                        </span>
                        <span className="rounded-md border border-[var(--border-card)] bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--ink-primary)]">
                          Est. {cause.estimatedUgx}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      jumpToFaultPart(
                        currentLight.vehicleId,
                        cause.targetModuleId,
                        cause.targetPartId,
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-3 py-1.5 text-xs font-bold text-white transition hover:opacity-90 cursor-pointer"
                  >
                    <Crosshair className="h-3.5 w-3.5" />
                    <span>Inspect in 3D</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  <div className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] p-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    <div className="flex items-center gap-1 font-bold text-[var(--ink-primary)]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                      <span>2-Minute DIY Check</span>
                    </div>
                    <p className="mt-1">{cause.diyTest}</p>
                  </div>

                  <div className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] p-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    <div className="flex items-center gap-1 font-bold text-[var(--ink-primary)]">
                      <Wrench className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Exact Fix</span>
                    </div>
                    <p className="mt-1">{cause.fix}</p>
                  </div>
                </div>

                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[10px] font-bold text-[var(--ink-muted)]">
                    VCDS / OBD:
                  </span>
                  {cause.obdCodes.map((code) => (
                    <span
                      key={code}
                      className="rounded border border-[var(--border-card)] bg-[var(--bg-card)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-control)]"
                    >
                      {code}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
