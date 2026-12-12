'use client';

import { useEffect, useRef, useState } from 'react';
import {
  BriefcaseMedical,
  CarFront,
  CheckCircle2,
  ChevronDown,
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
import { DASH_WARNING_LIGHTS } from '@/data/curriculum/dashLights';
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

  const [openMenu, setOpenMenu] = useState<'none' | 'vehicle' | 'toolkit'>(
    'none',
  );
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (openMenu === 'none') return;
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu('none');
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu('none');
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [openMenu]);

  const vehicle = getVehicleById(activeVehicleId);
  const shortVehicleName = `${vehicle.make === 'Volkswagen' ? 'VW' : vehicle.make} ${vehicle.model.split('/')[0].trim()}`;

  return (
    <header
      ref={headerRef}
      className="relative z-30 flex h-14 shrink-0 items-center justify-between gap-2.5 border-b border-[var(--border-card)] bg-[var(--bg-card)] px-3 sm:px-4"
    >
      {/* Left: Sidebar toggle, Brand Mark & All-Screen Vehicle Switcher */}
      <div className="flex min-w-0 items-center gap-2">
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
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-primary)] text-white shadow-xs">
            <CarFront className="h-4 w-4" />
          </div>
          <span className="hidden sm:inline font-display text-base font-bold tracking-tight text-[var(--ink-primary)]">
            PoloLab
          </span>
        </a>

        {/* Clean Vehicle Switcher (Accessible on Mobile & Desktop) */}
        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setOpenMenu((m) => (m === 'vehicle' ? 'none' : 'vehicle'))
            }
            className="flex items-center gap-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition hover:border-[var(--accent-primary)] cursor-pointer"
          >
            <span className="max-w-[115px] truncate sm:max-w-[175px]">
              {shortVehicleName}
            </span>
            <span className="hidden sm:inline rounded bg-[var(--accent-primary-soft)] px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-[var(--accent-primary)]">
              {vehicle.orientation}
            </span>
            <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-65" />
          </button>

          {openMenu === 'vehicle' && (
            <div className="absolute top-11 left-0 z-50 w-80 sm:w-88 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-3 shadow-2xl">
              <div className="flex items-center justify-between px-1 pb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  Uganda RHD Vehicle Catalog
                </span>
                <span className="font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                  6 / 6 Live Fleet
                </span>
              </div>

              <div className="studio-scroll max-h-80 space-y-1.5 overflow-y-auto pr-0.5">
                {VEHICLES.map((v) => {
                  const isCurrent = v.id === activeVehicleId;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setOpenMenu('none');
                        setActiveVehicle(v.id);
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
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 className="h-2.5 w-2.5" />
                          LIVE 3D
                        </span>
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
            </div>
          )}
        </div>
      </div>

      {/* Center: Spacious Segmented Vehicle Systems Switcher */}
      <nav
        aria-label="Vehicle Systems"
        className="studio-scroll hidden md:flex min-w-0 items-center gap-1 overflow-x-auto rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-1"
      >
        {vehicle.modules.map((mod) => {
          const isActive = mod.id === activeModuleId;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => setActiveModule(mod.id)}
              className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                isActive
                  ? 'bg-[var(--pill-active-bg)] text-[var(--pill-active-text)] shadow-xs'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {mod.shortTitle}
            </button>
          );
        })}
      </nav>

      {/* Right: Calm 4-Control Cluster (OBD Search · Toolkit Popover · Pass · Theme Icon) */}
      <div className="flex shrink-0 items-center gap-1.5">
        {/* 1. Unified OBD / Symptom Search (Ctrl+K) */}
        <button
          type="button"
          onClick={() => {
            setOpenMenu('none');
            toggleObdSearch();
          }}
          title="Search OBD-II / VCDS / Techstream Codes & Symptoms (Ctrl+K)"
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition hover:border-[var(--accent-primary)] hover:text-[var(--ink-primary)] cursor-pointer"
        >
          <Search className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
          <span className="hidden lg:inline">OBD Lookup</span>
          <kbd className="hidden xl:inline rounded border border-[var(--border-card)] bg-[var(--bg-card)] px-1 font-mono text-[9px] text-[var(--ink-muted)]">
            Ctrl K
          </kbd>
        </button>

        {/* 2. Unified Garage Toolkit Popover (Dash Lights, Service Labs, Glossary, Scanners) */}
        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setOpenMenu((m) => (m === 'toolkit' ? 'none' : 'toolkit'))
            }
            title="Workshop Toolkit: Dash Lights, 3D Service Labs, Glossary & Parts"
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              openMenu === 'toolkit'
                ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                : 'border-[var(--border-card)] bg-[var(--bg-card-subtle)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)]'
            }`}
          >
            <BriefcaseMedical className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Toolkit</span>
            <ChevronDown className="h-3 w-3 opacity-75" />
          </button>

          {openMenu === 'toolkit' && (
            <div className="absolute top-11 right-0 z-50 w-80 sm:w-96 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-3 shadow-2xl">
              <div className="px-1 pb-2 text-[10px] font-bold tracking-wider text-[var(--ink-muted)] uppercase">
                Uganda Garage Diagnostic Toolkit
              </div>

              <div className="space-y-1.5">
                {/* Dash Lights Triage */}
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu('none');
                    openDashLights(
                      activeVehicleId === 'vw-polo-9n3' ? 'polo-epc' : null,
                    );
                  }}
                  className="flex w-full items-center gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-2.5 text-left transition hover:bg-amber-500/20 cursor-pointer"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/20 text-amber-700 dark:text-amber-300">
                    <Gauge className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-[var(--ink-primary)]">
                        Dashboard Warning Lights
                      </span>
                      <span className="rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-amber-800 dark:text-amber-200">
                        {DASH_WARNING_LIGHTS.length} LIGHTS
                      </span>
                    </div>
                    <div className="truncate text-[11px] text-[var(--ink-secondary)]">
                      EPC, Oil, PRNDS, T-BELT, Hybrid, DPF &amp; DIY fixes
                    </div>
                  </div>
                </button>

                {/* Luganda / Swahili Glossary */}
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu('none');
                    toggleGlossary();
                  }}
                  className="flex w-full items-center gap-3 rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-2.5 text-left transition hover:border-[var(--accent-primary)] cursor-pointer"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                    <Languages className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-[var(--ink-primary)]">
                        Garage Glossary (EN · LG · SW)
                      </span>
                      <span className="font-mono text-[9px] text-[var(--ink-muted)]">
                        22 TERMS
                      </span>
                    </div>
                    <div className="truncate text-[11px] text-[var(--ink-muted)]">
                      OEM names paired with Luganda, Swahili &amp; Kisekka slang
                    </div>
                  </div>
                </button>

                {/* OBD Scanners, Fluids & Vetted Garages */}
                <button
                  type="button"
                  onClick={() => {
                    setOpenMenu('none');
                    openPricingModal('tools');
                  }}
                  className="flex w-full items-center gap-3 rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-2.5 text-left transition hover:border-[var(--accent-primary)] cursor-pointer"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                    <Wrench className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-[var(--ink-primary)]">
                      OBD Scanners, Fluids &amp; UG Garages
                    </div>
                    <div className="truncate text-[11px] text-[var(--ink-muted)]">
                      Verified tools, genuine fluid specs &amp; local workshops
                    </div>
                  </div>
                </button>
              </div>

              {/* Hands-On 3D Service Labs Quick Section */}
              <div className="mt-3 border-t border-[var(--border-card)] pt-2.5">
                <div className="flex items-center justify-between px-1 pb-1.5">
                  <span className="flex items-center gap-1 text-[10px] font-bold tracking-wider text-emerald-700 dark:text-emerald-400 uppercase">
                    <Droplets className="h-3 w-3" />
                    Hands-On 3D Service Labs
                  </span>
                  <span className="font-mono text-[9px] text-[var(--ink-muted)]">
                    7 GUIDES
                  </span>
                </div>
                <div className="studio-scroll grid max-h-44 grid-cols-1 gap-1 overflow-y-auto pr-0.5">
                  {SERVICE_PROCEDURES.map((proc) => (
                    <button
                      key={proc.id}
                      type="button"
                      onClick={() => {
                        setOpenMenu('none');
                        launchServiceGuide(proc.vehicleId, proc.moduleId);
                      }}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-2.5 py-1.5 text-left text-[11px] transition hover:border-emerald-500/60 cursor-pointer"
                    >
                      <span className="truncate font-semibold text-[var(--ink-primary)]">
                        {proc.shortTitle}
                      </span>
                      {proc.hasInteractive3DSim ? (
                        <span className="shrink-0 rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-emerald-700 dark:text-emerald-300">
                          3D SIM
                        </span>
                      ) : (
                        <span className="shrink-0 font-mono text-[9px] text-[var(--ink-muted)]">
                          {proc.duration}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 3. All-Access Pass / Pricing */}
        <button
          type="button"
          onClick={() => {
            setOpenMenu('none');
            openPricingModal('learners');
          }}
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
            demoProUnlocked
              ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              : 'border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-white'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">
            {demoProUnlocked ? 'Pro' : 'Pass'}
          </span>
        </button>

        {/* 4. Compact Circular Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          title={
            theme === 'light'
              ? 'Switch to Dark Engineering Mode'
              : 'Switch to Light Blueprint Mode'
          }
          aria-label="Toggle theme"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-card)] bg-[var(--bg-card-subtle)] text-[var(--ink-primary)] transition hover:border-[var(--accent-primary)] cursor-pointer"
        >
          {theme === 'light' ? (
            <Moon className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
          ) : (
            <Sun className="h-3.5 w-3.5 text-amber-400" />
          )}
        </button>
      </div>
    </header>
  );
}
