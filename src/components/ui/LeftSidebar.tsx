'use client';

import {
  Check,
  ChevronDown,
  ChevronRight,
  Droplets,
  Gauge,
  Languages,
  LockOpen,
  Sparkles,
} from 'lucide-react';
import { getServicesByVehicleId } from '@/data/curriculum/services';
import { getVehicleById } from '@/data/vehicles';
import { usePoloStore } from '@/store/usePoloStore';

export default function LeftSidebar() {
  const activeVehicleId = usePoloStore((s) => s.activeVehicleId);
  const activeModuleId = usePoloStore((s) => s.activeModuleId);
  const visitedModules = usePoloStore((s) => s.visitedModules);
  const selectedPartId = usePoloStore((s) => s.selectedPartId);
  const hoveredPartId = usePoloStore((s) => s.hoveredPartId);
  const sidebarOpen = usePoloStore((s) => s.sidebarOpen);
  const demoProUnlocked = usePoloStore((s) => s.demoProUnlocked);

  const setActiveModule = usePoloStore((s) => s.setActiveModule);
  const selectPart = usePoloStore((s) => s.selectPart);
  const focusSelectedPart = usePoloStore((s) => s.focusSelectedPart);
  const setHoveredPart = usePoloStore((s) => s.setHoveredPart);
  const openPricingModal = usePoloStore((s) => s.openPricingModal);
  const openDashLights = usePoloStore((s) => s.openDashLights);
  const toggleGlossary = usePoloStore((s) => s.toggleGlossary);
  const launchServiceGuide = usePoloStore((s) => s.launchServiceGuide);

  if (!sidebarOpen) return null;

  const vehicle = getVehicleById(activeVehicleId);
  const modules = vehicle.modules;
  const visitedCount = modules.filter((m) =>
    visitedModules.includes(m.id),
  ).length;
  const progressPct = Math.round(
    (visitedCount / Math.max(1, modules.length)) * 100,
  );
  const paywallAfterIdx = Math.min(2, modules.length - 1);
  const firstVehicleService = getServicesByVehicleId(activeVehicleId)[0];

  return (
    <aside className="fixed inset-y-16 left-3 z-40 flex w-60 shrink-0 flex-col overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] shadow-2xl md:static md:h-full md:shadow-sm">
      {/* Header + Clean Course Progress Bar */}
      <div className="border-b border-[var(--border-card)] p-3.5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-sm font-bold text-[var(--ink-primary)]">
            Chapters
          </h2>
          <span className="font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
            {visitedCount}/{modules.length}
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-card-subtle)]">
          <div
            className="h-full rounded-full bg-emerald-600 transition-all duration-300 dark:bg-emerald-400"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Chapters Accordion */}
      <div className="studio-scroll flex-1 space-y-1 overflow-y-auto p-2.5">
        {modules.map((mod, modIdx) => {
          const isModuleActive = mod.id === activeModuleId;
          const isVisited = visitedModules.includes(mod.id);

          return (
            <div key={mod.id}>
              <div className="rounded-xl border border-transparent transition">
                <button
                  type="button"
                  onClick={() => setActiveModule(mod.id)}
                  className={`flex w-full items-center justify-between gap-1.5 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition cursor-pointer ${
                    isModuleActive
                      ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-card-subtle)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-bold ${
                        isModuleActive
                          ? 'bg-[var(--accent-primary)] text-white'
                          : isVisited
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'bg-[var(--bg-card-subtle)] text-[var(--ink-muted)]'
                      }`}
                    >
                      {isVisited && !isModuleActive ? (
                        <Check className="h-3 w-3" />
                      ) : (
                        mod.phase
                      )}
                    </span>
                    <span className="truncate">{mod.shortTitle}</span>
                  </span>

                  {isModuleActive ? (
                    <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-50" />
                  )}
                </button>

                {isModuleActive && (
                  <div className="mt-1 space-y-0.5 pl-2">
                    {mod.parts.map((part, idx) => {
                      const isSelected = selectedPartId === part.id;
                      const isHovered = hoveredPartId === part.id;
                      return (
                        <button
                          key={part.id}
                          type="button"
                          onClick={() => {
                            selectPart(part.id);
                            focusSelectedPart();
                          }}
                          onMouseEnter={() => setHoveredPart(part.id)}
                          onMouseLeave={() => {
                            if (
                              usePoloStore.getState().hoveredPartId === part.id
                            ) {
                              setHoveredPart(null);
                            }
                          }}
                          className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition cursor-pointer ${
                            isSelected
                              ? 'bg-[var(--bg-card-subtle)] font-semibold text-[var(--accent-primary)] ring-1 ring-[var(--accent-primary)]/40'
                              : isHovered
                                ? 'bg-[var(--bg-card-subtle)] text-[var(--ink-primary)]'
                                : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-card-subtle)] hover:text-[var(--ink-primary)]'
                          }`}
                        >
                          <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                            {mod.phase}.{idx + 1}
                          </span>
                          <span className="truncate">
                            {part.shortLabel ?? part.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Compact Warm-Parchment Pass Card */}
              {modIdx === paywallAfterIdx && !demoProUnlocked && (
                <div className="my-2.5 rounded-xl border border-[#dfd7c8] bg-[#f7f3ea] p-3 text-[#24211d] shadow-xs dark:border-amber-500/30 dark:bg-[#1e1a12] dark:text-amber-50">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-display text-[11px] font-bold tracking-wide uppercase">
                      All-Access Pass
                    </span>
                    <span className="rounded bg-[#b83b28] px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                      40% OFF
                    </span>
                  </div>
                  <div className="mt-1 flex items-baseline gap-1.5">
                    <span className="font-mono text-base font-extrabold text-[#16222e] dark:text-amber-200">
                      UGX 35,000
                    </span>
                    <span className="font-mono text-[10px] text-[#736b5e] line-through dark:text-amber-200/60">
                      60,000
                    </span>
                  </div>
                  <p className="mt-0.5 text-[10px] leading-snug text-[#5a5347] dark:text-amber-100/75">
                    One-time via MTN MoMo / Airtel Money · All 6 Uganda cars.
                  </p>
                  <button
                    type="button"
                    onClick={() => openPricingModal('learners')}
                    className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#174e67] px-2.5 py-1.5 text-[11px] font-bold text-white transition hover:opacity-90 dark:bg-sky-500 dark:text-slate-950 cursor-pointer"
                  >
                    <Sparkles className="h-3 w-3" />
                    Unlock Academy
                  </button>
                </div>
              )}

              {modIdx === paywallAfterIdx && demoProUnlocked && (
                <div className="my-2 flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-2 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                  <LockOpen className="h-3.5 w-3.5 shrink-0" />
                  <span>All-Access Active</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Subtle Pinned Quick-Tools Footer (Zero TopBar Clutter, Still 1-Click!) */}
      <div className="grid grid-cols-3 gap-1 border-t border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-2">
        <button
          type="button"
          onClick={() =>
            openDashLights(
              activeVehicleId === 'vw-polo-9n3' ? 'polo-epc' : null,
            )
          }
          title="Dashboard Warning Lights (31 Lights)"
          className="flex flex-col items-center gap-0.5 rounded-lg py-1.5 text-[10px] font-semibold text-[var(--ink-secondary)] transition hover:bg-[var(--bg-card)] hover:text-amber-600 dark:hover:text-amber-400 cursor-pointer"
        >
          <Gauge className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
          <span>Lights</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (firstVehicleService) {
              launchServiceGuide(
                firstVehicleService.vehicleId,
                firstVehicleService.moduleId,
              );
            }
          }}
          title="Open 3D Hands-On Service Lab for this car"
          className="flex flex-col items-center gap-0.5 rounded-lg py-1.5 text-[10px] font-semibold text-[var(--ink-secondary)] transition hover:bg-[var(--bg-card)] hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer"
        >
          <Droplets className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>Service</span>
        </button>

        <button
          type="button"
          onClick={toggleGlossary}
          title="English / Luganda / Swahili Garage Glossary"
          className="flex flex-col items-center gap-0.5 rounded-lg py-1.5 text-[10px] font-semibold text-[var(--ink-secondary)] transition hover:bg-[var(--bg-card)] hover:text-[var(--accent-primary)] cursor-pointer"
        >
          <Languages className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
          <span>Glossary</span>
        </button>
      </div>
    </aside>
  );
}
