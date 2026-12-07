'use client';

import type { MutableRefObject } from 'react';
import { MODULES_BY_ID } from '@/data/modules';
import { usePoloStore } from '@/store/usePoloStore';

interface PinOverlayProps {
  pinElsRef: MutableRefObject<Record<string, HTMLButtonElement | null>>;
}

export default function PinOverlay({ pinElsRef }: PinOverlayProps) {
  const activeModuleId = usePoloStore((s) => s.activeModuleId);
  const selectedPartId = usePoloStore((s) => s.selectedPartId);
  const hoveredPartId = usePoloStore((s) => s.hoveredPartId);
  const showLabels = usePoloStore((s) => s.showLabels);
  const selectPart = usePoloStore((s) => s.selectPart);
  const setHoveredPart = usePoloStore((s) => s.setHoveredPart);

  const activeModule = MODULES_BY_ID[activeModuleId];

  if (activeModule.parts.length === 0) return null;

  return (
    <div
      aria-hidden={!showLabels}
      className={`pointer-events-none absolute inset-0 z-10 overflow-hidden transition-opacity duration-150 ${
        showLabels ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {activeModule.parts.map((part) => {
        const isSelected = selectedPartId === part.id;
        const isHovered = hoveredPartId === part.id;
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
            className={`group absolute flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-medium shadow-lg backdrop-blur-md transition-colors cursor-pointer ${
              isSelected
                ? 'z-20 border-sky-400 bg-sky-500/25 text-sky-100 ring-2 ring-sky-400/35'
                : isHovered
                  ? 'z-20 border-sky-400/70 bg-slate-900/95 text-white'
                  : 'z-10 border-slate-600/70 bg-slate-900/85 text-slate-200 hover:border-sky-400/60'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isSelected
                  ? 'bg-sky-300 shadow-[0_0_8px_#38bdf8]'
                  : 'bg-sky-400/80 group-hover:bg-sky-300'
              }`}
            />
            {part.vwCode && (
              <span className="font-mono text-[10px] text-sky-300">
                {part.vwCode}
              </span>
            )}
            <span className="max-w-[140px] truncate">{part.name}</span>
          </button>
        );
      })}
    </div>
  );
}
