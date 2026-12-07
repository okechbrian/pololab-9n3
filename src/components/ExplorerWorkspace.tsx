'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { MODULES_BY_ID } from '@/data/modules';
import { usePoloStore } from '@/store/usePoloStore';
import TopBar from '@/components/ui/TopBar';
import LeftSidebar from '@/components/ui/LeftSidebar';
import BottomControlDock from '@/components/ui/BottomControlDock';
import InspectorDrawer from '@/components/ui/InspectorDrawer';
import ComingSoonView from '@/components/ui/ComingSoonView';
import PinOverlay from '@/components/ui/PinOverlay';

const SceneCanvas = dynamic(() => import('@/components/scene/SceneCanvas'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#0B0F17] text-slate-300">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-slate-700 border-t-sky-400" />
      <p className="mt-3 font-display text-sm tracking-wide text-slate-400">
        Initializing 3D Engineering Studio...
      </p>
    </div>
  ),
});

export default function ExplorerWorkspace() {
  const activeModuleId = usePoloStore((s) => s.activeModuleId);
  const activeModule = MODULES_BY_ID[activeModuleId];
  const isReady = activeModule.status === 'ready';
  const pinElsRef = useRef<Record<string, HTMLButtonElement | null>>({});

  return (
    <div className="relative flex h-screen w-screen flex-col overflow-hidden bg-[#0B0F17] text-slate-100">
      <TopBar />

      <div className="relative flex-1 overflow-hidden">
        {isReady ? (
          <>
            <div className="absolute inset-0">
              <SceneCanvas pinElsRef={pinElsRef} />
            </div>

            <PinOverlay pinElsRef={pinElsRef} />
            <LeftSidebar />
            <BottomControlDock />
            <InspectorDrawer />
          </>
        ) : (
          <ComingSoonView module={activeModule} />
        )}
      </div>
    </div>
  );
}
