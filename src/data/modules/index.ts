import type { ModuleId, PoloModule, PoloPart } from '@/types/polo';
import { btsEngineModule } from './btsEngine';
import { gearbox09gModule } from './gearbox09g';
import { sensorMapModule } from './sensorMap';
import { steeringSuspensionModule } from './steeringSuspension';
import { coolingChargingModule } from './coolingCharging';
import { fielder1nzEngineModule } from './fielder1nzEngine';
import { fielderSuperCvtiModule } from './fielderSuperCvti';
import { fielderRhdEpsModule } from './fielderRhdEps';

export const POLO_MODULES: PoloModule[] = [
  btsEngineModule,
  gearbox09gModule,
  sensorMapModule,
  steeringSuspensionModule,
  coolingChargingModule,
];

export const FIELDER_MODULES: PoloModule[] = [
  fielder1nzEngineModule,
  fielderSuperCvtiModule,
  fielderRhdEpsModule,
];

export const MODULES_BY_ID: Record<ModuleId, PoloModule> = {
  'bts-engine': btsEngineModule,
  'gearbox-09g': gearbox09gModule,
  'sensor-map': sensorMapModule,
  'steering-suspension': steeringSuspensionModule,
  'cooling-charging': coolingChargingModule,
  'fielder-1nz-engine': fielder1nzEngineModule,
  'fielder-super-cvti': fielderSuperCvtiModule,
  'fielder-rhd-eps': fielderRhdEpsModule,
};

export function getPartById(
  moduleId: ModuleId,
  partId: string | null
): PoloPart | null {
  if (!partId) return null;
  const mod = MODULES_BY_ID[moduleId];
  return mod.parts.find((p) => p.id === partId) ?? null;
}
