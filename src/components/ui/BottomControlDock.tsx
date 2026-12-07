'use client';

import { Box, Eye, Layers, Pause, Play, Tag } from 'lucide-react';
import { usePoloStore } from '@/store/usePoloStore';

export default function BottomControlDock() {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const cutawayMode = usePoloStore((s) => s.cutawayMode);
  const explodedView = usePoloStore((s) => s.explodedView);
  const showLabels = usePoloStore((s) => s.showLabels);

  const togglePlay = usePoloStore((s) => s.togglePlay);
  const setSpeed = usePoloStore((s) => s.setSpeed);
  const toggleCutaway = usePoloStore((s) => s.toggleCutaway);
  const toggleExploded = usePoloStore((s) => s.toggleExploded);
  const toggleLabels = usePoloStore((s) => s.toggleLabels);

  return (
    <div className="pointer-events-auto absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 flex-wrap items-center justify-center gap-2 rounded-2xl border border-slate-700/60 bg-[#111827]/90 px-3 py-2 shadow-2xl backdrop-blur-md">
      {/* Play / Pause */}
      <button
        type="button"
        onClick={togglePlay}
        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
          isPlaying
            ? 'bg-sky-500/20 text-sky-200 ring-1 ring-sky-400/50'
            : 'bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/50'
        }`}
      >
        {isPlaying ? (
          <>
            <Pause className="h-3.5 w-3.5" />
            <span>Pause</span>
          </>
        ) : (
          <>
            <Play className="h-3.5 w-3.5" />
            <span>Play</span>
          </>
        )}
      </button>

      {/* Speed Slider */}
      <div className="flex items-center gap-2 rounded-xl border border-slate-700/60 bg-slate-900/70 px-3 py-1.5">
        <span className="text-[11px] text-slate-400">Speed</span>
        <input
          type="range"
          min={0.1}
          max={2.0}
          step={0.1}
          value={speed}
          onChange={(e) => setSpeed(parseFloat(e.target.value))}
          aria-label="Animation speed"
          className="studio-range w-20 sm:w-24"
        />
        <span className="tabular-nums w-8 text-right font-mono text-xs font-medium text-sky-300">
          {speed.toFixed(1)}x
        </span>
      </div>

      <div className="hidden h-5 w-px bg-slate-700/70 sm:block" />

      {/* Cutaway / X-Ray */}
      <button
        type="button"
        onClick={toggleCutaway}
        className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
          cutawayMode
            ? 'border-sky-400/60 bg-sky-500/20 text-sky-100'
            : 'border-slate-700/70 bg-slate-800/70 text-slate-300 hover:border-slate-600 hover:text-white'
        }`}
      >
        <Eye className="h-3.5 w-3.5 text-sky-400" />
        <span>Cutaway</span>
      </button>

      {/* Exploded View */}
      <button
        type="button"
        onClick={toggleExploded}
        className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
          explodedView
            ? 'border-amber-400/60 bg-amber-500/20 text-amber-100'
            : 'border-slate-700/70 bg-slate-800/70 text-slate-300 hover:border-slate-600 hover:text-white'
        }`}
      >
        {explodedView ? (
          <Layers className="h-3.5 w-3.5 text-amber-400" />
        ) : (
          <Box className="h-3.5 w-3.5 text-slate-400" />
        )}
        <span>Exploded</span>
      </button>

      {/* 3D Labels */}
      <button
        type="button"
        onClick={toggleLabels}
        className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
          showLabels
            ? 'border-sky-400/60 bg-sky-500/20 text-sky-100'
            : 'border-slate-700/70 bg-slate-800/70 text-slate-300 hover:border-slate-600 hover:text-white'
        }`}
      >
        <Tag className="h-3.5 w-3.5 text-sky-400" />
        <span>Labels</span>
      </button>
    </div>
  );
}
