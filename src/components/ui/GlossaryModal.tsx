'use client';

import { useMemo, useState } from 'react';
import { BookMarked, Languages, Search, Wrench, X } from 'lucide-react';
import { UGANDA_GARAGE_GLOSSARY } from '@/data/curriculum/glossary';
import { getVehicleById } from '@/data/vehicles';
import { usePoloStore } from '@/store/usePoloStore';
import type { GlossaryEntry } from '@/types/polo';

const CATEGORIES: Array<'All' | GlossaryEntry['category']> = [
  'All',
  'Engine',
  'Transmission',
  'Hybrid & Electrical',
  'Chassis & RHD',
  'Fluids & Service',
];

export default function GlossaryModal() {
  const glossaryOpen = usePoloStore((s) => s.glossaryOpen);
  const setGlossaryOpen = usePoloStore((s) => s.setGlossaryOpen);
  const activeVehicleId = usePoloStore((s) => s.activeVehicleId);

  const [query, setQuery] = useState('');
  const [category, setCategory] =
    useState<'All' | GlossaryEntry['category']>('All');
  const [onlyCurrentCar, setOnlyCurrentCar] = useState(false);

  const vehicle = getVehicleById(activeVehicleId);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const carKeyword = vehicle.model.split(' ')[0].toLowerCase();
    return UGANDA_GARAGE_GLOSSARY.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (onlyCurrentCar) {
        const matchesCar = item.vehicleTags.some(
          (t) =>
            t.toLowerCase().includes(carKeyword) ||
            t.toLowerCase().includes(vehicle.make.toLowerCase()) ||
            t.toLowerCase().includes('all 6'),
        );
        if (!matchesCar) return false;
      }
      if (!q) return true;
      return (
        item.english.toLowerCase().includes(q) ||
        item.luganda.toLowerCase().includes(q) ||
        item.swahili.toLowerCase().includes(q) ||
        item.garageSlang.toLowerCase().includes(q) ||
        item.ugandaTip.toLowerCase().includes(q) ||
        (item.obdHint?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [query, category, onlyCurrentCar, vehicle.make, vehicle.model]);

  if (!glossaryOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="English, Luganda and Swahili Uganda Garage Glossary"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={() => setGlossaryOpen(false)}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-card)] bg-[var(--bg-card-subtle)] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
              <Languages className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-[var(--ink-primary)] sm:text-lg">
                Uganda Garage Glossary (English · Luganda · Swahili)
              </h2>
              <p className="text-xs text-[var(--ink-muted)]">
                OEM part names paired with Kisekka / Katwe workshop terminology
                &amp; OBD-II clues
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setGlossaryOpen(false)}
            aria-label="Close glossary"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Search & Filters */}
        <div className="space-y-2.5 border-b border-[var(--border-card)] bg-[var(--bg-card)] px-5 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-[200px] flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search English, Luganda, Swahili, or OBD code (e.g. P0A80, Buusi, Lujegere)..."
                className="w-full rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] py-2 pr-3 pl-8 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setOnlyCurrentCar((v) => !v)}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                onlyCurrentCar
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                  : 'border-[var(--border-card)] bg-[var(--bg-card-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {vehicle.make} {vehicle.model.split('/')[0].trim()} Only
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  category === cat
                    ? 'bg-[var(--pill-active-bg)] text-[var(--pill-active-text)]'
                    : 'border border-[var(--border-card)] bg-[var(--bg-card-subtle)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Entries */}
        <div className="studio-scroll flex-1 space-y-2.5 overflow-y-auto p-5">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[var(--border-card)] p-6 text-center text-xs text-[var(--ink-muted)]">
              No matching terms found. Try clearing the search or switching off
              the current-vehicle filter.
            </div>
          ) : (
            filtered.map((entry) => (
              <div
                key={entry.id}
                className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <BookMarked className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                      <h3 className="text-sm font-bold text-[var(--ink-primary)]">
                        {entry.english}
                      </h3>
                    </div>
                    <div className="mt-1 flex flex-wrap gap-1.5 text-[11px]">
                      <span className="rounded-md bg-amber-500/15 px-2 py-0.5 font-semibold text-amber-800 dark:text-amber-300">
                        Luganda: {entry.luganda}
                      </span>
                      <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-semibold text-emerald-800 dark:text-emerald-300">
                        Swahili: {entry.swahili}
                      </span>
                      <span className="rounded-md border border-[var(--border-card)] bg-[var(--bg-card)] px-2 py-0.5 text-[var(--ink-secondary)]">
                        Garage: {entry.garageSlang}
                      </span>
                    </div>
                  </div>

                  {entry.obdHint && (
                    <span className="rounded-md border border-[var(--border-card)] bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--accent-control)]">
                      {entry.obdHint}
                    </span>
                  )}
                </div>

                <p className="mt-2 flex items-start gap-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  <Wrench className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
                  <span>{entry.ugandaTip}</span>
                </p>

                <div className="mt-2 flex flex-wrap gap-1">
                  {entry.vehicleTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-[var(--bg-card)] px-1.5 py-0.5 font-mono text-[9px] text-[var(--ink-muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
