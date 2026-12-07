'use client';

import type { MutableRefObject } from 'react';
import { Canvas } from '@react-three/fiber';
import { usePoloStore } from '@/store/usePoloStore';
import StudioLighting from './StudioLighting';
import CameraRig from './CameraRig';
import PinProjector from './PinProjector';
import BtsEngineAssembly from './modules/BtsEngineAssembly';
import Gearbox09gAssembly from './modules/Gearbox09gAssembly';
import SensorMapAssembly from './modules/SensorMapAssembly';
import SteeringSuspensionAssembly from './modules/SteeringSuspensionAssembly';
import CoolingChargingAssembly from './modules/CoolingChargingAssembly';

interface SceneCanvasProps {
  pinElsRef: MutableRefObject<Record<string, HTMLButtonElement | null>>;
}

export default function SceneCanvas({ pinElsRef }: SceneCanvasProps) {
  const activeModuleId = usePoloStore((s) => s.activeModuleId);
  const selectPart = usePoloStore((s) => s.selectPart);

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [5.4, 3.1, 6.2], fov: 40, near: 0.1, far: 100 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      onPointerMissed={() => selectPart(null)}
    >
      <color attach="background" args={['#0B0F17']} />
      <fog attach="fog" args={['#0B0F17', 16, 34]} />

      <StudioLighting />
      <CameraRig />

      {activeModuleId === 'bts-engine' && <BtsEngineAssembly />}
      {activeModuleId === 'gearbox-09g' && <Gearbox09gAssembly />}
      {activeModuleId === 'sensor-map' && <SensorMapAssembly />}
      {activeModuleId === 'steering-suspension' && <SteeringSuspensionAssembly />}
      {activeModuleId === 'cooling-charging' && <CoolingChargingAssembly />}

      <PinProjector pinElsRef={pinElsRef} />
    </Canvas>
  );
}
