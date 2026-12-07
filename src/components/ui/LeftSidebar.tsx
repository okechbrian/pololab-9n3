'use client';

import { ChevronRight, Cpu, Layers } from 'lucide-react';
import { MODULES_BY_ID } from '@/data/modules';
import { usePoloStore } from '@/store/usePoloStore';
import type { PoloPart } from '@/types/polo';

export default function LeftSidebar() {
  const activeModuleId = usePoloStore((s) => s.activeModuleId);
  const selectedPartId = usePoloStore((s) => s.selectedPartId);
  const hoveredPartId = usePoloStore((s) => s.hoveredPartId);
  const sidebarOpen = usePoloStore((s) => s.sidebarOpen);
  const selectPart = usePoloStore((s) => s.selectPart);
  const setHoveredPart = usePoloStore((s) => s.setHoveredPart);

  const activeModule = MODULES_BY_ID[activeModuleId];

  if (!sidebarOpen) return null;

  // Group parts by mechanical category while preserving declaration order
  const categories = activeModule.parts.reduce<Record<string, PoloPart[]>>(
    (acc, part) => {
      if (!acc[part.category]) acc[part.category] = [];
      acc[part.category].push(part);
      return acc;
    },
    {}
  );

  return (
    <aside className="absolute top-3 bottom-20 left-3 z-20 flex w-72 flex-col overflow-hidden rounded-2xl border border-slate-700/60 bg-[#111827]/85 shadow-2xl backdrop-blur-md">
      {/* Lesson / Module Overview */}
      <div className="border-b border-slate-700/60 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-sky-400">
            <Cpu className="h-3.5 w-3.5" />
            Module {activeModule.phase}
          </span>
          <span className="rounded-full border border-slate-700 bg-slate-800/80 px-2 py-0.5 text-[11px] text-slate-300">
            {activeModule.difficulty}
          </span>
        </div>

        <h2 className="mt-1.5 font-display text-base font-semibold leading-snug text-white">
          {activeModule.title}
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-300/90">
          {activeModule.description}
        </p>

        {/* Key Technical Specs Grid */}
        <div className="mt-3 grid grid-cols-2 gap-1.5">
          {activeModule.specs.map((spec) => (
            <div
              key={spec.label}
              className="rounded-lg border border-slate-700/50 bg-slate-900/70 px-2.5 py-1.5"
            >
              <div className="text-[10px] text-slate-400">{spec.label}</div>
              <div className="tabular-nums truncate text-xs font-medium text-slate-100">
                {spec.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Clickable Components List */}
      <div className="studio-scroll flex-1 overflow-y-auto p-3">
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
            <Layers className="h-3.5 w-3.5 text-sky-400" />
            Assemblies ({activeModule.parts.length})
          </span>
          {selectedPartId && (
            <button
              type="button"
              onClick={() => selectPart(null)}
              className="text-[11px] text-sky-400 hover:text-sky-300 cursor-pointer"
            >
              Clear focus
            </button>
          )}
        </div>

        <div className="space-y-3">
          {Object.entries(categories).map(([category, parts]) => (
            <div key={category}>
              <div className="mb-1 px-1 text-[11px] font-medium text-slate-400">
                {category}
              </div>
              <div className="space-y-1">
                {parts.map((part) => {
                  const isSelected = selectedPartId === part.id;
                  const isHovered = hoveredPartId === part.id;
                  return (
                    <button
                      key={part.id}
                      type="button"
                      onClick={() => selectPart(part.id)}
                      onMouseEnter={() => setHoveredPart(part.id)}
                      onMouseLeave={() => {
                        if (usePoloStore.getState().hoveredPartId === part.id) {
                          setHoveredPart(null);
                        }
                      }}
                      className={`group flex w-full items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-left transition cursor-pointer ${
                        isSelected
                          ? 'border-sky-400/70 bg-sky-500/15 text-white shadow-sm'
                          : isHovered
                            ? 'border-slate-600 bg-slate-800/80 text-white'
                            : 'border-transparent bg-slate-900/45 text-slate-300 hover:border-slate-700 hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-medium">
                          {part.name}
                        </div>
                        {part.vwCode && (
                          <div className="mt-0.5 font-mono text-[10px] text-sky-400/90">
                            {part.vwCode}
                          </div>
                        )}
                      </div>
                      <ChevronRight
                        className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                          isSelected
                            ? 'translate-x-0.5 text-sky-400'
                            : 'text-slate-500 group-hover:text-slate-300'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
