'use client';

import type { MutableRefObject } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { usePoloStore } from '@/store/usePoloStore';
import StudioLighting from './StudioLighting';
import CameraRig from './CameraRig';
import PinProjector from './PinProjector';
import BtsEngineAssembly from './modules/BtsEngineAssembly';
import Gearbox09gAssembly from './modules/Gearbox09gAssembly';
import SensorMapAssembly from './modules/SensorMapAssembly';
import SteeringSuspensionAssembly from './modules/SteeringSuspensionAssembly';
import CoolingChargingAssembly from './modules/CoolingChargingAssembly';
import Fielder1nzEngineAssembly from './modules/Fielder1nzEngineAssembly';
import FielderCvtAssembly from './modules/FielderCvtAssembly';
import FielderEpsSuspensionAssembly from './modules/FielderEpsSuspensionAssembly';
import AquaEcvtAssembly from './modules/AquaEcvtAssembly';
import AquaHvBatteryAssembly from './modules/AquaHvBatteryAssembly';
import AquaAtkinsonEngineAssembly from './modules/AquaAtkinsonEngineAssembly';
import Prado1kdDieselAssembly from './modules/Prado1kdDieselAssembly';
import PradoTransferCaseAssembly from './modules/PradoTransferCaseAssembly';
import PradoDoubleWishboneAssembly from './modules/PradoDoubleWishboneAssembly';
import SubaruBoxerAssembly from './modules/SubaruBoxerAssembly';
import SubaruAwdAssembly from './modules/SubaruAwdAssembly';
import SubaruChassisAssembly from './modules/SubaruChassisAssembly';
import MazdaSkyactivAssembly from './modules/MazdaSkyactivAssembly';
import MazdaDriveAssembly from './modules/MazdaDriveAssembly';
import MazdaChassisAssembly from './modules/MazdaChassisAssembly';

interface SceneCanvasProps {
  pinElsRef: MutableRefObject<Record<string, HTMLButtonElement | null>>;
  leaderLineRef: MutableRefObject<SVGLineElement | null>;
}

export default function SceneCanvas({
  pinElsRef,
  leaderLineRef,
}: SceneCanvasProps) {
  const activeModuleId = usePoloStore((s) => s.activeModuleId);
  const theme = usePoloStore((s) => s.theme);
  const selectPart = usePoloStore((s) => s.selectPart);

  const bgColor = theme === 'light' ? '#F9FBFD' : '#080C14';

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [5.4, 3.1, 6.2], fov: 40, near: 0.1, far: 100 }}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: theme === 'light' ? 1.05 : 1.15,
      }}
      onPointerMissed={() => selectPart(null)}
    >
      <color attach="background" args={[bgColor]} />
      <fog attach="fog" args={[bgColor, 18, 40]} />

      <StudioLighting />
      <CameraRig />

      {activeModuleId === 'bts-engine' && <BtsEngineAssembly />}
      {activeModuleId === 'gearbox-09g' && <Gearbox09gAssembly />}
      {activeModuleId === 'sensor-map' && <SensorMapAssembly />}
      {activeModuleId === 'steering-suspension' && <SteeringSuspensionAssembly />}
      {activeModuleId === 'cooling-charging' && <CoolingChargingAssembly />}
      {activeModuleId === 'fielder-1nz-engine' && <Fielder1nzEngineAssembly />}
      {activeModuleId === 'fielder-super-cvti' && <FielderCvtAssembly />}
      {activeModuleId === 'fielder-rhd-eps' && <FielderEpsSuspensionAssembly />}
      {activeModuleId === 'aqua-ecvt-powersplit' && <AquaEcvtAssembly />}
      {activeModuleId === 'aqua-hv-battery-inverter' && <AquaHvBatteryAssembly />}
      {activeModuleId === 'aqua-1nz-fxe-atkinson' && <AquaAtkinsonEngineAssembly />}
      {activeModuleId === 'prado-1kd-diesel' && <Prado1kdDieselAssembly />}
      {activeModuleId === 'prado-4wd-transfer' && <PradoTransferCaseAssembly />}
      {activeModuleId === 'prado-double-wishbone' && <PradoDoubleWishboneAssembly />}
      {activeModuleId === 'subaru-boxer-engine' && <SubaruBoxerAssembly />}
      {activeModuleId === 'subaru-symmetrical-awd' && <SubaruAwdAssembly />}
      {activeModuleId === 'subaru-rhd-chassis' && <SubaruChassisAssembly />}
      {activeModuleId === 'mazda-skyactiv-engine' && <MazdaSkyactivAssembly />}
      {activeModuleId === 'mazda-skyactiv-drive' && <MazdaDriveAssembly />}
      {activeModuleId === 'mazda-rhd-chassis' && <MazdaChassisAssembly />}

      <PinProjector pinElsRef={pinElsRef} leaderLineRef={leaderLineRef} />
    </Canvas>
  );
}
