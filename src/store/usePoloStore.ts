'use client';

import { create } from 'zustand';
import type { ModuleId } from '@/types/polo';

interface PoloState {
  activeModuleId: ModuleId;
  selectedPartId: string | null;
  hoveredPartId: string | null;
  isPlaying: boolean;
  speed: number;
  cutawayMode: boolean;
  explodedView: boolean;
  showLabels: boolean;
  sidebarOpen: boolean;
  cameraResetTick: number;

  setActiveModule: (id: ModuleId) => void;
  selectPart: (id: string | null) => void;
  setHoveredPart: (id: string | null) => void;
  togglePlay: () => void;
  setSpeed: (speed: number) => void;
  toggleCutaway: () => void;
  toggleExploded: () => void;
  toggleLabels: () => void;
  toggleSidebar: () => void;
  resetCamera: () => void;
}

export const usePoloStore = create<PoloState>((set) => ({
  activeModuleId: 'bts-engine',
  selectedPartId: null,
  hoveredPartId: null,
  isPlaying: true,
  speed: 1.0,
  cutawayMode: true,
  explodedView: false,
  showLabels: true,
  sidebarOpen: true,
  cameraResetTick: 0,

  setActiveModule: (id) =>
    set((state) => ({
      activeModuleId: id,
      selectedPartId: null,
      hoveredPartId: null,
      cameraResetTick: state.cameraResetTick + 1,
    })),

  selectPart: (id) => set({ selectedPartId: id }),

  setHoveredPart: (id) => set({ hoveredPartId: id }),

  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),

  setSpeed: (speed) =>
    set({ speed: Math.min(2.0, Math.max(0.1, Number(speed.toFixed(1)))) }),

  toggleCutaway: () => set((state) => ({ cutawayMode: !state.cutawayMode })),

  toggleExploded: () => set((state) => ({ explodedView: !state.explodedView })),

  toggleLabels: () => set((state) => ({ showLabels: !state.showLabels })),

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

  resetCamera: () =>
    set((state) => ({
      selectedPartId: null,
      hoveredPartId: null,
      cameraResetTick: state.cameraResetTick + 1,
    })),
}));
