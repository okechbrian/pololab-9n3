'use client';

import { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Cpu,
  Droplets,
  Gauge,
  Wrench,
  X,
} from 'lucide-react';
import { getPartById, MODULES_BY_ID } from '@/data/modules';
import { getVehicleById } from '@/data/vehicles';
import { MODULE_STEPS } from '@/data/curriculum/steps';
import { usePoloStore } from '@/store/usePoloStore';
import type { SensorReadoutSpec } from '@/types/polo';
import ModuleSchematics from './ModuleSchematics';
import ModuleQuizPanel from './ModuleQuizPanel';
import ServiceGuidePanel from './ServiceGuidePanel';

function LiveTelemetryCard({
  readouts,
  isPlaying,
  speed,
}: {
  readouts: SensorReadoutSpec[];
  isPlaying: boolean;
  speed: number;
}) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setTick((t) => t + 1);
    }, 250);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  return (
    <div className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)]">
          <Activity className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          Live OBD-II / VCDS Telemetry
        </span>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
            isPlaying
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isPlaying ? 'animate-pulse bg-emerald-500' : 'bg-amber-500'
            }`}
          />
          {isPlaying ? 'LIVE' : 'PAUSED'}
        </span>
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-2">
        {readouts.map((spec, idx) => {
          const val =
            spec.nominal +
            (spec.speedScale ?? 0) * (speed - 1) +
            Math.sin(tick * (0.45 + idx * 0.2) + idx * 1.3) * spec.amplitude;
          const formatted = val.toFixed(spec.decimals ?? 0);
          return (
            <div
              key={spec.pid}
              className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] px-2.5 py-2"
            >
              <div className="truncate text-[10px] font-medium text-[var(--ink-muted)]">
                {spec.label}
              </div>
              <div className="tabular-nums mt-0.5 font-mono text-sm font-bold text-[var(--ink-primary)]">
                {formatted}{' '}
                <span className="text-[11px] font-normal text-[var(--accent-primary)]">
                  {spec.unit}
                </span>
              </div>
              <div className="mt-0.5 truncate font-mono text-[9px] text-[var(--ink-muted)]">
                {spec.pid}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function RightLessonPanel() {
  const activeVehicleId = usePoloStore((s) => s.activeVehicleId);
  const activeModuleId = usePoloStore((s) => s.activeModuleId);
  const selectedPartId = usePoloStore((s) => s.selectedPartId);
  const rightTab = usePoloStore((s) => s.rightTab);
  const learnSubTab = usePoloStore((s) => s.learnSubTab);
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const mobileDrawerOpen = usePoloStore((s) => s.mobileDrawerOpen);

  const setActiveModule = usePoloStore((s) => s.setActiveModule);
  const selectPart = usePoloStore((s) => s.selectPart);
  const focusSelectedPart = usePoloStore((s) => s.focusSelectedPart);
  const setRightTab = usePoloStore((s) => s.setRightTab);
  const setLearnSubTab = usePoloStore((s) => s.setLearnSubTab);
  const setMobileDrawerOpen = usePoloStore((s) => s.setMobileDrawerOpen);
  const openDashLights = usePoloStore((s) => s.openDashLights);

  const vehicle = getVehicleById(activeVehicleId);
  const modules = vehicle.modules;
  const activeModule = MODULES_BY_ID[activeModuleId];
  const activeSteps = MODULE_STEPS[activeModuleId] ?? [];
  const selectedPart = getPartById(activeModuleId, selectedPartId);
  const modIndex = modules.findIndex((m) => m.id === activeModuleId);
  const prevMod = modIndex > 0 ? modules[modIndex - 1] : null;
  const nextMod =
    modIndex >= 0 && modIndex < modules.length - 1
      ? modules[modIndex + 1]
      : null;

  return (
    <aside
      className={`${
        mobileDrawerOpen
          ? 'fixed inset-x-3 bottom-3 top-16 z-40 flex'
          : 'hidden lg:flex'
      } h-auto lg:h-full lg:w-[345px] xl:w-[390px] shrink-0 flex-col overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] shadow-xl lg:shadow-sm`}
    >
      {/* Mobile Close Header */}
      {mobileDrawerOpen && (
        <div className="flex items-center justify-between border-b border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-3.5 py-2 lg:hidden">
          <span className="font-display text-xs font-bold text-[var(--ink-primary)]">
            {activeModule.shortTitle} — Guide &amp; Controls
          </span>
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(false)}
            aria-label="Close lesson drawer"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-secondary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
      {/* Clean 4-Tab Header (Learn / Diagnose / Service / Quiz) */}
      <div className="grid grid-cols-4 gap-1 border-b border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-1.5">
        {[
          { id: 'overview' as const, label: 'Learn', icon: BookOpen },
          { id: 'diagnostics' as const, label: 'Diagnose', icon: Wrench },
          { id: 'service' as const, label: 'Service', icon: Droplets },
          { id: 'quiz' as const, label: 'Quiz', icon: Award },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = rightTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setRightTab(tab.id)}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-[11px] font-semibold transition cursor-pointer ${
                isActive
                  ? 'border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--accent-primary)] shadow-xs'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      <div className="studio-scroll flex-1 overflow-y-auto p-4">
        {rightTab === 'overview' && (
          <div className="space-y-4">
            {/* Clean Sub-Toggle inside Learn (Overview & Schematics | How It Works) */}
            <div className="grid grid-cols-2 gap-1 rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-1 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setLearnSubTab('overview')}
                className={`rounded-lg py-1.5 transition cursor-pointer ${
                  learnSubTab === 'overview'
                    ? 'bg-[var(--bg-card)] text-[var(--accent-primary)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                Overview &amp; Diagrams
              </button>
              <button
                type="button"
                onClick={() => setLearnSubTab('steps')}
                className={`rounded-lg py-1.5 transition cursor-pointer ${
                  learnSubTab === 'steps'
                    ? 'bg-[var(--bg-card)] text-[var(--accent-primary)] shadow-xs'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                How It Works ({activeSteps.length})
              </button>
            </div>

            {learnSubTab === 'overview' ? (
              <>
                <div className="border-l-2 border-[var(--accent-primary)] pl-3">
                  <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                    {activeModule.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {activeModule.description}
                  </p>
                </div>

                <ModuleSchematics moduleId={activeModuleId} />

                <div className="grid grid-cols-2 gap-2">
                  {activeModule.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-2.5 py-2"
                    >
                      <div className="text-[10px] text-[var(--ink-muted)]">
                        {spec.label}
                      </div>
                      <div className="tabular-nums truncate text-xs font-semibold text-[var(--ink-primary)]">
                        {spec.value}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="space-y-2.5">
                <p className="text-xs text-[var(--ink-muted)]">
                  Follow the mechanical sequence step by step. Click any card to
                  spotlight and zoom into that component in 3D.
                </p>
                {activeSteps.map((step) => {
                  const isHighlighted =
                    step.highlightPartId &&
                    selectedPartId === step.highlightPartId;
                  return (
                    <button
                      key={step.step}
                      type="button"
                      onClick={() => {
                        if (step.highlightPartId) {
                          selectPart(step.highlightPartId);
                          focusSelectedPart();
                        }
                      }}
                      className={`w-full rounded-xl border p-3 text-left transition cursor-pointer ${
                        isHighlighted
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] shadow-xs'
                          : 'border-[var(--border-card)] bg-[var(--bg-card-subtle)] hover:border-[var(--accent-primary)]/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-primary)] font-mono text-[10px] font-bold text-white">
                            {step.step}
                          </span>
                          <span className="font-display text-xs font-bold text-[var(--ink-primary)]">
                            {step.title}
                          </span>
                        </div>
                        <span className="rounded bg-[var(--bg-card)] px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-[var(--accent-primary)]">
                          {step.subtitle}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {step.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {rightTab === 'diagnostics' && (
          <div className="space-y-3.5">
            <button
              type="button"
              onClick={() =>
                openDashLights(
                  activeVehicleId === 'vw-polo-9n3' ? 'polo-epc' : null,
                )
              }
              className="flex w-full items-center justify-between gap-2 rounded-xl border border-amber-500/50 bg-amber-500/10 px-3 py-2.5 text-left transition hover:bg-amber-500/20 cursor-pointer"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Gauge className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--ink-primary)]">
                    Warning Light on Your Dash? (EPC, Oil, ABS, PRNDS)
                  </div>
                  <div className="truncate text-[10px] text-[var(--ink-secondary)]">
                    Open interactive Dashboard Triage → exact cause, DIY test &amp; UGX fix
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300" />
            </button>

            {selectedPart ? (
              <>
                <div className="flex items-start justify-between gap-2 border-b border-[var(--border-card)] pb-3">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-semibold text-[var(--accent-primary)]">
                        {selectedPart.category}
                      </span>
                      {selectedPart.vwCode && (
                        <span className="rounded bg-[var(--accent-primary-soft)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-primary)]">
                          {selectedPart.vwCode}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold text-[var(--ink-primary)]">
                      {selectedPart.name}
                    </h3>
                  </div>
                </div>

                {selectedPart.liveReadouts &&
                  selectedPart.liveReadouts.length > 0 && (
                    <LiveTelemetryCard
                      readouts={selectedPart.liveReadouts}
                      isPlaying={isPlaying}
                      speed={speed}
                    />
                  )}

                <div>
                  <h4 className="text-xs font-bold text-[var(--ink-primary)]">
                    How it connects
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {selectedPart.howItWorks}
                  </p>
                </div>

                <div>
                  <h4 className="flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Common Uganda Failure Symptoms
                  </h4>
                  <ul className="mt-1.5 space-y-1.5">
                    {selectedPart.failureSymptoms.map((symptom, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 rounded-lg border border-amber-500/25 bg-amber-500/5 px-2.5 py-2 text-xs leading-snug text-[var(--ink-primary)]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                        <span>{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedPart.maintenanceNote && (
                  <div className="rounded-xl border border-[var(--accent-primary)]/25 bg-[var(--accent-primary-soft)] p-3">
                    <h4 className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-primary)]">
                      <Wrench className="h-3.5 w-3.5" />
                      Service, Fluid &amp; Torque Notes
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-primary)]">
                      {selectedPart.maintenanceNote}
                    </p>
                  </div>
                )}

                {selectedPart.obdCodes && selectedPart.obdCodes.length > 0 && (
                  <div>
                    <h4 className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink-primary)]">
                      <Cpu className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                      Related OBD-II / VCDS Codes
                    </h4>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {selectedPart.obdCodes.map((code) => (
                        <span
                          key={code}
                          className="rounded-md border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--accent-control)]"
                        >
                          {code}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div>
                <p className="text-xs text-[var(--ink-secondary)]">
                  Select any component on the 3D cutaway or below to view
                  failure symptoms, fluid specs, and OBD codes:
                </p>
                <div className="mt-3 space-y-1.5">
                  {activeModule.parts.map((part) => (
                    <button
                      key={part.id}
                      type="button"
                      onClick={() => {
                        selectPart(part.id);
                        focusSelectedPart();
                      }}
                      className="flex w-full items-center justify-between rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-3 py-2 text-left transition hover:border-[var(--accent-primary)] cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-xs font-semibold text-[var(--ink-primary)]">
                          {part.name}
                        </div>
                        {part.vwCode && (
                          <div className="font-mono text-[10px] text-[var(--accent-primary)]">
                            {part.vwCode}
                          </div>
                        )}
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {rightTab === 'service' && <ServiceGuidePanel />}

        {rightTab === 'quiz' && <ModuleQuizPanel key={activeModuleId} />}
      </div>

      {/* Sticky Lesson Footer */}
      <div className="flex items-center justify-between gap-2 border-t border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-3.5 py-2.5">
        <span className="font-mono text-[10px] font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
          CHAPTER {activeModule.phase} OF {modules.length}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={!prevMod}
            onClick={() => prevMod && setActiveModule(prevMod.id)}
            aria-label="Previous system"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-primary)] transition disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={!nextMod}
            onClick={() => nextMod && setActiveModule(nextMod.id)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3 py-1.5 text-xs font-semibold text-white transition hover:opacity-90 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <span>{nextMod ? nextMod.shortTitle : 'Complete'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
