'use client';

import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Droplets,
  Flame,
  Info,
  Printer,
  RotateCcw,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import {
  getServiceByModuleId,
  getServicesByVehicleId,
  SERVICE_PROCEDURES,
} from '@/data/curriculum/services';
import { getVehicleById } from '@/data/vehicles';
import { usePoloStore } from '@/store/usePoloStore';
import type { GearboxSimState, ServiceProcedure } from '@/types/polo';

function evaluate09gVerdict(sim: GearboxSimState): {
  tone: 'success' | 'warn' | 'danger' | 'info';
  title: string;
  detail: string;
} {
  if (sim.selectedFluid === 'dexron3') {
    return {
      tone: 'danger',
      title: 'WRONG FLUID: Dexron III Selected!',
      detail:
        'Red Dexron II/III lacks JWS 3309 friction modifiers — causes hot 2→3 shift flare, solenoid sticking, and torque converter shudder. Switch to VW G 055 025 A2 / Toyota Type T-IV!',
    };
  }
  if (sim.fillHoseConnected && !sim.standpipeInstalled) {
    return {
      tone: 'danger',
      title: 'MISTAKE: Pumping Without Green Standpipe!',
      detail:
        'You forgot to screw the green plastic standpipe back in (Step 4). As soon as you pull the M10×1.0 adapter, all 4 liters will gush straight back onto the garage floor!',
    };
  }
  if (
    sim.drainPlugOpen &&
    !sim.fillHoseConnected &&
    sim.standpipeInstalled &&
    !sim.engineRunning &&
    sim.fluidFreshness === 'fresh'
  ) {
    return {
      tone: 'danger',
      title: 'FATAL MISTAKE: Checking Level With Engine OFF!',
      detail:
        'With the engine off, ~1.4L drains back from the torque converter into the pan. Opening the plug now dumps vital ATF and burns the K1/K2 clutches. Start engine in Park!',
    };
  }
  if (
    sim.drainPlugOpen &&
    !sim.fillHoseConnected &&
    sim.standpipeInstalled &&
    sim.engineRunning
  ) {
    if (sim.atfTempC > 45) {
      return {
        tone: 'warn',
        title: `TOO HOT (${sim.atfTempC}°C) — Underfill Risk!`,
        detail:
          'ATF expands with heat. Checking above 45°C lets too much fluid pour out of the standpipe, leaving the gearbox underfilled once it cools. Let it cool to 35°C–45°C.',
      };
    }
    if (sim.atfTempC < 35) {
      return {
        tone: 'warn',
        title: `TOO COLD (${sim.atfTempC}°C) — Keep Warming`,
        detail:
          'Let the engine idle in Park until VCDS Group 006 (G93 sensor) reaches 35°C–45°C before finalizing the overflow drip.',
      };
    }
    return {
      tone: 'success',
      title: `PERFECT LEVEL WINDOW (${sim.atfTempC}°C · Engine Idling in ${sim.gearPosition})`,
      detail:
        'Excess fresh JWS 3309 overflows down the green standpipe until it breaks into a steady drip. Torque outer 5mm plug to 27 Nm BEFORE shutting off the engine!',
    };
  }
  if (sim.drainPlugOpen && !sim.standpipeInstalled && !sim.fillHoseConnected) {
    return {
      tone: 'info',
      title: 'Full Sump Drain Active (~3.2L Draining)',
      detail:
        'Green plastic standpipe removed — old brown ATF drains from the bottom pan. Remember to screw the standpipe back in gently (2 Nm) before pumping new oil!',
    };
  }
  if (sim.fillHoseConnected && sim.standpipeInstalled) {
    return {
      tone: 'info',
      title: 'Pumping Fresh JWS 3309 Up Through M10×1.0 Port',
      detail:
        'Standpipe is installed! Pump 3.5–4.0L upward to slightly overfill above the standpipe rim, then close the plug and start the engine to cycle P→R→N→D→P.',
    };
  }
  return {
    tone: 'info',
    title: 'Sealed Sump — Try Toggling Steps or Breaking Rules Above',
    detail:
      'Use the numbered steps below to animate the exact 8-step Polo 09G refill, or flip Engine OFF / Temp / Fluid toggles above to see how Kampala garage mistakes happen in 3D.',
  };
}

export default function ServiceGuidePanel() {
  const activeVehicleId = usePoloStore((s) => s.activeVehicleId);
  const activeModuleId = usePoloStore((s) => s.activeModuleId);
  const gearboxSim = usePoloStore((s) => s.gearboxSim);
  const activeServiceStep = usePoloStore((s) => s.activeServiceStep);

  const updateGearboxSim = usePoloStore((s) => s.updateGearboxSim);
  const resetGearboxSim = usePoloStore((s) => s.resetGearboxSim);
  const setActiveServiceStep = usePoloStore((s) => s.setActiveServiceStep);
  const launchServiceGuide = usePoloStore((s) => s.launchServiceGuide);
  const selectPart = usePoloStore((s) => s.selectPart);
  const focusSelectedPart = usePoloStore((s) => s.focusSelectedPart);

  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});
  const [showTools, setShowTools] = useState(true);
  const [activeMethodIdx, setActiveMethodIdx] = useState(0);

  const procedure = getServiceByModuleId(activeModuleId);
  const vehicleProcedures = getServicesByVehicleId(activeVehicleId);
  const vehicle = getVehicleById(activeVehicleId);

  const handlePrintChecklist = (proc: ServiceProcedure) => {
    const win = window.open('', '_blank', 'width=820,height=680');
    if (!win) return;
    const stepsHtml = proc.steps
      .map(
        (s) => `
      <div style="border:1px solid #cbd5e1;border-radius:8px;padding:10px 12px;margin-bottom:8px;">
        <div style="font-weight:700;font-size:13px;">[ ] Step ${s.step}: ${s.title}</div>
        <div style="font-size:12px;color:#334155;margin-top:4px;">${s.action}</div>
        ${s.torqueOrSpec ? `<div style="font-family:monospace;font-size:11px;color:#0369a1;margin-top:4px;">Spec: ${s.torqueOrSpec}</div>` : ''}
        ${s.warning ? `<div style="font-size:11px;color:#b91c1c;margin-top:4px;font-weight:600;">WARNING: ${s.warning}</div>` : ''}
      </div>`,
      )
      .join('');
    win.document.write(`
      <!doctype html>
      <html>
        <head><title>${proc.title} — PoloLab Uganda Garage Sheet</title></head>
        <body style="font-family:system-ui,sans-serif;padding:28px;color:#0f172a;max-width:740px;margin:0 auto;">
          <div style="font-size:11px;font-weight:700;color:#174e67;text-transform:uppercase;letter-spacing:0.1em;">PoloLab Uganda 3D Automotive Academy · Workshop Sheet</div>
          <h1 style="margin:6px 0 4px;font-size:20px;">${proc.title}</h1>
          <div style="font-size:12px;color:#475569;margin-bottom:14px;">
            <strong>Fluid/Part:</strong> ${proc.fluidOrPartSpec}<br/>
            <strong>Kisekka Counter Spec:</strong> ${proc.kisekkaCounterName}<br/>
            <strong>Est. Budget:</strong> ${proc.estimatedUgx} · <strong>Time:</strong> ${proc.duration}
          </div>
          ${stepsHtml}
          <script>window.onload=function(){window.print();};</script>
        </body>
      </html>
    `);
    win.document.close();
  };

  // Fallback directory when viewing a module that doesn't have its own service procedure yet
  if (!procedure) {
    return (
      <div className="space-y-3.5">
        <div className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink-primary)]">
            <Wrench className="h-4 w-4 text-[var(--accent-primary)]" />
            <span>Hands-On Uganda Service Guides</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
            Practice real maintenance in 3D before touching a spanner. Choose a
            guided procedure for{' '}
            <strong className="text-[var(--ink-primary)]">
              {vehicle.make} {vehicle.model}
            </strong>{' '}
            or jump straight to our flagship 3D Polo 09G Gearbox Refill Lab:
          </p>
        </div>

        {vehicleProcedures.length > 0 && (
          <div className="space-y-2">
            <div className="text-[10px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
              For Current Vehicle ({vehicle.make})
            </div>
            {vehicleProcedures.map((proc) => (
              <button
                key={proc.id}
                type="button"
                onClick={() => launchServiceGuide(proc.vehicleId, proc.moduleId)}
                className="flex w-full items-center justify-between gap-2 rounded-xl border border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)] p-3 text-left transition hover:border-[var(--accent-primary)] cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-[var(--ink-primary)]">
                      {proc.shortTitle}
                    </span>
                    {proc.hasInteractive3DSim && (
                      <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-700 dark:text-emerald-300">
                        3D SIM
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 truncate text-[11px] text-[var(--ink-secondary)]">
                    {proc.fluidOrPartSpec}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
              </button>
            ))}
          </div>
        )}

        <div className="space-y-1.5">
          <div className="text-[10px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
            All 7 Uganda Fleet Service Labs
          </div>
          {SERVICE_PROCEDURES.map((proc) => (
            <button
              key={proc.id}
              type="button"
              onClick={() => launchServiceGuide(proc.vehicleId, proc.moduleId)}
              className="flex w-full items-center justify-between gap-2 rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-3 py-2 text-left transition hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-xs font-semibold text-[var(--ink-primary)]">
                    {proc.shortTitle}
                  </span>
                  {proc.hasInteractive3DSim && (
                    <span className="rounded bg-emerald-500/20 px-1 py-0.5 font-mono text-[8px] font-bold text-emerald-700 dark:text-emerald-300">
                      3D SIM
                    </span>
                  )}
                </div>
                <div className="truncate font-mono text-[10px] text-[var(--ink-muted)]">
                  {proc.duration} · {proc.difficulty}
                </div>
              </div>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  const verdict = procedure.hasInteractive3DSim
    ? evaluate09gVerdict(gearboxSim)
    : null;

  const activateStep = (idx: number) => {
    const stepObj = procedure.steps[idx];
    if (!stepObj) return;
    setActiveServiceStep(idx);
    if (stepObj.simPreset) {
      updateGearboxSim(stepObj.simPreset);
    }
    if (stepObj.focusPartId) {
      selectPart(stepObj.focusPartId);
      focusSelectedPart();
    }
  };

  return (
    <div className="space-y-3.5">
      {/* Header Card */}
      <div className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5">
              <Droplets className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              <span className="font-mono text-[10px] font-bold tracking-wider text-[var(--accent-primary)] uppercase">
                Hands-On Service Lab
              </span>
              {procedure.hasInteractive3DSim && (
                <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-700 dark:text-emerald-300">
                  LIVE 3D SUMP
                </span>
              )}
            </div>
            <h3 className="mt-1 font-display text-sm font-bold leading-snug text-[var(--ink-primary)]">
              {procedure.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => handlePrintChecklist(procedure)}
            title="Print workshop checklist"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[10px]">
          <span className="inline-flex items-center gap-1 rounded bg-[var(--bg-card)] px-2 py-0.5 text-[var(--ink-secondary)]">
            <Clock className="h-3 w-3 text-[var(--accent-primary)]" />
            {procedure.duration}
          </span>
          <span className="rounded bg-[var(--bg-card)] px-2 py-0.5 text-emerald-700 dark:text-emerald-300">
            {procedure.estimatedUgx}
          </span>
        </div>

        <div className="mt-2 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] px-2.5 py-1.5 text-[11px] leading-snug text-[var(--ink-secondary)]">
          <strong className="text-[var(--ink-primary)]">
            Ask in Kisekka / Parts Shop:
          </strong>{' '}
          {procedure.kisekkaCounterName}
        </div>
      </div>

      {/* RED "NEVER-FILL" DANGER TRAPS WARNING */}
      {procedure.neverFillTraps && procedure.neverFillTraps.length > 0 && (
        <div className="rounded-xl border-2 border-rose-500/60 bg-rose-500/10 p-3">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-rose-800 dark:text-rose-200 uppercase">
            <ShieldAlert className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
            <span>STOP — DO NOT POUR OIL IN THESE HOLES!</span>
          </div>
          <div className="mt-2 space-y-2">
            {procedure.neverFillTraps.map((trap) => (
              <div
                key={trap.name}
                className="rounded-lg border border-rose-500/35 bg-[var(--bg-card)] p-2.5 text-[11px] leading-snug"
              >
                <div className="font-bold text-rose-700 dark:text-rose-300">
                  ✗ {trap.name}
                </div>
                <div className="mt-0.5 text-[var(--ink-muted)]">
                  <strong>Looks like:</strong> {trap.looksLike}
                </div>
                <div className="mt-0.5 font-semibold text-[var(--ink-primary)]">
                  {trap.consequence}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MULTI-METHOD SAFE FILL SWITCHER (Bottom OEM vs Top-Fill Shortcut vs Manual 02T) */}
      {procedure.fillMethods && procedure.fillMethods.length > 0 && (
        <div className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3">
          <div className="text-[10px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
            Choose Your Filling Method (No Drama!)
          </div>
          <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-3">
            {procedure.fillMethods.map((method, idx) => {
              const isSelected = idx === activeMethodIdx;
              return (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => {
                    setActiveMethodIdx(idx);
                    if (procedure.hasInteractive3DSim) {
                      if (method.simMode === 'top') {
                        updateGearboxSim({
                          topFillActive: true,
                          fillHoseConnected: false,
                          drainPlugOpen: false,
                          standpipeInstalled: true,
                          fluidFreshness: 'fresh',
                          fluidLiters: 3.3,
                        });
                      } else if (method.simMode === 'bottom') {
                        updateGearboxSim({
                          topFillActive: false,
                          fillHoseConnected: true,
                          drainPlugOpen: true,
                          standpipeInstalled: true,
                          fluidFreshness: 'fresh',
                          fluidLiters: 3.9,
                        });
                      } else {
                        updateGearboxSim({
                          topFillActive: false,
                          fillHoseConnected: false,
                        });
                      }
                    }
                  }}
                  className={`rounded-lg border p-2 text-left transition cursor-pointer ${
                    isSelected
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                      : 'border-[var(--border-card)] bg-[var(--bg-card)] hover:border-[var(--accent-primary)]/50'
                  }`}
                >
                  <div className="font-mono text-[9px] font-bold text-[var(--accent-primary)]">
                    {method.badge}
                  </div>
                  <div className="mt-0.5 text-[11px] font-bold leading-tight text-[var(--ink-primary)]">
                    {method.label}
                  </div>
                </button>
              );
            })}
          </div>

          {(() => {
            const activeMethod =
              procedure.fillMethods[activeMethodIdx] ?? procedure.fillMethods[0];
            return (
              <div className="mt-2.5 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] p-2.5 text-[11px] leading-relaxed">
                <p className="text-[var(--ink-secondary)]">
                  {activeMethod.summary}
                </p>
                <div className="mt-1.5 rounded bg-[var(--bg-card-subtle)] px-2 py-1 font-mono text-[10px] text-[var(--accent-primary)]">
                  <strong>Safe Fill Port:</strong> {activeMethod.entryPort}
                </div>
                <ol className="mt-2 list-decimal space-y-1 pl-4 text-[var(--ink-primary)]">
                  {activeMethod.steps.map((st) => (
                    <li key={st}>{st}</li>
                  ))}
                </ol>
                {activeMethod.caveat && (
                  <p className="mt-2 text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                    Note: {activeMethod.caveat}
                  </p>
                )}
              </div>
            );
          })()}
        </div>
      )}

      {/* Interactive 3D 09G Mistake Simulator */}
      {procedure.hasInteractive3DSim && verdict && (
        <div className="rounded-xl border border-[var(--accent-primary)]/40 bg-[var(--bg-card-subtle)] p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[var(--ink-primary)]">
              3D Sump &amp; Mistake Simulator
            </span>
            <button
              type="button"
              onClick={resetGearboxSim}
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border-card)] bg-[var(--bg-card)] px-2 py-0.5 text-[10px] font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
            >
              <RotateCcw className="h-2.5 w-2.5" />
              Reset
            </button>
          </div>

          {/* Interactive Hardware Controls */}
          <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-[11px]">
            <button
              type="button"
              onClick={() =>
                updateGearboxSim({ drainPlugOpen: !gearboxSim.drainPlugOpen })
              }
              className={`rounded-lg border px-2 py-1.5 font-semibold transition cursor-pointer ${
                gearboxSim.drainPlugOpen
                  ? 'border-amber-500 bg-amber-500/15 text-amber-800 dark:text-amber-300'
                  : 'border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-secondary)]'
              }`}
            >
              5mm Plug: {gearboxSim.drainPlugOpen ? 'OPEN' : 'Closed'}
            </button>

            <button
              type="button"
              onClick={() =>
                updateGearboxSim({
                  standpipeInstalled: !gearboxSim.standpipeInstalled,
                  fluidLiters: !gearboxSim.standpipeInstalled
                    ? gearboxSim.fluidLiters
                    : gearboxSim.drainPlugOpen
                      ? 0.2
                      : gearboxSim.fluidLiters,
                })
              }
              className={`rounded-lg border px-2 py-1.5 font-semibold transition cursor-pointer ${
                gearboxSim.standpipeInstalled
                  ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                  : 'border-rose-500/60 bg-rose-500/15 text-rose-800 dark:text-rose-300'
              }`}
            >
              Standpipe: {gearboxSim.standpipeInstalled ? 'IN' : 'REMOVED'}
            </button>

            <button
              type="button"
              onClick={() =>
                updateGearboxSim({
                  fillHoseConnected: !gearboxSim.fillHoseConnected,
                  topFillActive: false,
                  drainPlugOpen: !gearboxSim.fillHoseConnected
                    ? true
                    : gearboxSim.drainPlugOpen,
                  fluidFreshness: !gearboxSim.fillHoseConnected
                    ? 'fresh'
                    : gearboxSim.fluidFreshness,
                  fluidLiters: !gearboxSim.fillHoseConnected
                    ? 3.9
                    : gearboxSim.fluidLiters,
                })
              }
              className={`rounded-lg border px-2 py-1.5 font-semibold transition cursor-pointer ${
                gearboxSim.fillHoseConnected
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                  : 'border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-secondary)]'
              }`}
            >
              Bottom Pump: {gearboxSim.fillHoseConnected ? 'ON' : 'Off'}
            </button>

            <button
              type="button"
              onClick={() =>
                updateGearboxSim({
                  topFillActive: !gearboxSim.topFillActive,
                  fillHoseConnected: false,
                  drainPlugOpen: false,
                  standpipeInstalled: true,
                  fluidFreshness: 'fresh',
                  fluidLiters: !gearboxSim.topFillActive
                    ? 3.4
                    : gearboxSim.fluidLiters,
                })
              }
              className={`rounded-lg border px-2 py-1.5 font-semibold transition cursor-pointer ${
                gearboxSim.topFillActive
                  ? 'border-sky-500 bg-sky-600 text-white'
                  : 'border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-secondary)]'
              }`}
            >
              Top Funnel: {gearboxSim.topFillActive ? 'FILLING' : 'Off'}
            </button>

            <button
              type="button"
              onClick={() =>
                updateGearboxSim({ engineRunning: !gearboxSim.engineRunning })
              }
              className={`col-span-2 rounded-lg border px-2 py-1.5 font-semibold transition cursor-pointer ${
                gearboxSim.engineRunning
                  ? 'border-emerald-500 bg-emerald-600 text-white'
                  : 'border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-secondary)]'
              }`}
            >
              Engine: {gearboxSim.engineRunning ? 'IDLING IN PARK (P)' : 'OFF'}
            </button>
          </div>

          {/* Fluid Choice & Temperature Slider */}
          <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-[10px]">
            <button
              type="button"
              onClick={() =>
                updateGearboxSim({
                  selectedFluid: 'jws3309',
                  fluidFreshness: 'fresh',
                })
              }
              className={`rounded-lg border px-2 py-1 font-bold transition cursor-pointer ${
                gearboxSim.selectedFluid === 'jws3309'
                  ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                  : 'border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-muted)]'
              }`}
            >
              ✓ JWS 3309 / T-IV
            </button>
            <button
              type="button"
              onClick={() =>
                updateGearboxSim({
                  selectedFluid: 'dexron3',
                  fluidFreshness: 'fresh',
                })
              }
              className={`rounded-lg border px-2 py-1 font-bold transition cursor-pointer ${
                gearboxSim.selectedFluid === 'dexron3'
                  ? 'border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-300'
                  : 'border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-muted)]'
              }`}
            >
              ✗ Test Cheap Dexron III
            </button>
          </div>

          <div className="mt-2.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="flex items-center gap-1 font-semibold text-[var(--ink-secondary)]">
                <Flame className="h-3 w-3 text-amber-500" />
                G93 ATF Temp (Target 35–45°C)
              </span>
              <span
                className={`font-mono font-bold ${
                  gearboxSim.atfTempC >= 35 && gearboxSim.atfTempC <= 45
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : gearboxSim.atfTempC > 45
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {gearboxSim.atfTempC}°C
              </span>
            </div>
            <input
              type="range"
              min={20}
              max={75}
              step={1}
              value={gearboxSim.atfTempC}
              onChange={(e) =>
                updateGearboxSim({ atfTempC: Number(e.target.value) })
              }
              aria-label="Simulated ATF Temperature in Celsius"
              className="studio-range mt-1.5 w-full"
            />
          </div>

          {/* Real-Time Verdict */}
          <div
            className={`mt-2.5 rounded-lg border p-2.5 text-[11px] leading-relaxed ${
              verdict.tone === 'danger'
                ? 'border-rose-500/50 bg-rose-500/15 text-rose-900 dark:text-rose-200'
                : verdict.tone === 'warn'
                  ? 'border-amber-500/50 bg-amber-500/15 text-amber-900 dark:text-amber-200'
                  : verdict.tone === 'success'
                    ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200'
                    : 'border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-secondary)]'
            }`}
          >
            <div className="flex items-center gap-1.5 font-bold">
              {verdict.tone === 'danger' ? (
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
              ) : verdict.tone === 'success' ? (
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              )}
              <span>{verdict.title}</span>
            </div>
            <p className="mt-1 opacity-95">{verdict.detail}</p>
          </div>
        </div>
      )}

      {/* Tools & Torque Prep Accordion */}
      <div className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3">
        <button
          type="button"
          onClick={() => setShowTools((v) => !v)}
          className="flex w-full items-center justify-between text-xs font-bold text-[var(--ink-primary)] cursor-pointer"
        >
          <span>Tools &amp; Specs Needed ({procedure.tools.length})</span>
          <span className="font-mono text-[10px] text-[var(--accent-primary)]">
            {showTools ? 'Hide' : 'Show'}
          </span>
        </button>
        {showTools && (
          <div className="mt-2 space-y-1.5">
            {procedure.tools.map((t) => (
              <div
                key={t.name}
                className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] px-2.5 py-1.5 text-[11px]"
              >
                <div className="font-semibold text-[var(--ink-primary)]">
                  {t.name}
                </div>
                <div className="font-mono text-[10px] text-[var(--accent-primary)]">
                  {t.spec}
                </div>
                {t.ugandaNote && (
                  <div className="mt-0.5 text-[10px] text-[var(--ink-muted)]">
                    {t.ugandaNote}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Step-by-Step Walkthrough */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
            Guided Steps (Click to Animate in 3D)
          </span>
          <span className="font-mono text-[10px] text-[var(--accent-primary)]">
            Step {activeServiceStep + 1} / {procedure.steps.length}
          </span>
        </div>

        {procedure.steps.map((s, idx) => {
          const isCurrent = idx === activeServiceStep;
          const stepKey = `${procedure.id}-${s.step}`;
          const isDone = Boolean(checkedSteps[stepKey]);
          return (
            <div
              key={s.step}
              onClick={() => activateStep(idx)}
              className={`cursor-pointer rounded-xl border p-3 transition ${
                isCurrent
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] shadow-xs'
                  : 'border-[var(--border-card)] bg-[var(--bg-card-subtle)] hover:border-[var(--accent-primary)]/50'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold ${
                      isCurrent
                        ? 'bg-[var(--accent-primary)] text-white'
                        : 'bg-[var(--bg-card)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {s.step}
                  </span>
                  <div className="text-xs font-bold leading-snug text-[var(--ink-primary)]">
                    {s.title}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCheckedSteps((prev) => ({
                      ...prev,
                      [stepKey]: !prev[stepKey],
                    }));
                  }}
                  title="Mark step completed"
                  className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[9px] font-bold cursor-pointer ${
                    isDone
                      ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                      : 'border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-muted)]'
                  }`}
                >
                  {isDone ? 'DONE ✓' : 'CHECK'}
                </button>
              </div>

              <p className="mt-1.5 pl-7 text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                {s.action}
              </p>

              {s.torqueOrSpec && (
                <div className="mt-1.5 pl-7 font-mono text-[10px] font-semibold text-[var(--accent-primary)]">
                  Spec: {s.torqueOrSpec}
                </div>
              )}

              {s.warning && (
                <div className="mt-1.5 ml-7 flex items-start gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 p-2 text-[10px] font-semibold text-rose-800 dark:text-rose-200">
                  <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" />
                  <span>{s.warning}</span>
                </div>
              )}
            </div>
          );
        })}

        {/* Prev / Next Step Bar */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            disabled={activeServiceStep <= 0}
            onClick={() => activateStep(Math.max(0, activeServiceStep - 1))}
            className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] disabled:opacity-40 cursor-pointer"
          >
            ← Prev Step
          </button>
          <button
            type="button"
            disabled={activeServiceStep >= procedure.steps.length - 1}
            onClick={() =>
              activateStep(
                Math.min(procedure.steps.length - 1, activeServiceStep + 1),
              )
            }
            className="rounded-lg bg-[var(--accent-primary)] px-3 py-1.5 text-xs font-bold text-white disabled:opacity-40 cursor-pointer"
          >
            Next Step →
          </button>
        </div>
      </div>

      {/* Optional 5-Speed Manual (02T) Variant Card */}
      {procedure.manualVariantNote && (
        <div className="rounded-xl border border-sky-500/35 bg-sky-500/10 p-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--ink-primary)]">
            <Info className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            <span>{procedure.manualVariantNote.title}</span>
          </div>
          <p className="mt-1 text-[11px] leading-relaxed text-[var(--ink-secondary)]">
            {procedure.manualVariantNote.summary}
          </p>
          <ul className="mt-1.5 space-y-1 text-[11px] text-[var(--ink-secondary)]">
            {procedure.manualVariantNote.specs.map((spec) => (
              <li key={spec} className="flex items-start gap-1.5">
                <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-sky-500" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
