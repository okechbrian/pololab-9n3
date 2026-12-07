'use client';

import { ChevronDown, ChevronRight } from 'lucide-react';
import { POLO_MODULES } from '@/data/modules';
import { usePoloStore } from '@/store/usePoloStore';

export default function LeftSidebar() {
  const activeModuleId = usePoloStore((s) => s.activeModuleId);
  const selectedPartId = usePoloStore((s) => s.selectedPartId);
  const hoveredPartId = usePoloStore((s) => s.hoveredPartId);
  const sidebarOpen = usePoloStore((s) => s.sidebarOpen);
  const setActiveModule = usePoloStore((s) => s.setActiveModule);
  const selectPart = usePoloStore((s) => s.selectPart);
  const focusSelectedPart = usePoloStore((s) => s.focusSelectedPart);
  const setHoveredPart = usePoloStore((s) => s.setHoveredPart);

  if (!sidebarOpen) return null;

  return (
    <aside className="flex h-full w-56 shrink-0 flex-col overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] shadow-sm">
      {/* Header + Progress Bar (Spark to Wheels style) */}
      <div className="border-b border-[var(--border-card)] p-3.5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-sm font-bold text-[var(--ink-primary)]">
            Systems
          </h2>
          <span className="font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
            5 / 5 Ready
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-card-subtle)]">
          <div className="h-full w-full rounded-full bg-emerald-600 dark:bg-emerald-400" />
        </div>
      </div>

      {/* Clean Accordion Chapters (zero text paragraphs) */}
      <div className="studio-scroll flex-1 space-y-1.5 overflow-y-auto p-2.5">
        {POLO_MODULES.map((mod) => {
          const isModuleActive = mod.id === activeModuleId;
          return (
            <div
              key={mod.id}
              className="rounded-xl border border-transparent transition"
            >
              <button
                type="button"
                onClick={() => setActiveModule(mod.id)}
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition cursor-pointer ${
                  isModuleActive
                    ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                    : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-card-subtle)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-bold ${
                      isModuleActive
                        ? 'bg-[var(--accent-primary)] text-white'
                        : 'bg-[var(--bg-card-subtle)] text-[var(--ink-muted)]'
                    }`}
                  >
                    {mod.phase}
                  </span>
                  <span className="truncate">{mod.shortTitle}</span>
                </span>
                {isModuleActive ? (
                  <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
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
                          if (usePoloStore.getState().hoveredPartId === part.id) {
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
          );
        })}
      </div>
    </aside>
  );
}
