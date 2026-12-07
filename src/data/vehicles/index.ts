import type { VehicleProfile } from '@/types/polo';
import { POLO_MODULES } from '@/data/modules';

export const VEHICLES: VehicleProfile[] = [
  {
    id: 'vw-polo-9n3',
    make: 'Volkswagen',
    model: 'Polo 9N3',
    year: '2006',
    code: '1.6L BTS / 09G',
    drivetrain: 'FWD • 6-Speed Auto',
    orientation: 'RHD',
    modules: POLO_MODULES,
  },
];

export function getVehicleById(id: string): VehicleProfile {
  return VEHICLES.find((v) => v.id === id) ?? VEHICLES[0];
}
