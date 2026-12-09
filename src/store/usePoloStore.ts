'use client';

import { create } from 'zustand';
import { getVehicleById } from '@/data/vehicles';
import type {
  ModuleId,
  PricingModalTab,
  RightPanelTab,
  ThemeMode,
} from '@/types/polo';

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
  theme: ThemeMode;
  rightTab: RightPanelTab;
  pricingModalOpen: boolean;
  pricingModalTab: PricingModalTab;
  demoProUnlocked: boolean;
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
  toggleTheme: () => void;
  setRightTab: (tab: RightPanelTab) => void;
  openPricingModal: (tab?: PricingModalTab) => void;
  closePricingModal: () => void;
  toggleDemoProUnlocked: () => void;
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
  theme: 'light',
  rightTab: 'overview',
  pricingModalOpen: false,
  pricingModalTab: 'learners',
  demoProUnlocked: false,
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

  toggleTheme: () =>
    set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),

  setRightTab: (tab) => set({ rightTab: tab }),

  openPricingModal: (tab = 'learners') =>
    set({ pricingModalOpen: true, pricingModalTab: tab }),

  closePricingModal: () => set({ pricingModalOpen: false }),

  toggleDemoProUnlocked: () =>
    set((state) => ({ demoProUnlocked: !state.demoProUnlocked })),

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
