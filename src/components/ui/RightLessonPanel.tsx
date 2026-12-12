'use client';

import { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Box,
  Cpu,
  Droplets,
  Eye,
  Gauge,
  Layers,
  ListOrdered,
  Pause,
  Play,
  SkipForward,
  Sliders,
  Tag,
  Wrench,
  X,
} from 'lucide-react';
import { getPartById, MODULES_BY_ID } from '@/data/modules';
import { getVehicleById } from '@/data/vehicles';
import { MODULE_STEPS } from '@/data/curriculum/steps';
import { livePhaseRef, usePoloStore } from '@/store/usePoloStore';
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
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const cutawayMode = usePoloStore((s) => s.cutawayMode);
  const explodedView = usePoloStore((s) => s.explodedView);
  const showLabels = usePoloStore((s) => s.showLabels);
  const stepHoldMode = usePoloStore((s) => s.stepHoldMode);
  const mobileDrawerOpen = usePoloStore((s) => s.mobileDrawerOpen);

  const setActiveModule = usePoloStore((s) => s.setActiveModule);
  const selectPart = usePoloStore((s) => s.selectPart);
  const focusSelectedPart = usePoloStore((s) => s.focusSelectedPart);
  const setRightTab = usePoloStore((s) => s.setRightTab);
  const togglePlay = usePoloStore((s) => s.togglePlay);
  const setSpeed = usePoloStore((s) => s.setSpeed);
  const toggleCutaway = usePoloStore((s) => s.toggleCutaway);
  const toggleExploded = usePoloStore((s) => s.toggleExploded);
  const toggleLabels = usePoloStore((s) => s.toggleLabels);
  const toggleStepHold = usePoloStore((s) => s.toggleStepHold);
  const triggerStepAdvance = usePoloStore((s) => s.triggerStepAdvance);
  const setMobileDrawerOpen = usePoloStore((s) => s.setMobileDrawerOpen);
  const openDashLights = usePoloStore((s) => s.openDashLights);

  const [hudPhase, setHudPhase] = useState({ crankDeg: 0, firingCyl: 1, cvtRatio: 1.42 });
  useEffect(() => {
    const sync = () =>
      setHudPhase({
        crankDeg: livePhaseRef.crankDeg,
        firingCyl: livePhaseRef.firingCyl,
        cvtRatio: livePhaseRef.cvtRatio,
      });
    sync();
    if (!isPlaying) return;
    const id = window.setInterval(sync, 220);
    return () => window.clearInterval(id);
  }, [isPlaying, activeModuleId]);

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

  const defaultReadouts: SensorReadoutSpec[] = [
    {
      label: 'Engine RPM',
      pid: 'G28 Crank',
      unit: 'rpm',
      nominal: 780,
      amplitude: 12,
      speedScale: 1200,
      decimals: 0,
      normalRange: '720–840 idle',
    },
    {
      label: 'System Voltage',
      pid: 'Alt / J500',
      unit: 'V',
      nominal: 14.18,
      amplitude: 0.08,
      decimals: 2,
      normalRange: '13.8–14.4 V',
    },
  ];

  const activeReadouts =
    selectedPart?.liveReadouts && selectedPart.liveReadouts.length > 0
      ? selectedPart.liveReadouts
      : defaultReadouts;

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
      {/* 6-Tab Header (Overview / Steps / Faults / Service DIY / Quiz / Controls) */}
      <div className="grid grid-cols-6 gap-0.5 border-b border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-1.5">
        {[
          { id: 'overview' as const, label: 'Overview', icon: BookOpen },
          { id: 'steps' as const, label: 'Steps', icon: ListOrdered },
          { id: 'diagnostics' as const, label: 'Faults', icon: Wrench },
          { id: 'service' as const, label: 'Service', icon: Droplets },
          { id: 'quiz' as const, label: 'Quiz', icon: Award },
          { id: 'controls' as const, label: 'Controls', icon: Sliders },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = rightTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setRightTab(tab.id)}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-[9.5px] font-semibold transition cursor-pointer ${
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
          </div>
        )}

        {rightTab === 'steps' && (
          <div className="space-y-2.5">
            <p className="text-xs text-[var(--ink-muted)]">
              Follow the mechanical sequence step by step. Click any card to
              spotlight and zoom into that component in 3D.
            </p>
            {activeSteps.map((step) => {
              const isHighlighted =
                step.highlightPartId && selectedPartId === step.highlightPartId;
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

        {rightTab === 'controls' && (
          <div className="space-y-4">
            <div className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--ink-primary)]">
                  Simulation Speed
                </span>
                <span className="tabular-nums font-mono text-xs font-bold text-[var(--accent-control)]">
                  {speed.toFixed(1)}×
                </span>
              </div>
              <input
                type="range"
                min={0.1}
                max={2.0}
                step={0.1}
                value={speed}
                onChange={(e) => setSpeed(parseFloat(e.target.value))}
                aria-label="Animation speed"
                className="studio-range mt-2.5 w-full"
              />
              <div className="mt-1 flex justify-between text-[10px] text-[var(--ink-muted)]">
                <span>0.1× Slow-Mo</span>
                <span>1.0× Nominal</span>
                <span>2.0× Load</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                  isPlaying
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                    : 'border-[var(--border-card)] bg-[var(--bg-card-subtle)] text-[var(--ink-primary)]'
                }`}
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    Play
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={toggleCutaway}
                className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                  cutawayMode
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                    : 'border-[var(--border-card)] bg-[var(--bg-card-subtle)] text-[var(--ink-secondary)]'
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                Cutaway
              </button>

              <button
                type="button"
                onClick={toggleExploded}
                className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                  explodedView
                    ? 'border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-300'
                    : 'border-[var(--border-card)] bg-[var(--bg-card-subtle)] text-[var(--ink-secondary)]'
                }`}
              >
                {explodedView ? (
                  <Layers className="h-3.5 w-3.5" />
                ) : (
                  <Box className="h-3.5 w-3.5" />
                )}
                Exploded
              </button>

              <button
                type="button"
                onClick={toggleLabels}
                className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                  showLabels
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                    : 'border-[var(--border-card)] bg-[var(--bg-card-subtle)] text-[var(--ink-secondary)]'
                }`}
              >
                <Tag className="h-3.5 w-3.5" />
                Labels
              </button>
            </div>

            {/* Classroom Step-Hold & Live Phase HUD (Spark to Wheels style) */}
            <div className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[var(--ink-primary)]">
                  Classroom Step-Hold
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={toggleStepHold}
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold transition cursor-pointer ${
                      stepHoldMode
                        ? 'bg-[var(--accent-primary)] text-white'
                        : 'border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-muted)]'
                    }`}
                  >
                    {stepHoldMode ? 'HOLD ON' : 'HOLD OFF'}
                  </button>
                  {stepHoldMode && (
                    <button
                      type="button"
                      onClick={triggerStepAdvance}
                      className="inline-flex items-center gap-1 rounded-md bg-[var(--accent-control)] px-2 py-0.5 font-mono text-[10px] font-bold text-white cursor-pointer"
                    >
                      Next <SkipForward className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2 font-mono text-[10px]">
                <div className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] px-2.5 py-1.5">
                  <div className="text-[9px] text-[var(--ink-muted)]">
                    {activeModuleId === 'fielder-super-cvti'
                      ? 'CVT Pulley Ratio'
                      : 'Crank Cycle (720°)'}
                  </div>
                  <div className="tabular-nums font-bold text-[var(--ink-primary)]">
                    {activeModuleId === 'fielder-super-cvti'
                      ? `${hudPhase.cvtRatio.toFixed(2)} : 1`
                      : `${hudPhase.crankDeg}° · Turn ${hudPhase.crankDeg < 360 ? '1' : '2'}/2`}
                  </div>
                </div>
                <div className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] px-2.5 py-1.5">
                  <div className="text-[9px] text-[var(--ink-muted)]">
                    Active Firing
                  </div>
                  <div className="tabular-nums font-bold text-[var(--accent-primary)]">
                    Cylinder #{hudPhase.firingCyl} (1-3-4-2)
                  </div>
                </div>
              </div>
            </div>

            {/* Live Telemetry Readout */}
            <LiveTelemetryCard
              readouts={activeReadouts}
              isPlaying={isPlaying}
              speed={speed}
            />
          </div>
        )}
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
