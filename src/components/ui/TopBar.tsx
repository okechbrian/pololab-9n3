'use client';

import { PanelLeftClose, PanelLeftOpen, RotateCcw, Wrench } from 'lucide-react';
import { POLO_MODULES } from '@/data/modules';
import { usePoloStore } from '@/store/usePoloStore';

export default function TopBar() {
  const activeModuleId = usePoloStore((s) => s.activeModuleId);
  const sidebarOpen = usePoloStore((s) => s.sidebarOpen);
  const setActiveModule = usePoloStore((s) => s.setActiveModule);
  const toggleSidebar = usePoloStore((s) => s.toggleSidebar);
  const resetCamera = usePoloStore((s) => s.resetCamera);

  return (
    <header className="z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-slate-700/60 bg-[#111827]/90 px-3 backdrop-blur-md sm:px-4">
      {/* Left: Brand & Sidebar Toggle */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={toggleSidebar}
          title={sidebarOpen ? 'Collapse component sidebar' : 'Expand component sidebar'}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-800/70 text-slate-300 transition hover:border-sky-400/60 hover:text-white cursor-pointer"
        >
          {sidebarOpen ? (
            <PanelLeftClose className="h-4 w-4" />
          ) : (
            <PanelLeftOpen className="h-4 w-4" />
          )}
        </button>

        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/40 bg-sky-500/15 text-sky-400">
            <Wrench className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <h1 className="font-display text-sm font-semibold tracking-tight text-white sm:text-base">
              PoloLab 9N3{' '}
              <span className="hidden font-normal text-slate-400 md:inline">
                — 1.6L BTS / 09G
              </span>
            </h1>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              2006 VW Polo 9N3 • Interactive 3D Mechanical Explorer
            </p>
          </div>
        </div>
      </div>

      {/* Center: Module Switcher */}
      <nav
        aria-label="Mechanical Modules"
        className="studio-scroll flex min-w-0 items-center gap-1 overflow-x-auto rounded-xl border border-slate-700/60 bg-slate-900/75 p-1"
      >
        {POLO_MODULES.map((mod) => {
          const isActive = mod.id === activeModuleId;
          const isComingSoon = mod.status === 'coming-soon';
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => setActiveModule(mod.id)}
              className={`flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium transition cursor-pointer ${
                isActive
                  ? 'bg-sky-500/20 text-sky-200 ring-1 ring-sky-400/50 shadow-sm'
                  : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
              }`}
            >
              <span>{mod.shortTitle}</span>
              {isComingSoon && (
                <span className="rounded bg-slate-800 px-1 py-0.5 text-[9px] font-semibold text-amber-400/90 border border-amber-500/25">
                  P{mod.phase}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Right: Reset Camera */}
      <button
        type="button"
        onClick={resetCamera}
        className="flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700/70 bg-slate-800/75 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/60 hover:bg-slate-800 hover:text-white cursor-pointer"
      >
        <RotateCcw className="h-3.5 w-3.5 text-sky-400" />
        <span className="hidden sm:inline">Reset Camera</span>
      </button>
    </header>
  );
}
