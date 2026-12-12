'use client';

import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import {
  BookOpen,
  Box,
  Eye,
  Home,
  Layers,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCw,
  Tag,
} from 'lucide-react';
import { MODULES_BY_ID } from '@/data/modules';
import { usePoloStore } from '@/store/usePoloStore';
import TopBar from '@/components/ui/TopBar';
import LeftSidebar from '@/components/ui/LeftSidebar';
import RightLessonPanel from '@/components/ui/RightLessonPanel';
import PinOverlay from '@/components/ui/PinOverlay';
import PricingToolsModal from '@/components/ui/PricingToolsModal';
import GlossaryModal from '@/components/ui/GlossaryModal';
import DashLightTriageModal from '@/components/ui/DashLightTriageModal';
import ObdCodeSearchModal from '@/components/ui/ObdCodeSearchModal';
import UgandaEduFooter from '@/components/ui/UgandaEduFooter';

const SceneCanvas = dynamic(() => import('@/components/scene/SceneCanvas'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--bg-canvas)] text-[var(--ink-muted)]">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[var(--border-card)] border-t-[var(--accent-primary)]" />
      <p className="mt-3 font-display text-xs font-semibold tracking-wide">
        Loading 3D Drafting Viewport...
      </p>
    </div>
  ),
});

export default function ExplorerWorkspace() {
  const activeModuleId = usePoloStore((s) => s.activeModuleId);
  const theme = usePoloStore((s) => s.theme);
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const cutawayMode = usePoloStore((s) => s.cutawayMode);
  const explodedView = usePoloStore((s) => s.explodedView);
  const showLabels = usePoloStore((s) => s.showLabels);

  const togglePlay = usePoloStore((s) => s.togglePlay);
  const toggleCutaway = usePoloStore((s) => s.toggleCutaway);
  const toggleExploded = usePoloStore((s) => s.toggleExploded);
  const toggleLabels = usePoloStore((s) => s.toggleLabels);
  const triggerZoom = usePoloStore((s) => s.triggerZoom);
  const triggerQuarterTurn = usePoloStore((s) => s.triggerQuarterTurn);
  const resetCamera = usePoloStore((s) => s.resetCamera);
  const setMobileDrawerOpen = usePoloStore((s) => s.setMobileDrawerOpen);
  const hydratePersistedState = usePoloStore((s) => s.hydratePersistedState);
  const toggleObdSearch = usePoloStore((s) => s.toggleObdSearch);

  useEffect(() => {
    hydratePersistedState();
  }, [hydratePersistedState]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        toggleObdSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleObdSearch]);

  const activeModule = MODULES_BY_ID[activeModuleId];
  const pinElsRef = useRef<Record<string, HTMLButtonElement | null>>({});
  const leaderLineRef = useRef<SVGLineElement | null>(null);

  return (
    <div
      data-theme={theme}
      className="min-h-screen w-full bg-[var(--bg-shell)] text-[var(--ink-primary)] transition-colors duration-200"
    >
      {/* Above-the-Fold Full-Viewport 3D Blueprint Workspace (#app) */}
      <section
        id="app"
        className="flex h-screen w-full flex-col overflow-hidden"
      >
        <TopBar />

        {/* 3-Column Blueprint Studio Workspace */}
        <div className="flex flex-1 gap-3 overflow-hidden p-3">
          <LeftSidebar />

        {/* Center 3D Viewport Card */}
        <main className="relative flex-1 overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-canvas)] shadow-sm">
          <SceneCanvas pinElsRef={pinElsRef} leaderLineRef={leaderLineRef} />
          <PinOverlay pinElsRef={pinElsRef} leaderLineRef={leaderLineRef} />

          {/* Top-Left Subtle Interaction Hint Pill */}
          <div className="pointer-events-none absolute top-3 left-3 z-20 flex items-center gap-2">
            <div className="rounded-full bg-[#182430]/85 px-3 py-1 text-[11px] font-medium text-white shadow-sm backdrop-blur-xs">
              Drag to turn · Scroll to zoom
            </div>
            {(activeModule.id === 'steering-suspension' ||
              activeModule.id === 'fielder-rhd-eps') && (
              <div className="rounded-full border border-[var(--accent-primary)]/40 bg-[var(--bg-card)]/90 px-2.5 py-1 font-mono text-[10px] font-bold text-[var(--accent-primary)] shadow-xs">
                {activeModule.id === 'fielder-rhd-eps'
                  ? 'RHD • DRY EPS'
                  : 'RHD • 6Q2'}
              </div>
            )}
            {activeModule.id.startsWith('aqua-') && (
              <div className="rounded-full border border-orange-500/50 bg-orange-500/15 px-2.5 py-1 font-mono text-[10px] font-bold text-orange-700 dark:text-orange-300 shadow-xs">
                HV • 144V HYBRID
              </div>
            )}
            {activeModule.id.startsWith('prado-') && (
              <div className="rounded-full border border-amber-500/50 bg-amber-500/15 px-2.5 py-1 font-mono text-[10px] font-bold text-amber-800 dark:text-amber-300 shadow-xs">
                4×4 • 1KD-FTV RHD
              </div>
            )}
            {activeModule.id.startsWith('subaru-') && (
              <div className="rounded-full border border-sky-500/50 bg-sky-500/15 px-2.5 py-1 font-mono text-[10px] font-bold text-sky-700 dark:text-sky-300 shadow-xs">
                BOXER • AWD RHD
              </div>
            )}
            {activeModule.id.startsWith('mazda-') && (
              <div className="rounded-full border border-rose-500/50 bg-rose-500/15 px-2.5 py-1 font-mono text-[10px] font-bold text-rose-700 dark:text-rose-300 shadow-xs">
                SKYACTIV • RHD
              </div>
            )}
          </div>

          {/* Top-Right Circular Icon Controls (Spark to Wheels style) */}
          <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleLabels}
              title={showLabels ? 'Hide 3D labels' : 'Show 3D labels'}
              aria-label="Labels"
              className={`flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition cursor-pointer ${
                showLabels
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                  : 'border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)]'
              }`}
            >
              <Tag className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={togglePlay}
              title={isPlaying ? 'Pause animation' : 'Play animation'}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className={`flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition cursor-pointer ${
                isPlaying
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                  : 'border-[var(--accent-control)] bg-[var(--accent-control)] text-white'
              }`}
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleCutaway}
              title={cutawayMode ? 'Solid outer housing' : 'Cutaway housing'}
              aria-label="Cutaway"
              className={`flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition cursor-pointer ${
                cutawayMode
                  ? 'border-[var(--accent-primary)] bg-[var(--bg-card)] text-[var(--accent-primary)]'
                  : 'border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-muted)]'
              }`}
            >
              <Eye className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={toggleExploded}
              title={explodedView ? 'Assemble view' : 'Exploded view'}
              aria-label="Exploded"
              className={`flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition cursor-pointer ${
                explodedView
                  ? 'border-amber-500 bg-amber-500 text-white'
                  : 'border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-muted)]'
              }`}
            >
              {explodedView ? (
                <Layers className="h-4 w-4" />
              ) : (
                <Box className="h-4 w-4" />
              )}
            </button>
          </div>

            {/* Mobile Bottom-Left Lesson / Faults Drawer Button (<1024px) */}
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-xl border border-[var(--accent-primary)]/40 bg-[var(--bg-card)]/95 px-3 py-1.5 text-xs font-bold text-[var(--accent-primary)] shadow-md backdrop-blur-xs lg:hidden cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Lesson &amp; Faults</span>
            </button>

            {/* Bottom-Right Segmented Camera Pill (+ | - | Quarter Turn | Reset) */}
          <div className="absolute right-3 bottom-3 z-20 flex items-center overflow-hidden rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] shadow-sm">
            <button
              type="button"
              onClick={() => triggerZoom('in')}
              title="Zoom in"
              aria-label="Zoom in"
              className="flex h-8 w-8 items-center justify-center text-[var(--ink-primary)] transition hover:bg-[var(--bg-card-subtle)] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
            <div className="h-4 w-px bg-[var(--border-card)]" />
            <button
              type="button"
              onClick={() => triggerZoom('out')}
              title="Zoom out"
              aria-label="Zoom out"
              className="flex h-8 w-8 items-center justify-center text-[var(--ink-primary)] transition hover:bg-[var(--bg-card-subtle)] cursor-pointer"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <div className="h-4 w-px bg-[var(--border-card)]" />
            <button
              type="button"
              onClick={triggerQuarterTurn}
              title="Quarter turn (90°)"
              aria-label="Quarter turn"
              className="flex h-8 w-8 items-center justify-center text-[var(--ink-primary)] transition hover:bg-[var(--bg-card-subtle)] cursor-pointer"
            >
              <RotateCw className="h-3.5 w-3.5" />
            </button>
            <div className="h-4 w-px bg-[var(--border-card)]" />
            <button
              type="button"
              onClick={resetCamera}
              title="Reset view"
              aria-label="Reset camera"
              className="flex h-8 w-8 items-center justify-center text-[var(--ink-primary)] transition hover:bg-[var(--bg-card-subtle)] cursor-pointer"
            >
              <Home className="h-3.5 w-3.5" />
            </button>
          </div>
        </main>

          <RightLessonPanel />
        </div>
      </section>

      {/* Below-the-Fold Uganda Educational Reference Guide & Fleet Roadmap */}
      <UgandaEduFooter />

      {/* UGX Pricing, TVET B2B & Local OBD/Parts Modal */}
      <PricingToolsModal />

      {/* English / Luganda / Swahili Garage Glossary Modal */}
      <GlossaryModal />

      {/* Dashboard Warning Lights & EPC Triage Modal */}
      <DashLightTriageModal />

      {/* Unified OBD-II / VCDS / Techstream Code Lookup (Ctrl+K) */}
      <ObdCodeSearchModal />
    </div>
  );
}
