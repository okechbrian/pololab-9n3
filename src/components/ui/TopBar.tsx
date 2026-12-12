'use client';

import { useState } from 'react';
import {
  CarFront,
  CheckCircle2,
  ChevronDown,
  Clock,
  Droplets,
  Gauge,
  Languages,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sparkles,
  Sun,
  Wrench,
} from 'lucide-react';
import { SERVICE_PROCEDURES } from '@/data/curriculum/services';
import { getVehicleById, VEHICLES } from '@/data/vehicles';
import { usePoloStore } from '@/store/usePoloStore';

export default function TopBar() {
  const activeVehicleId = usePoloStore((s) => s.activeVehicleId);
  const activeModuleId = usePoloStore((s) => s.activeModuleId);
  const sidebarOpen = usePoloStore((s) => s.sidebarOpen);
  const theme = usePoloStore((s) => s.theme);
  const demoProUnlocked = usePoloStore((s) => s.demoProUnlocked);
  const setActiveVehicle = usePoloStore((s) => s.setActiveVehicle);
  const setActiveModule = usePoloStore((s) => s.setActiveModule);
  const toggleSidebar = usePoloStore((s) => s.toggleSidebar);
  const toggleTheme = usePoloStore((s) => s.toggleTheme);
  const openPricingModal = usePoloStore((s) => s.openPricingModal);
  const toggleGlossary = usePoloStore((s) => s.toggleGlossary);
  const openDashLights = usePoloStore((s) => s.openDashLights);
  const toggleObdSearch = usePoloStore((s) => s.toggleObdSearch);
  const launchServiceGuide = usePoloStore((s) => s.launchServiceGuide);

  const [vehicleOpen, setVehicleOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const vehicle = getVehicleById(activeVehicleId);

  return (
    <header className="relative z-30 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-[var(--border-card)] bg-[var(--bg-card)] px-3 sm:px-4">
      {/* Left: Sidebar toggle, Brand Mark & Uganda Multi-Vehicle Catalog Switcher */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={toggleSidebar}
          title={sidebarOpen ? 'Hide chapters list' : 'Show chapters list'}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] text-[var(--ink-secondary)] transition hover:border-[var(--accent-primary)] hover:text-[var(--ink-primary)] cursor-pointer"
        >
          {sidebarOpen ? (
            <PanelLeftClose className="h-4 w-4" />
          ) : (
            <PanelLeftOpen className="h-4 w-4" />
          )}
        </button>

        <a href="#app" className="flex shrink-0 items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-primary)] text-white shadow-sm">
            <CarFront className="h-4 w-4" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-base font-bold tracking-tight text-[var(--ink-primary)]">
              PoloLab
            </span>
            <span className="hidden xl:inline rounded bg-[var(--accent-primary-soft)] px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider text-[var(--accent-primary)] uppercase">
              UG Academy
            </span>
          </div>
        </a>

        {/* Modular Uganda Fleet Selector Pill */}
        <div className="relative hidden md:block">
          <button
            type="button"
            onClick={() => setVehicleOpen((v) => !v)}
            className="flex items-center gap-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)] transition hover:border-[var(--accent-primary)] cursor-pointer"
          >
            <span className="max-w-[155px] truncate xl:max-w-none">
              {vehicle.year} {vehicle.make === 'Volkswagen' ? 'VW' : vehicle.make}{' '}
              {vehicle.model}
            </span>
            <span className="rounded bg-[var(--accent-primary-soft)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-primary)]">
              {vehicle.orientation}
            </span>
            <ChevronDown className="h-3.5 w-3.5 opacity-70" />
          </button>

          {vehicleOpen && (
            <div className="absolute top-10 left-0 z-50 w-88 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-3 shadow-2xl">
              <div className="flex items-center justify-between px-1 pb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  Uganda RHD Vehicle Catalog
                </span>
                <span className="font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                  6 / 6 Live Uganda Fleet
                </span>
              </div>

              <div className="studio-scroll max-h-80 space-y-1.5 overflow-y-auto pr-0.5">
                {VEHICLES.map((v) => {
                  const isLive = v.status === 'live';
                  const isCurrent = v.id === activeVehicleId;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setVehicleOpen(false);
                        if (isLive) {
                          setActiveVehicle(v.id);
                        } else {
                          openPricingModal('learners');
                        }
                      }}
                      className={`w-full rounded-xl border p-2.5 text-left transition cursor-pointer ${
                        isCurrent
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                          : 'border-[var(--border-card)] bg-[var(--bg-card-subtle)] hover:border-[var(--accent-primary)]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[var(--ink-primary)]">
                          {v.make} {v.model}
                        </span>
                        {isLive ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-700 dark:text-emerald-300">
                            <CheckCircle2 className="h-2.5 w-2.5" />
                            LIVE 3D
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-amber-700 dark:text-amber-300">
                            <Clock className="h-2.5 w-2.5" />
                            NEXT
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 font-mono text-[10px] text-[var(--accent-primary)]">
                        {v.year} · {v.code} · {v.orientation}
                      </div>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[var(--ink-muted)]">
                        {v.ugandaNotes}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-2.5 flex items-center justify-between border-t border-[var(--border-card)] pt-2">
                <span className="text-[11px] text-[var(--ink-muted)]">
                  All-Access covers every Uganda model
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setVehicleOpen(false);
                    openPricingModal('learners');
                  }}
                  className="text-[11px] font-bold text-[var(--accent-primary)] hover:underline cursor-pointer"
                >
                  UGX 35k Pass →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Center: Spark-to-Wheels style segmented system pills */}
      <nav
        aria-label="Vehicle Systems"
        className="studio-scroll flex min-w-0 items-center gap-1 overflow-x-auto rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-1"
      >
        {vehicle.modules.map((mod) => {
          const isActive = mod.id === activeModuleId;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => setActiveModule(mod.id)}
              className={`shrink-0 rounded-lg px-2 py-1 text-xs font-medium transition cursor-pointer ${
                isActive
                  ? 'bg-[var(--pill-active-bg)] text-[var(--pill-active-text)] shadow-sm'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {mod.shortTitle}
            </button>
          );
        })}
      </nav>

      {/* Right: Uganda Commerce Tabs (OBD Search, Dash Lights, Service Lab, Glossary, OBD & Parts, Pricing) + Dark/Blueprint Toggle */}
      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={() => {
            setVehicleOpen(false);
            setServiceOpen(false);
            toggleObdSearch();
          }}
          title="Search OBD-II / VCDS / Techstream Fault Codes (Ctrl+K)"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition hover:border-[var(--accent-primary)] cursor-pointer"
        >
          <Search className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
          <span className="hidden xl:inline">OBD Lookup</span>
          <kbd className="hidden 2xl:inline rounded border border-[var(--border-card)] bg-[var(--bg-card)] px-1 font-mono text-[9px] text-[var(--ink-muted)]">
            Ctrl K
          </kbd>
        </button>

        <button
          type="button"
          onClick={() => {
            setVehicleOpen(false);
            setServiceOpen(false);
            openDashLights(
              activeVehicleId === 'vw-polo-9n3' ? 'polo-epc' : null,
            );
          }}
          title="Dashboard Warning Lights & EPC Fault Triage"
          className="inline-flex items-center gap-1 rounded-full border border-amber-500/50 bg-amber-500/15 px-2.5 py-1.5 text-xs font-bold text-amber-900 transition hover:bg-amber-500/25 dark:text-amber-300 cursor-pointer"
        >
          <Gauge className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Dash Lights</span>
        </button>

        {/* Quick Service Guides Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setVehicleOpen(false);
              setServiceOpen((v) => !v);
            }}
            title="Hands-On 3D Service & Oil Refill Labs"
            className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-500/20 dark:text-emerald-300 cursor-pointer"
          >
            <Droplets className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Service Lab</span>
            <ChevronDown className="h-3 w-3 opacity-75" />
          </button>

          {serviceOpen && (
            <div className="absolute top-10 right-0 z-50 w-80 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-3 shadow-2xl">
              <div className="flex items-center justify-between px-1 pb-2">
                <span className="text-[10px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
                  Hands-On 3D Service Labs
                </span>
                <span className="font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                  7 Uganda Guides
                </span>
              </div>
              <div className="studio-scroll max-h-80 space-y-1.5 overflow-y-auto pr-0.5">
                {SERVICE_PROCEDURES.map((proc) => (
                  <button
                    key={proc.id}
                    type="button"
                    onClick={() => {
                      setServiceOpen(false);
                      launchServiceGuide(proc.vehicleId, proc.moduleId);
                    }}
                    className="w-full rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-2.5 text-left transition hover:border-[var(--accent-primary)] cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[var(--ink-primary)]">
                        {proc.shortTitle}
                      </span>
                      {proc.hasInteractive3DSim && (
                        <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-700 dark:text-emerald-300">
                          LIVE 3D SIM
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 truncate font-mono text-[10px] text-[var(--accent-primary)]">
                      {proc.fluidOrPartSpec}
                    </div>
                    <div className="mt-0.5 text-[10px] text-[var(--ink-muted)]">
                      {proc.duration} · {proc.estimatedUgx}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={toggleGlossary}
          title="English / Luganda / Swahili Garage Glossary"
          className="inline-flex items-center gap-1 rounded-full border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition hover:border-[var(--accent-primary)] hover:text-[var(--ink-primary)] cursor-pointer"
        >
          <Languages className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
          <span className="hidden xl:inline">Glossary</span>
        </button>

        <button
          type="button"
          onClick={() => openPricingModal('tools')}
          className="hidden lg:inline-flex items-center gap-1 rounded-full border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition hover:border-[var(--accent-primary)] hover:text-[var(--ink-primary)] cursor-pointer"
        >
          <Wrench className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
          <span>OBD &amp; Parts</span>
        </button>

        <button
          type="button"
          onClick={() => openPricingModal('learners')}
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
            demoProUnlocked
              ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              : 'border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-white'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>{demoProUnlocked ? 'Pro Active' : 'Pricing'}</span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          title={
            theme === 'light'
              ? 'Switch to dark engineering mode'
              : 'Switch to light blueprint mode'
          }
          className="flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition hover:border-[var(--accent-primary)] cursor-pointer"
        >
          {theme === 'light' ? (
            <>
              <Moon className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              <span className="hidden sm:inline">Dark</span>
            </>
          ) : (
            <>
              <Sun className="h-3.5 w-3.5 text-amber-400" />
              <span className="hidden sm:inline">Blueprint</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
