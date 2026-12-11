import type { ModuleId, PoloModule, PoloPart } from '@/types/polo';
import { btsEngineModule } from './btsEngine';
import { gearbox09gModule } from './gearbox09g';
import { sensorMapModule } from './sensorMap';
import { steeringSuspensionModule } from './steeringSuspension';
import { coolingChargingModule } from './coolingCharging';
import { fielder1nzEngineModule } from './fielder1nzEngine';
import { fielderSuperCvtiModule } from './fielderSuperCvti';
import { fielderRhdEpsModule } from './fielderRhdEps';
import { aquaEcvtPowerSplitModule } from './aquaEcvtPowerSplit';
import { aquaHvBatteryInverterModule } from './aquaHvBatteryInverter';
import { aquaAtkinsonEngineModule } from './aquaAtkinsonEngine';
import { prado1kdDieselModule } from './prado1kdDiesel';
import { prado4wdTransferModule } from './prado4wdTransfer';
import { pradoDoubleWishboneModule } from './pradoDoubleWishbone';
import { subaruBoxerEngineModule } from './subaruBoxerEngine';
import { subaruSymmetricalAwdModule } from './subaruSymmetricalAwd';
import { subaruRhdChassisModule } from './subaruRhdChassis';
import { mazdaSkyactivEngineModule } from './mazdaSkyactivEngine';
import { mazdaSkyactivDriveModule } from './mazdaSkyactivDrive';
import { mazdaRhdChassisModule } from './mazdaRhdChassis';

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

export const AQUA_MODULES: PoloModule[] = [
  aquaEcvtPowerSplitModule,
  aquaHvBatteryInverterModule,
  aquaAtkinsonEngineModule,
];

export const PRADO_MODULES: PoloModule[] = [
  prado1kdDieselModule,
  prado4wdTransferModule,
  pradoDoubleWishboneModule,
];

export const SUBARU_MODULES: PoloModule[] = [
  subaruBoxerEngineModule,
  subaruSymmetricalAwdModule,
  subaruRhdChassisModule,
];

export const MAZDA_MODULES: PoloModule[] = [
  mazdaSkyactivEngineModule,
  mazdaSkyactivDriveModule,
  mazdaRhdChassisModule,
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
  'aqua-ecvt-powersplit': aquaEcvtPowerSplitModule,
  'aqua-hv-battery-inverter': aquaHvBatteryInverterModule,
  'aqua-1nz-fxe-atkinson': aquaAtkinsonEngineModule,
  'prado-1kd-diesel': prado1kdDieselModule,
  'prado-4wd-transfer': prado4wdTransferModule,
  'prado-double-wishbone': pradoDoubleWishboneModule,
  'subaru-boxer-engine': subaruBoxerEngineModule,
  'subaru-symmetrical-awd': subaruSymmetricalAwdModule,
  'subaru-rhd-chassis': subaruRhdChassisModule,
  'mazda-skyactiv-engine': mazdaSkyactivEngineModule,
  'mazda-skyactiv-drive': mazdaSkyactivDriveModule,
  'mazda-rhd-chassis': mazdaRhdChassisModule,
};

export function getPartById(
  moduleId: ModuleId,
  partId: string | null
): PoloPart | null {
  if (!partId) return null;
  const mod = MODULES_BY_ID[moduleId];
  return mod.parts.find((p) => p.id === partId) ?? null;
}
