import type { ModuleId, PoloModule, PoloPart } from '@/types/polo';
import { btsEngineModule } from './btsEngine';
import { gearbox09gModule } from './gearbox09g';
import { sensorMapModule } from './sensorMap';
import { steeringSuspensionModule } from './steeringSuspension';
import { coolingChargingModule } from './coolingCharging';

export const POLO_MODULES: PoloModule[] = [
  btsEngineModule,
  gearbox09gModule,
  sensorMapModule,
  steeringSuspensionModule,
  coolingChargingModule,
];

export const MODULES_BY_ID: Record<ModuleId, PoloModule> = {
  'bts-engine': btsEngineModule,
  'gearbox-09g': gearbox09gModule,
  'sensor-map': sensorMapModule,
  'steering-suspension': steeringSuspensionModule,
  'cooling-charging': coolingChargingModule,
};

export function getPartById(
  moduleId: ModuleId,
  partId: string | null
): PoloPart | null {
  if (!partId) return null;
  const mod = MODULES_BY_ID[moduleId];
  return mod.parts.find((p) => p.id === partId) ?? null;
}
