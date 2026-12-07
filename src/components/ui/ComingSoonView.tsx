'use client';

import { ArrowLeft, CheckCircle2, Clock3, Wrench } from 'lucide-react';
import { usePoloStore } from '@/store/usePoloStore';
import type { PoloModule } from '@/types/polo';

interface ComingSoonViewProps {
  module: PoloModule;
}

export default function ComingSoonView({ module }: ComingSoonViewProps) {
  const setActiveModule = usePoloStore((s) => s.setActiveModule);

  return (
    <div className="flex h-full w-full items-center justify-center bg-[#0B0F17] p-6">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-700/60 bg-[#111827]/85 p-6 shadow-2xl backdrop-blur-md sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/15 px-3 py-1 text-xs font-medium text-amber-300">
            <Clock3 className="h-3.5 w-3.5" />
            Coming in Phase {module.phase}
          </span>
          <span className="rounded-full border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs text-slate-300">
            {module.difficulty}
          </span>
        </div>

        <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white">
          {module.title}
        </h2>
        <p className="mt-1 font-mono text-xs text-sky-400">{module.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          {module.description}
        </p>

        {/* Key Module Specs */}
        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {module.specs.map((spec) => (
            <div
              key={spec.label}
              className="rounded-xl border border-slate-700/60 bg-slate-900/70 px-3.5 py-2.5"
            >
              <div className="text-[11px] text-slate-400">{spec.label}</div>
              <div className="tabular-nums mt-0.5 text-sm font-medium text-slate-100">
                {spec.value}
              </div>
            </div>
          ))}
        </div>

        {/* Planned 3D Assemblies */}
        {module.plannedHighlights && module.plannedHighlights.length > 0 && (
          <div className="mt-6 rounded-2xl border border-slate-700/50 bg-slate-900/60 p-4">
            <h3 className="flex items-center gap-2 text-xs font-semibold text-slate-200">
              <Wrench className="h-3.5 w-3.5 text-sky-400" />
              Planned 3D Cutaway Assemblies &amp; Diagnostics
            </h3>
            <ul className="mt-2.5 space-y-2">
              {module.plannedHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-relaxed text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={() => setActiveModule('bts-engine')}
            className="inline-flex items-center gap-2 rounded-xl border border-sky-400/50 bg-sky-500/20 px-4 py-2 text-xs font-semibold text-sky-100 transition hover:bg-sky-500/30 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Module 1: 1.6L BTS Engine
          </button>
        </div>
      </div>
    </div>
  );
}
