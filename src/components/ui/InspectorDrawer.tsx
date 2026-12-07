'use client';

import {
  AlertTriangle,
  Cpu,
  Info,
  Link2,
  MousePointerClick,
  Wrench,
  X,
} from 'lucide-react';
import { getPartById } from '@/data/modules';
import { usePoloStore } from '@/store/usePoloStore';

export default function InspectorDrawer() {
  const activeModuleId = usePoloStore((s) => s.activeModuleId);
  const selectedPartId = usePoloStore((s) => s.selectedPartId);
  const selectPart = usePoloStore((s) => s.selectPart);

  const part = getPartById(activeModuleId, selectedPartId);

  if (!part) {
    return (
      <div className="pointer-events-none absolute right-4 bottom-20 z-20 hidden items-center gap-2 rounded-full border border-slate-700/60 bg-[#111827]/80 px-3.5 py-2 text-xs text-slate-300 shadow-lg backdrop-blur-md md:flex">
        <MousePointerClick className="h-3.5 w-3.5 text-sky-400" />
        <span>Click any 3D assembly or sidebar part to inspect specs</span>
      </div>
    );
  }

  return (
    <aside className="absolute top-3 right-3 bottom-20 z-20 flex w-96 max-w-[92vw] flex-col overflow-hidden rounded-2xl border border-slate-700/60 bg-[#111827]/90 shadow-2xl backdrop-blur-md">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 border-b border-slate-700/60 p-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium text-sky-400">
              {part.category}
            </span>
            {part.vwCode && (
              <span className="rounded-md border border-sky-400/40 bg-sky-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-300">
                {part.vwCode}
              </span>
            )}
          </div>
          <h2 className="mt-1.5 font-display text-base font-semibold leading-snug text-white">
            {part.name}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => selectPart(null)}
          aria-label="Close inspector"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-800/80 text-slate-400 transition hover:border-slate-500 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Scrollable Technical Details */}
      <div className="studio-scroll flex-1 space-y-4 overflow-y-auto p-4 text-sm">
        {/* What it does */}
        <section>
          <h3 className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
            <Info className="h-3.5 w-3.5 text-sky-400" />
            What it does
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
            {part.summary}
          </p>
        </section>

        {/* How it connects */}
        <section>
          <h3 className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
            <Link2 className="h-3.5 w-3.5 text-sky-400" />
            How it connects
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
            {part.howItWorks}
          </p>
        </section>

        {/* Common 9N3 Failure Symptoms */}
        <section>
          <h3 className="flex items-center gap-1.5 text-xs font-semibold text-amber-300">
            <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
            Common 9N3 Failure Symptoms
          </h3>
          <ul className="mt-2 space-y-1.5">
            {part.failureSymptoms.map((symptom, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 rounded-lg border border-amber-500/15 bg-amber-500/5 px-2.5 py-2 text-xs leading-relaxed text-slate-200"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                <span>{symptom}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Maintenance Specs / Fluid & Torque Notes */}
        {part.maintenanceNote && (
          <section className="rounded-xl border border-sky-400/25 bg-sky-500/10 p-3">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold text-sky-200">
              <Wrench className="h-3.5 w-3.5 text-sky-400" />
              Maintenance, Fluid &amp; Torque Notes
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
              {part.maintenanceNote}
            </p>
          </section>
        )}

        {/* Related OBD-II / VCDS Fault Codes */}
        {part.obdCodes && part.obdCodes.length > 0 && (
          <section>
            <h3 className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
              <Cpu className="h-3.5 w-3.5 text-sky-400" />
              Related OBD-II / VCDS Codes
            </h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {part.obdCodes.map((code) => (
                <span
                  key={code}
                  className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-xs font-medium text-amber-300"
                >
                  {code}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>
    </aside>
  );
}
