'use client';

import { useState } from 'react';
import {
  CarFront,
  ChevronDown,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
} from 'lucide-react';
import { POLO_MODULES } from '@/data/modules';
import { getVehicleById } from '@/data/vehicles';
import { usePoloStore } from '@/store/usePoloStore';

export default function TopBar() {
  const activeVehicleId = usePoloStore((s) => s.activeVehicleId);
  const activeModuleId = usePoloStore((s) => s.activeModuleId);
  const sidebarOpen = usePoloStore((s) => s.sidebarOpen);
  const theme = usePoloStore((s) => s.theme);
  const setActiveModule = usePoloStore((s) => s.setActiveModule);
  const toggleSidebar = usePoloStore((s) => s.toggleSidebar);
  const toggleTheme = usePoloStore((s) => s.toggleTheme);

  const [vehicleOpen, setVehicleOpen] = useState(false);
  const vehicle = getVehicleById(activeVehicleId);

  return (
    <header className="relative z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-[var(--border-card)] bg-[var(--bg-card)] px-3 sm:px-5">
      {/* Left: Sidebar toggle, Brand Mark & Modular Vehicle Pill */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={toggleSidebar}
          title={sidebarOpen ? 'Hide systems list' : 'Show systems list'}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] text-[var(--ink-secondary)] transition hover:border-[var(--accent-primary)] hover:text-[var(--ink-primary)] cursor-pointer"
        >
          {sidebarOpen ? (
            <PanelLeftClose className="h-4 w-4" />
          ) : (
            <PanelLeftOpen className="h-4 w-4" />
          )}
        </button>

        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-primary)] text-white shadow-sm">
            <CarFront className="h-4 w-4" />
          </div>
          <span className="font-display text-base font-bold tracking-tight text-[var(--ink-primary)]">
            PoloLab
          </span>
        </div>

        {/* Modular Vehicle Selector Pill */}
        <div className="relative hidden md:block">
          <button
            type="button"
            onClick={() => setVehicleOpen((v) => !v)}
            className="flex items-center gap-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-3 py-1 text-xs font-medium text-[var(--ink-secondary)] transition hover:border-[var(--accent-primary)] cursor-pointer"
          >
            <span>
              {vehicle.year} {vehicle.make} {vehicle.model}
            </span>
            <span className="rounded bg-[var(--accent-primary-soft)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-primary)]">
              {vehicle.orientation}
            </span>
            <ChevronDown className="h-3.5 w-3.5 opacity-70" />
          </button>

          {vehicleOpen && (
            <div className="absolute top-10 left-0 z-40 w-64 rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] p-2.5 shadow-xl">
              <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                Active Vehicle Profile
              </div>
              <div className="mt-1 rounded-lg border border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)] p-2.5">
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--ink-primary)]">
                  <span>
                    {vehicle.year} {vehicle.make} {vehicle.model}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--accent-primary)]">
                    {vehicle.orientation}
                  </span>
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">
                  {vehicle.code} • {vehicle.drivetrain}
                </div>
              </div>
              <div className="mt-2 rounded-lg border border-dashed border-[var(--border-card)] px-2.5 py-2 text-[11px] text-[var(--ink-muted)]">
                Modular vehicle registry active — additional models plug into{' '}
                <code className="font-mono text-[10px]">VehicleProfile</code>.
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
        {POLO_MODULES.map((mod) => {
          const isActive = mod.id === activeModuleId;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => setActiveModule(mod.id)}
              className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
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

      {/* Right: Optional Dark / Light Blueprint Theme Toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        title={
          theme === 'light'
            ? 'Switch to dark engineering mode'
            : 'Switch to light blueprint mode'
        }
        className="flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition hover:border-[var(--accent-primary)] cursor-pointer"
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
    </header>
  );
}
