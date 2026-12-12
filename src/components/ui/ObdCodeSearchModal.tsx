'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  Cpu,
  Crosshair,
  Droplets,
  Gauge,
  Search,
  Wrench,
  X,
} from 'lucide-react';
import {
  decodeObdPrefix,
  POPULAR_UGANDA_CODES,
  searchUnifiedObd,
  type ObdResultKind,
} from '@/lib/obdIndex';
import { getVehicleById } from '@/data/vehicles';
import { usePoloStore } from '@/store/usePoloStore';

const KIND_TABS: { id: 'all' | ObdResultKind; label: string }[] = [
  { id: 'all', label: 'All Results' },
  { id: 'dash-light', label: 'Dash Lights' },
  { id: 'part-3d', label: '3D Parts' },
  { id: 'service-lab', label: 'Service Labs' },
  { id: 'glossary', label: 'Luganda / Swahili' },
];

export default function ObdCodeSearchModal() {
  const obdSearchOpen = usePoloStore((s) => s.obdSearchOpen);
  const activeVehicleId = usePoloStore((s) => s.activeVehicleId);
  const setObdSearchOpen = usePoloStore((s) => s.setObdSearchOpen);
  const jumpToFaultPart = usePoloStore((s) => s.jumpToFaultPart);
  const openDashLights = usePoloStore((s) => s.openDashLights);
  const launchServiceGuide = usePoloStore((s) => s.launchServiceGuide);
  const setGlossaryOpen = usePoloStore((s) => s.setGlossaryOpen);

  const [query, setQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<'all' | ObdResultKind>('all');
  const [onlyCurrentCar, setOnlyCurrentCar] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const vehicle = getVehicleById(activeVehicleId);

  useEffect(() => {
    if (!obdSearchOpen) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setObdSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [obdSearchOpen, setObdSearchOpen]);

  const decoded = useMemo(() => decodeObdPrefix(query), [query]);
  const results = useMemo(
    () =>
      searchUnifiedObd(
        query,
        kindFilter,
        onlyCurrentCar ? activeVehicleId : null,
      ),
    [query, kindFilter, onlyCurrentCar, activeVehicleId],
  );

  if (!obdSearchOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Unified OBD-II, VCDS and Techstream Fault Code Lookup"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 sm:p-4 backdrop-blur-xs"
      onClick={() => setObdSearchOpen(false)}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-[var(--ink-primary)] sm:text-lg">
                Unified OBD-II / VCDS / Techstream Code Lookup
              </h2>
              <p className="text-xs text-[var(--ink-muted)]">
                Type any scanner code (P0571, 00566, P0A80, P2764) or symptom to
                jump straight to the 3D part, DIY test &amp; UGX fix
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setObdSearchOpen(false)}
            aria-label="Close OBD search"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Search Box + Quick Popular Uganda Codes */}
        <div className="space-y-2.5 border-b border-[var(--border-card)] bg-[var(--bg-card)] px-5 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-[220px] flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--accent-primary)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type OBD / VCDS code or symptom (e.g. P0571, P0016, 00566, standpipe, T-BELT, DPF)..."
                className="w-full rounded-xl border-2 border-[var(--accent-primary)]/40 bg-[var(--bg-card-subtle)] py-2 pr-8 pl-9 font-mono text-xs font-semibold text-[var(--ink-primary)] placeholder:font-sans placeholder:font-normal placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setOnlyCurrentCar((v) => !v)}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                onlyCurrentCar
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                  : 'border-[var(--border-card)] bg-[var(--bg-card-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {vehicle.make === 'Volkswagen' ? 'VW' : vehicle.make}{' '}
              {vehicle.model.split('/')[0].trim()} Only
            </button>
          </div>

          {/* Popular Kampala Scanner Codes */}
          <div className="studio-scroll flex items-center gap-1.5 overflow-x-auto pb-0.5">
            <span className="shrink-0 font-mono text-[10px] font-bold text-[var(--ink-muted)] uppercase">
              Top UG Codes:
            </span>
            {POPULAR_UGANDA_CODES.map((chip) => (
              <button
                key={chip.code}
                type="button"
                onClick={() => setQuery(chip.code)}
                title={chip.label}
                className="shrink-0 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--accent-control)] transition hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary-soft)] cursor-pointer"
              >
                {chip.code}
              </button>
            ))}
          </div>

          {/* Kind Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {KIND_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setKindFilter(tab.id)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  kindFilter === tab.id
                    ? 'bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]'
                    : 'border border-[var(--border-card)] bg-[var(--bg-card-subtle)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results Body */}
        <div className="studio-scroll flex-1 space-y-2.5 overflow-y-auto p-5">
          {/* Live SAE OBD-II Code Structure Decoder */}
          {decoded && (
            <div className="rounded-xl border border-sky-500/40 bg-sky-500/10 p-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-extrabold text-sky-800 dark:text-sky-200">
                  OBD-II Structure Decoder: {decoded.code}
                </span>
                <span className="rounded bg-sky-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-800 dark:text-sky-200">
                  SAE J2012
                </span>
              </div>
              <div className="mt-1.5 grid gap-1 text-[11px] text-[var(--ink-secondary)] sm:grid-cols-3">
                <div>
                  <strong className="text-[var(--ink-primary)]">System:</strong>{' '}
                  {decoded.system}
                </div>
                <div>
                  <strong className="text-[var(--ink-primary)]">Type:</strong>{' '}
                  {decoded.scope}
                </div>
                <div>
                  <strong className="text-[var(--ink-primary)]">
                    Circuit:
                  </strong>{' '}
                  {decoded.subsystem}
                </div>
              </div>
            </div>
          )}

          {results.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[var(--border-card)] p-6 text-center text-xs text-[var(--ink-muted)]">
              No exact Uganda fleet match found for{' '}
              <strong className="font-mono text-[var(--ink-primary)]">
                {query}
              </strong>
              . Try searching a shorter prefix (e.g. <span className="font-mono">P030</span>), switch off the
              current-car filter, or check the SAE J2012 decoder above.
            </div>
          ) : (
            results.map((item) => {
              const Icon =
                item.kind === 'dash-light'
                  ? Gauge
                  : item.kind === 'service-lab'
                    ? Droplets
                    : item.kind === 'glossary'
                      ? BookMarked
                      : Wrench;

              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3.5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <Icon className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                        <span className="rounded bg-[var(--bg-card)] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[var(--ink-muted)] uppercase">
                          {item.vehicleLabel}
                        </span>
                        {item.estimatedUgx && (
                          <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-700 dark:text-emerald-300">
                            {item.estimatedUgx}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 text-xs font-bold text-[var(--ink-primary)] sm:text-sm">
                        {item.title}
                      </h3>
                      <div className="text-[11px] text-[var(--ink-muted)]">
                        {item.subtitle}
                      </div>
                    </div>

                    {/* 1-Click Jump Buttons */}
                    <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                      {item.kind === 'dash-light' && item.dashLightId && (
                        <button
                          type="button"
                          onClick={() => {
                            setObdSearchOpen(false);
                            openDashLights(item.dashLightId ?? null);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-amber-500/50 bg-amber-500/15 px-2.5 py-1 text-[11px] font-bold text-amber-900 dark:text-amber-200 hover:bg-amber-500/25 cursor-pointer"
                        >
                          <Gauge className="h-3 w-3" />
                          <span>Triage</span>
                        </button>
                      )}

                      {item.kind === 'service-lab' &&
                        item.vehicleId &&
                        item.moduleId && (
                          <button
                            type="button"
                            onClick={() => {
                              setObdSearchOpen(false);
                              launchServiceGuide(
                                item.vehicleId!,
                                item.moduleId!,
                              );
                            }}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-emerald-700 cursor-pointer"
                          >
                            <Droplets className="h-3 w-3" />
                            <span>Open 3D Service</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        )}

                      {(item.kind === 'dash-light' || item.kind === 'part-3d') &&
                        item.vehicleId &&
                        item.moduleId && (
                          <button
                            type="button"
                            onClick={() =>
                              jumpToFaultPart(
                                item.vehicleId!,
                                item.moduleId!,
                                item.partId,
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent-primary)] px-2.5 py-1 text-[11px] font-bold text-white hover:opacity-90 cursor-pointer"
                          >
                            <Crosshair className="h-3 w-3" />
                            <span>Inspect 3D</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        )}

                      {item.kind === 'glossary' && (
                        <button
                          type="button"
                          onClick={() => {
                            setObdSearchOpen(false);
                            setGlossaryOpen(true);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-primary)] cursor-pointer"
                        >
                          <span>Glossary →</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Codes + Luganda/Swahili Tags */}
                  {(item.codes.length > 0 || item.luganda) && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {item.codes.map((code) => (
                        <span
                          key={code}
                          className="rounded border border-[var(--border-card)] bg-[var(--bg-card)] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[var(--accent-control)]"
                        >
                          {code}
                        </span>
                      ))}
                      {item.luganda && (
                        <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:text-amber-300">
                          Luganda: {item.luganda}
                        </span>
                      )}
                      {item.swahili && (
                        <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800 dark:text-emerald-300">
                          Swahili: {item.swahili}
                        </span>
                      )}
                    </div>
                  )}

                  <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                    <strong className="text-[var(--ink-primary)]">
                      {item.kind === 'dash-light' ? 'DIY Check: ' : 'Note: '}
                    </strong>
                    {item.diyOrTip}
                  </p>
                  {item.fixOrSpec && (
                    <p className="mt-1 text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                      <strong className="text-emerald-700 dark:text-emerald-400">
                        {item.kind === 'service-lab' ? 'Spec: ' : 'Fix: '}
                      </strong>
                      {item.fixOrSpec}
                    </p>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
