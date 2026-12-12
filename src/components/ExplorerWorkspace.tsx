'use client';

import { useEffect, useRef, useState } from 'react';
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
  SkipForward,
  Tag,
} from 'lucide-react';
import { MODULES_BY_ID } from '@/data/modules';
import { livePhaseRef, usePoloStore } from '@/store/usePoloStore';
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

const SPEED_STOPS = [0.2, 0.5, 1.0, 1.5, 2.0];

export default function ExplorerWorkspace() {
  const activeModuleId = usePoloStore((s) => s.activeModuleId);
  const theme = usePoloStore((s) => s.theme);
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const cutawayMode = usePoloStore((s) => s.cutawayMode);
  const explodedView = usePoloStore((s) => s.explodedView);
  const showLabels = usePoloStore((s) => s.showLabels);
  const stepHoldMode = usePoloStore((s) => s.stepHoldMode);

  const togglePlay = usePoloStore((s) => s.togglePlay);
  const setSpeed = usePoloStore((s) => s.setSpeed);
  const toggleCutaway = usePoloStore((s) => s.toggleCutaway);
  const toggleExploded = usePoloStore((s) => s.toggleExploded);
  const toggleLabels = usePoloStore((s) => s.toggleLabels);
  const toggleStepHold = usePoloStore((s) => s.toggleStepHold);
  const triggerStepAdvance = usePoloStore((s) => s.triggerStepAdvance);
  const triggerZoom = usePoloStore((s) => s.triggerZoom);
  const triggerQuarterTurn = usePoloStore((s) => s.triggerQuarterTurn);
  const resetCamera = usePoloStore((s) => s.resetCamera);
  const setMobileDrawerOpen = usePoloStore((s) => s.setMobileDrawerOpen);
  const hydratePersistedState = usePoloStore((s) => s.hydratePersistedState);
  const toggleObdSearch = usePoloStore((s) => s.toggleObdSearch);

  const [hudPhase, setHudPhase] = useState({
    crankDeg: 0,
    firingCyl: 1,
    cvtRatio: 1.42,
  });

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

  useEffect(() => {
    const sync = () =>
      setHudPhase({
        crankDeg: livePhaseRef.crankDeg,
        firingCyl: livePhaseRef.firingCyl,
        cvtRatio: livePhaseRef.cvtRatio,
      });
    sync();
    if (!isPlaying) return;
    const id = window.setInterval(sync, 250);
    return () => window.clearInterval(id);
  }, [isPlaying, activeModuleId]);

  const activeModule = MODULES_BY_ID[activeModuleId];
  const pinElsRef = useRef<Record<string, HTMLButtonElement | null>>({});
  const leaderLineRef = useRef<SVGLineElement | null>(null);

  const isEngineModule =
    activeModule.id === 'bts-engine' ||
    activeModule.id === 'fielder-1nz-engine' ||
    activeModule.id === 'aqua-1nz-fxe-atkinson' ||
    activeModule.id === 'prado-1kd-diesel' ||
    activeModule.id === 'subaru-boxer-engine' ||
    activeModule.id === 'mazda-skyactiv-engine';
  const isCvtModule = activeModule.id === 'fielder-super-cvti';

  const cycleSpeed = () => {
    const next =
      SPEED_STOPS.find((s) => s > speed + 0.05) ?? SPEED_STOPS[0];
    setSpeed(next);
  };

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
        <div className="spanner-top-rule h-[2.5px] w-full shrink-0" />
        <TopBar />

        {/* 3-Column Blueprint Studio Workspace */}
        <div className="flex flex-1 gap-3 overflow-hidden p-3">
          <LeftSidebar />

          {/* Center 3D Viewport Card */}
          <main className="spanner-drafting-grid relative flex-1 overflow-hidden rounded-2xl border border-[var(--border-card)] shadow-sm">
            {/* Subtle Technical Drafting Corner Registration Marks */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2 left-2 z-10 h-2.5 w-2.5 border-t-2 border-l-2 border-[var(--accent-primary)]/35"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2 right-2 z-10 h-2.5 w-2.5 border-t-2 border-r-2 border-[var(--accent-primary)]/35"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-2 z-10 h-2.5 w-2.5 border-b-2 border-l-2 border-[var(--accent-primary)]/35"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 right-2 z-10 h-2.5 w-2.5 border-b-2 border-r-2 border-[var(--accent-primary)]/35"
            />
            <SceneCanvas pinElsRef={pinElsRef} leaderLineRef={leaderLineRef} />
            <PinOverlay pinElsRef={pinElsRef} leaderLineRef={leaderLineRef} />

            {/* Top-Left Subtle Context Badge */}
            <div className="pointer-events-none absolute top-3 left-3 z-20 flex items-center gap-1.5">
              <div className="hidden sm:block rounded-full bg-[#182430]/80 px-2.5 py-1 text-[10.5px] font-medium text-white/95 shadow-xs backdrop-blur-xs">
                Drag to orbit · Scroll to zoom
              </div>
              {(activeModule.id === 'steering-suspension' ||
                activeModule.id === 'fielder-rhd-eps') && (
                <div className="rounded-full border border-[var(--accent-primary)]/40 bg-[var(--bg-card)]/90 px-2.5 py-1 font-mono text-[10px] font-bold text-[var(--accent-primary)] shadow-xs">
                  {activeModule.id === 'fielder-rhd-eps'
                    ? 'RHD · DRY EPS'
                    : 'RHD · 6Q2'}
                </div>
              )}
              {activeModule.id.startsWith('aqua-') && (
                <div className="rounded-full border border-orange-500/50 bg-orange-500/15 px-2.5 py-1 font-mono text-[10px] font-bold text-orange-700 dark:text-orange-300 shadow-xs">
                  HV · 144V HYBRID
                </div>
              )}
              {activeModule.id.startsWith('prado-') && (
                <div className="rounded-full border border-amber-500/50 bg-amber-500/15 px-2.5 py-1 font-mono text-[10px] font-bold text-amber-800 dark:text-amber-300 shadow-xs">
                  4×4 · 1KD-FTV RHD
                </div>
              )}
              {activeModule.id.startsWith('subaru-') && (
                <div className="rounded-full border border-sky-500/50 bg-sky-500/15 px-2.5 py-1 font-mono text-[10px] font-bold text-sky-700 dark:text-sky-300 shadow-xs">
                  BOXER · AWD RHD
                </div>
              )}
              {activeModule.id.startsWith('mazda-') && (
                <div className="rounded-full border border-rose-500/50 bg-rose-500/15 px-2.5 py-1 font-mono text-[10px] font-bold text-rose-700 dark:text-rose-300 shadow-xs">
                  SKYACTIV · RHD
                </div>
              )}
            </div>

            {/* Top-Right Unified Segmented View-Mode Pill (Cutaway | Exploded | Labels) */}
            <div className="absolute top-3 right-3 z-20 flex items-center overflow-hidden rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)]/95 shadow-sm backdrop-blur-xs">
              <button
                type="button"
                onClick={toggleCutaway}
                title={cutawayMode ? 'Solid outer housing' : 'Cutaway housing'}
                aria-label="Cutaway"
                className={`flex h-8 items-center gap-1 px-2.5 text-[11px] font-semibold transition cursor-pointer ${
                  cutawayMode
                    ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                    : 'text-[var(--ink-muted)] hover:bg-[var(--bg-card-subtle)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                <span className="hidden xl:inline">Cutaway</span>
              </button>
              <div className="h-4 w-px bg-[var(--border-card)]" />
              <button
                type="button"
                onClick={toggleExploded}
                title={explodedView ? 'Assemble view' : 'Exploded view'}
                aria-label="Exploded"
                className={`flex h-8 items-center gap-1 px-2.5 text-[11px] font-semibold transition cursor-pointer ${
                  explodedView
                    ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                    : 'text-[var(--ink-muted)] hover:bg-[var(--bg-card-subtle)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {explodedView ? (
                  <Layers className="h-3.5 w-3.5" />
                ) : (
                  <Box className="h-3.5 w-3.5" />
                )}
                <span className="hidden xl:inline">Explode</span>
              </button>
              <div className="h-4 w-px bg-[var(--border-card)]" />
              <button
                type="button"
                onClick={toggleLabels}
                title={showLabels ? 'Hide 3D pins' : 'Show 3D pins'}
                aria-label="Labels"
                className={`flex h-8 items-center gap-1 px-2.5 text-[11px] font-semibold transition cursor-pointer ${
                  showLabels
                    ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                    : 'text-[var(--ink-muted)] hover:bg-[var(--bg-card-subtle)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <Tag className="h-3.5 w-3.5" />
                <span className="hidden xl:inline">Pins</span>
              </button>
            </div>

            {/* Mobile Bottom-Left Lesson / Faults Drawer Button (<1024px) */}
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-xl border border-[var(--accent-primary)]/40 bg-[var(--bg-card)]/95 px-3 py-1.5 text-xs font-bold text-[var(--accent-primary)] shadow-md backdrop-blur-xs lg:hidden cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Lesson</span>
            </button>

            {/* Bottom-Center Sleek Simulation Playback & Speed Dock (Replaces redundant Controls tab!) */}
            <div className="absolute bottom-3 left-1/2 z-20 hidden -translate-x-1/2 sm:flex items-center overflow-hidden rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)]/95 shadow-sm backdrop-blur-xs">
              <button
                type="button"
                onClick={togglePlay}
                title={isPlaying ? 'Pause simulation' : 'Play simulation'}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className={`flex h-8 items-center gap-1 px-2.5 text-[11px] font-bold transition cursor-pointer ${
                  isPlaying
                    ? 'bg-[var(--accent-primary)] text-white'
                    : 'bg-[var(--accent-control)] text-white'
                }`}
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
              </button>

              <button
                type="button"
                onClick={cycleSpeed}
                title="Click to cycle simulation speed (0.2× – 2.0×)"
                className="flex h-8 items-center px-2.5 font-mono text-[11px] font-bold text-[var(--ink-primary)] transition hover:bg-[var(--bg-card-subtle)] cursor-pointer"
              >
                {speed.toFixed(1)}×
              </button>

              {isEngineModule && (
                <>
                  <div className="h-4 w-px bg-[var(--border-card)]" />
                  <button
                    type="button"
                    onClick={toggleStepHold}
                    title="Classroom Step-Hold: pause automatically every 180° stroke"
                    className={`flex h-8 items-center px-2 text-[10.5px] font-bold transition cursor-pointer ${
                      stepHoldMode
                        ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                        : 'text-[var(--ink-muted)] hover:bg-[var(--bg-card-subtle)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {stepHoldMode ? 'HOLD ON' : 'Hold'}
                  </button>
                  {stepHoldMode && (
                    <button
                      type="button"
                      onClick={triggerStepAdvance}
                      title="Advance 180° to next stroke"
                      className="flex h-8 items-center gap-0.5 bg-[var(--accent-primary)] px-2 text-[10.5px] font-bold text-white cursor-pointer"
                    >
                      <SkipForward className="h-3 w-3" />
                      <span>180°</span>
                    </button>
                  )}
                  <div className="h-4 w-px bg-[var(--border-card)]" />
                  <span className="hidden md:inline px-2.5 font-mono text-[10px] font-semibold text-[var(--ink-muted)]">
                    CYL {hudPhase.firingCyl} · {hudPhase.crankDeg}°
                  </span>
                </>
              )}

              {isCvtModule && (
                <>
                  <div className="h-4 w-px bg-[var(--border-card)]" />
                  <span className="px-2.5 font-mono text-[10px] font-semibold text-[var(--ink-muted)]">
                    Ratio {hudPhase.cvtRatio.toFixed(2)}:1
                  </span>
                </>
              )}
            </div>

            {/* Bottom-Right Segmented Camera Pill (+ | - | Quarter Turn | Reset) */}
            <div className="absolute right-3 bottom-3 z-20 flex items-center overflow-hidden rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)]/95 shadow-sm backdrop-blur-xs">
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

      {/* Modals */}
      <PricingToolsModal />
      <GlossaryModal />
      <DashLightTriageModal />
      <ObdCodeSearchModal />
    </div>
  );
}
