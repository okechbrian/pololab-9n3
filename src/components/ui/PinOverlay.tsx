'use client';

import type { MutableRefObject } from 'react';
import { ArrowRight, Crosshair, X } from 'lucide-react';
import { getPartById, MODULES_BY_ID } from '@/data/modules';
import { usePoloStore } from '@/store/usePoloStore';

interface PinOverlayProps {
  pinElsRef: MutableRefObject<Record<string, HTMLButtonElement | null>>;
  leaderLineRef: MutableRefObject<SVGLineElement | null>;
}

export default function PinOverlay({
  pinElsRef,
  leaderLineRef,
}: PinOverlayProps) {
  const activeModuleId = usePoloStore((s) => s.activeModuleId);
  const selectedPartId = usePoloStore((s) => s.selectedPartId);
  const hoveredPartId = usePoloStore((s) => s.hoveredPartId);
  const showLabels = usePoloStore((s) => s.showLabels);
  const selectPart = usePoloStore((s) => s.selectPart);
  const focusSelectedPart = usePoloStore((s) => s.focusSelectedPart);
  const setHoveredPart = usePoloStore((s) => s.setHoveredPart);
  const setRightTab = usePoloStore((s) => s.setRightTab);

  const activeModule = MODULES_BY_ID[activeModuleId];
  const selectedPart = getPartById(activeModuleId, selectedPartId);

  if (activeModule.parts.length === 0) return null;

  return (
    <>
      {/* Dashed Teal Leader Line from Floating Popover to Selected 3D Pin */}
      {selectedPart && showLabels && (
        <svg className="pointer-events-none absolute inset-0 z-10 h-full w-full">
          <line
            ref={leaderLineRef}
            x1="280"
            y1="80"
            x2="280"
            y2="80"
            stroke="var(--accent-primary)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            opacity="0"
          />
        </svg>
      )}

      {/* Compact Floating White (i) Callout Pills */}
      <div
        aria-hidden={!showLabels}
        className={`pointer-events-none absolute inset-0 z-10 overflow-hidden transition-opacity duration-150 ${
          showLabels ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {activeModule.parts.map((part) => {
          const isSelected = selectedPartId === part.id;
          const isHovered = hoveredPartId === part.id;
          const label = part.shortLabel ?? part.name;
          return (
            <button
              key={part.id}
              ref={(el) => {
                pinElsRef.current[part.id] = el;
              }}
              type="button"
              onClick={() => selectPart(part.id)}
              onMouseEnter={() => setHoveredPart(part.id)}
              onMouseLeave={() => {
                if (usePoloStore.getState().hoveredPartId === part.id) {
                  setHoveredPart(null);
                }
              }}
              style={{ opacity: 0, left: 0, top: 0 }}
              className={`group absolute flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-medium shadow-sm transition-colors cursor-pointer ${
                isSelected
                  ? 'z-20 border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white shadow-md'
                  : isHovered
                    ? 'z-20 border-[var(--accent-primary)] bg-[var(--bg-card)] text-[var(--ink-primary)] shadow-md'
                    : 'z-10 border-[var(--border-card)] bg-[var(--bg-card)]/95 text-[var(--ink-primary)] hover:border-[var(--accent-primary)]'
              }`}
            >
              <span>{label}</span>
              <span
                className={`flex h-3.5 w-3.5 items-center justify-center rounded-full text-[9px] font-bold ${
                  isSelected
                    ? 'bg-white/25 text-white'
                    : 'bg-[var(--bg-card-subtle)] text-[var(--ink-muted)]'
                }`}
              >
                i
              </span>
            </button>
          );
        })}
      </div>

      {/* Spark-to-Wheels Floating 1-Sentence Inspector Popover */}
      {selectedPart && (
        <div className="absolute top-12 left-3 z-20 w-72 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)]/95 p-3.5 shadow-xl backdrop-blur-sm">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="font-display text-sm font-bold leading-tight text-[var(--ink-primary)]">
                  {selectedPart.shortLabel ?? selectedPart.name}
                </h3>
                {selectedPart.vwCode && (
                  <span className="rounded bg-[var(--accent-primary-soft)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-primary)]">
                    {selectedPart.vwCode}
                  </span>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => selectPart(null)}
              aria-label="Close part popover"
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[var(--ink-muted)] transition hover:bg-[var(--bg-card-subtle)] hover:text-[var(--ink-primary)] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
            {selectedPart.summary}
          </p>

          <div className="mt-2.5 flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-card)]">
            <button
              type="button"
              onClick={focusSelectedPart}
              className="inline-flex items-center gap-1 text-[11px] font-bold tracking-wide text-[var(--accent-primary)] uppercase hover:underline cursor-pointer"
            >
              <Crosshair className="h-3 w-3" />
              Zoom to part
            </button>
            <button
              type="button"
              onClick={() => setRightTab('diagnostics')}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--ink-secondary)] hover:text-[var(--accent-primary)] cursor-pointer"
            >
              Diagnostics
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
