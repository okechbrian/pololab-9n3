'use client';

import { create } from 'zustand';
import { getVehicleById } from '@/data/vehicles';
import type {
  FielderCvtSimState,
  GearboxSimState,
  LearnSubTab,
  ModuleId,
  PricingModalTab,
  RightPanelTab,
  SubaruPlugSimState,
  ThemeMode,
  UgandaLicense,
} from '@/types/polo';

const LICENSE_STORAGE_KEY = 'pololab_ug_license_v1';
const QUIZ_STORAGE_KEY = 'pololab_ug_quiz_scores_v1';

export const DEFAULT_GEARBOX_SIM: GearboxSimState = {
  drainPlugOpen: false,
  standpipeInstalled: true,
  fillHoseConnected: false,
  topFillActive: false,
  engineRunning: false,
  gearPosition: 'P',
  atfTempC: 28,
  selectedFluid: 'jws3309',
  fluidLiters: 3.1,
  fluidFreshness: 'old',
};

export const DEFAULT_FIELDER_CVT_SIM: FielderCvtSimState = {
  sideFillPlugOpen: false,
  bottomDrainOpen: false,
  overflowTubeIn: true,
  engineRunning: false,
  cvtTempC: 28,
  selectedFluid: 'cvt-fe',
  fluidLiters: 3.4,
  fluidFreshness: 'old',
};

export const DEFAULT_SUBARU_PLUG_SIM: SubaruPlugSimState = {
  activeDrainPlug: 'none',
  sideFillOpen: false,
  cvtTempC: 38,
  selectedFluid: 'cvtf-ii',
};

/**
 * Shared 60fps simulation telemetry ref updated inside R3F useFrame without
 * triggering React re-renders. Read at 4Hz by RightLessonPanel & ModuleSchematics.
 */
export const livePhaseRef = {
  crankDeg: 0,
  firingCyl: 1 as 1 | 2 | 3 | 4,
  cvtRatio: 1.42,
};

interface PoloState {
  activeVehicleId: string;
  activeModuleId: ModuleId;
  visitedModules: ModuleId[];
  selectedPartId: string | null;
  hoveredPartId: string | null;
  isPlaying: boolean;
  speed: number;
  cutawayMode: boolean;
  explodedView: boolean;
  showLabels: boolean;
  sidebarOpen: boolean;
  mobileDrawerOpen: boolean;
  stepHoldMode: boolean;
  stepAdvanceTick: number;
  theme: ThemeMode;
  rightTab: RightPanelTab;
  learnSubTab: LearnSubTab;
  pricingModalOpen: boolean;
  pricingModalTab: PricingModalTab;
  glossaryOpen: boolean;
  dashLightsOpen: boolean;
  activeDashLightId: string | null;
  obdSearchOpen: boolean;
  demoProUnlocked: boolean;
  ugandaLicense: UgandaLicense | null;
  quizScores: Partial<Record<ModuleId, { score: number; total: number }>>;
  gearboxSim: GearboxSimState;
  fielderCvtSim: FielderCvtSimState;
  subaruPlugSim: SubaruPlugSimState;
  activeServiceStep: number;
  cameraResetTick: number;
  cameraZoomTick: number;
  cameraZoomDir: 'in' | 'out';
  cameraQuarterTurnTick: number;
  zoomToPartTick: number;

  setActiveVehicle: (id: string) => void;
  setActiveModule: (id: ModuleId) => void;
  selectPart: (id: string | null) => void;
  focusSelectedPart: () => void;
  setHoveredPart: (id: string | null) => void;
  togglePlay: () => void;
  setSpeed: (speed: number) => void;
  toggleCutaway: () => void;
  toggleExploded: () => void;
  toggleLabels: () => void;
  toggleSidebar: () => void;
  setMobileDrawerOpen: (open: boolean) => void;
  toggleStepHold: () => void;
  triggerStepAdvance: () => void;
  toggleTheme: () => void;
  setRightTab: (tab: RightPanelTab) => void;
  setLearnSubTab: (sub: LearnSubTab) => void;
  openPricingModal: (tab?: PricingModalTab) => void;
  closePricingModal: () => void;
  setGlossaryOpen: (open: boolean) => void;
  toggleGlossary: () => void;
  openDashLights: (lightId?: string | null) => void;
  closeDashLights: () => void;
  setObdSearchOpen: (open: boolean) => void;
  toggleObdSearch: () => void;
  jumpToFaultPart: (vehicleId: string, moduleId: ModuleId, partId?: string) => void;
  toggleDemoProUnlocked: () => void;
  activateUgandaLicense: (license: UgandaLicense) => void;
  clearUgandaLicense: () => void;
  recordQuizScore: (moduleId: ModuleId, score: number, total: number) => void;
  updateGearboxSim: (patch: Partial<GearboxSimState>) => void;
  resetGearboxSim: () => void;
  updateFielderCvtSim: (patch: Partial<FielderCvtSimState>) => void;
  resetFielderCvtSim: () => void;
  updateSubaruPlugSim: (patch: Partial<SubaruPlugSimState>) => void;
  resetSubaruPlugSim: () => void;
  setActiveServiceStep: (step: number) => void;
  launchServiceGuide: (vehicleId: string, moduleId: ModuleId) => void;
  hydratePersistedState: () => void;
  resetCamera: () => void;
  triggerZoom: (dir: 'in' | 'out') => void;
  triggerQuarterTurn: () => void;
}

export const usePoloStore = create<PoloState>((set) => ({
  activeVehicleId: 'vw-polo-9n3',
  activeModuleId: 'bts-engine',
  visitedModules: ['bts-engine'],
  selectedPartId: null,
  hoveredPartId: null,
  isPlaying: true,
  speed: 1.0,
  cutawayMode: true,
  explodedView: false,
  showLabels: true,
  sidebarOpen: true,
  mobileDrawerOpen: false,
  stepHoldMode: false,
  stepAdvanceTick: 0,
  theme: 'light',
  rightTab: 'overview',
  learnSubTab: 'overview',
  pricingModalOpen: false,
  pricingModalTab: 'learners',
  glossaryOpen: false,
  dashLightsOpen: false,
  activeDashLightId: null,
  obdSearchOpen: false,
  demoProUnlocked: false,
  ugandaLicense: null,
  quizScores: {},
  gearboxSim: DEFAULT_GEARBOX_SIM,
  fielderCvtSim: DEFAULT_FIELDER_CVT_SIM,
  subaruPlugSim: DEFAULT_SUBARU_PLUG_SIM,
  activeServiceStep: 0,
  cameraResetTick: 0,
  cameraZoomTick: 0,
  cameraZoomDir: 'in',
  cameraQuarterTurnTick: 0,
  zoomToPartTick: 0,

  setActiveVehicle: (id) =>
    set((state) => {
      const vehicle = getVehicleById(id);
      const firstModId = vehicle.modules[0]?.id ?? state.activeModuleId;
      return {
        activeVehicleId: vehicle.id,
        activeModuleId: firstModId,
        visitedModules: state.visitedModules.includes(firstModId)
          ? state.visitedModules
          : [...state.visitedModules, firstModId],
        selectedPartId: null,
        hoveredPartId: null,
        rightTab: 'overview',
        cameraResetTick: state.cameraResetTick + 1,
      };
    }),

  setActiveModule: (id) =>
    set((state) => ({
      activeModuleId: id,
      visitedModules: state.visitedModules.includes(id)
        ? state.visitedModules
        : [...state.visitedModules, id],
      selectedPartId: null,
      hoveredPartId: null,
      rightTab: 'overview',
      cameraResetTick: state.cameraResetTick + 1,
    })),

  selectPart: (id) => set({ selectedPartId: id }),

  focusSelectedPart: () =>
    set((state) => ({
      zoomToPartTick: state.zoomToPartTick + 1,
    })),

  setHoveredPart: (id) => set({ hoveredPartId: id }),

  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),

  setSpeed: (speed) =>
    set({ speed: Math.min(2.0, Math.max(0.1, Number(speed.toFixed(1)))) }),

  toggleCutaway: () => set((state) => ({ cutawayMode: !state.cutawayMode })),

  toggleExploded: () => set((state) => ({ explodedView: !state.explodedView })),

  toggleLabels: () => set((state) => ({ showLabels: !state.showLabels })),

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

  setMobileDrawerOpen: (open) => set({ mobileDrawerOpen: open }),

  toggleStepHold: () =>
    set((state) => ({ stepHoldMode: !state.stepHoldMode })),

  triggerStepAdvance: () =>
    set((state) => ({
      isPlaying: true,
      stepAdvanceTick: state.stepAdvanceTick + 1,
    })),

  toggleTheme: () =>
    set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),

  setRightTab: (tab) => set({ rightTab: tab }),

  setLearnSubTab: (sub) => set({ learnSubTab: sub }),

  openPricingModal: (tab = 'learners') =>
    set({ pricingModalOpen: true, pricingModalTab: tab }),

  closePricingModal: () => set({ pricingModalOpen: false }),

  setGlossaryOpen: (open) => set({ glossaryOpen: open }),

  toggleGlossary: () =>
    set((state) => ({ glossaryOpen: !state.glossaryOpen })),

  openDashLights: (lightId = null) =>
    set({ dashLightsOpen: true, activeDashLightId: lightId }),

  closeDashLights: () => set({ dashLightsOpen: false }),

  setObdSearchOpen: (open) => set({ obdSearchOpen: open }),

  toggleObdSearch: () =>
    set((state) => ({ obdSearchOpen: !state.obdSearchOpen })),

  jumpToFaultPart: (vehicleId, moduleId, partId) =>
    set((state) => ({
      dashLightsOpen: false,
      obdSearchOpen: false,
      activeVehicleId: vehicleId,
      activeModuleId: moduleId,
      visitedModules: state.visitedModules.includes(moduleId)
        ? state.visitedModules
        : [...state.visitedModules, moduleId],
      selectedPartId: partId ?? null,
      hoveredPartId: null,
      rightTab: 'diagnostics',
      mobileDrawerOpen: true,
      zoomToPartTick: partId ? state.zoomToPartTick + 1 : state.zoomToPartTick,
      cameraResetTick: partId ? state.cameraResetTick : state.cameraResetTick + 1,
    })),

  toggleDemoProUnlocked: () =>
    set((state) => ({ demoProUnlocked: !state.demoProUnlocked })),

  activateUgandaLicense: (license) =>
    set(() => {
      try {
        window.localStorage.setItem(
          LICENSE_STORAGE_KEY,
          JSON.stringify(license),
        );
      } catch {
        // ignore storage quota errors
      }
      return {
        ugandaLicense: license,
        demoProUnlocked: true,
      };
    }),

  clearUgandaLicense: () =>
    set(() => {
      try {
        window.localStorage.removeItem(LICENSE_STORAGE_KEY);
      } catch {
        // ignore
      }
      return {
        ugandaLicense: null,
        demoProUnlocked: false,
      };
    }),

  recordQuizScore: (moduleId, score, total) =>
    set((state) => {
      const prev = state.quizScores[moduleId];
      const bestScore = prev ? Math.max(prev.score, score) : score;
      const nextScores = {
        ...state.quizScores,
        [moduleId]: { score: bestScore, total },
      };
      try {
        window.localStorage.setItem(
          QUIZ_STORAGE_KEY,
          JSON.stringify(nextScores),
        );
      } catch {
        // ignore
      }
      return { quizScores: nextScores };
    }),

  updateGearboxSim: (patch) =>
    set((state) => ({
      gearboxSim: { ...state.gearboxSim, ...patch },
    })),

  resetGearboxSim: () =>
    set({
      gearboxSim: DEFAULT_GEARBOX_SIM,
      activeServiceStep: 0,
    }),

  updateFielderCvtSim: (patch) =>
    set((state) => ({
      fielderCvtSim: { ...state.fielderCvtSim, ...patch },
    })),

  resetFielderCvtSim: () =>
    set({
      fielderCvtSim: DEFAULT_FIELDER_CVT_SIM,
      activeServiceStep: 0,
    }),

  updateSubaruPlugSim: (patch) =>
    set((state) => ({
      subaruPlugSim: { ...state.subaruPlugSim, ...patch },
    })),

  resetSubaruPlugSim: () =>
    set({
      subaruPlugSim: DEFAULT_SUBARU_PLUG_SIM,
      activeServiceStep: 0,
    }),

  setActiveServiceStep: (step) => set({ activeServiceStep: step }),

  launchServiceGuide: (vehicleId, moduleId) =>
    set((state) => ({
      activeVehicleId: vehicleId,
      activeModuleId: moduleId,
      visitedModules: state.visitedModules.includes(moduleId)
        ? state.visitedModules
        : [...state.visitedModules, moduleId],
      selectedPartId: null,
      hoveredPartId: null,
      rightTab: 'service',
      mobileDrawerOpen: true,
      activeServiceStep: 0,
      cameraResetTick: state.cameraResetTick + 1,
    })),

  hydratePersistedState: () =>
    set(() => {
      try {
        const rawLic = window.localStorage.getItem(LICENSE_STORAGE_KEY);
        const rawQuiz = window.localStorage.getItem(QUIZ_STORAGE_KEY);
        const parsedLic = rawLic ? (JSON.parse(rawLic) as UgandaLicense) : null;
        const parsedQuiz = rawQuiz
          ? (JSON.parse(rawQuiz) as Partial<
              Record<ModuleId, { score: number; total: number }>
            >)
          : {};
        return {
          ugandaLicense: parsedLic,
          demoProUnlocked: Boolean(parsedLic),
          quizScores: parsedQuiz,
        };
      } catch {
        return {};
      }
    }),

  resetCamera: () =>
    set((state) => ({
      selectedPartId: null,
      hoveredPartId: null,
      cameraResetTick: state.cameraResetTick + 1,
    })),

  triggerZoom: (dir) =>
    set((state) => ({
      cameraZoomDir: dir,
      cameraZoomTick: state.cameraZoomTick + 1,
    })),

  triggerQuarterTurn: () =>
    set((state) => ({
      cameraQuarterTurnTick: state.cameraQuarterTurnTick + 1,
    })),
}));
