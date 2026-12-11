import type { VehicleProfile } from '@/types/polo';
import {
  AQUA_MODULES,
  FIELDER_MODULES,
  MAZDA_MODULES,
  POLO_MODULES,
  PRADO_MODULES,
  SUBARU_MODULES,
} from '@/data/modules';

export const VEHICLES: VehicleProfile[] = [
  {
    id: 'vw-polo-9n3',
    make: 'Volkswagen',
    model: 'Polo 9N3',
    year: '2006',
    code: '1.6L BTS / 09G',
    drivetrain: 'FWD • 6-Speed Auto',
    orientation: 'RHD',
    status: 'live',
    tier: 'Live Flagship',
    ugandaNotes:
      'Complete 5-system RHD interactive cutaway built for Uganda’s European compact community and diagnostic technicians.',
    keyFailures: [
      'Rear console bushes tearing on Kampala potholes (upgrade 6Q0 -> 6LL Cupra)',
      '09G valve-body flare when JWS 3309 ATF is neglected in traffic',
      'EHPS steering pump voltage drop & wrong red ATF swelling rack seals',
    ],
    singlePassUgx: 20000,
    modules: POLO_MODULES,
  },
  {
    id: 'toyota-fielder-1nz',
    make: 'Toyota',
    model: 'Corolla Fielder / Vitz / Probox',
    year: '2012–2020',
    code: '1.5L 1NZ-FE / Super CVT-i',
    drivetrain: 'FWD • VVT-i • CVT / Auto',
    orientation: 'RHD',
    status: 'live',
    tier: 'Tier 1 • Uganda Mass Market',
    ugandaNotes:
      'Uganda’s #1 everyday workhorse across Kampala commuters, families, and upcountry cargo. Live 3D 1NZ-FE VVT-i engine, Super CVT-i variator pulleys, and RHD dry EPS.',
    keyFailures: [
      'Super CVT-i shudder & belt slip from wrong fluid or skipped 40,000 km changes',
      'Fuel injector & filter clogging from contaminated petrol',
      'Front strut mounts, lower arm bushes & stabilizer links on murram roads',
    ],
    singlePassUgx: 20000,
    modules: FIELDER_MODULES,
  },
  {
    id: 'toyota-aqua-hybrid',
    make: 'Toyota',
    model: 'Aqua / Fielder Hybrid',
    year: '2014–2022',
    code: '1.5L 1NZ-FXE / e-CVT',
    drivetrain: 'FWD • Planetary Power-Split Hybrid',
    orientation: 'RHD',
    status: 'live',
    tier: 'Tier 2 • Hybrid Boom (<8 yr URA)',
    ugandaNotes:
      'Fastest-growing Kampala rideshare & commuter car driven by fuel prices and Uganda’s 0% environmental levy under 8 years. Live 3D e-CVT Power-Split, 144V HV pack & dust blower, and beltless 1NZ-FXE.',
    keyFailures: [
      'HV battery overheating & P0A80 from red dust clogging rear-seat cooling fan filter',
      'Inverter coolant pump failure in stop-start equatorial traffic',
      'ABS brake actuator / accumulator buzz and warning lights',
    ],
    singlePassUgx: 20000,
    modules: AQUA_MODULES,
  },
  {
    id: 'toyota-prado-1kd',
    make: 'Toyota',
    model: 'Land Cruiser Prado / Hilux',
    year: '2010–2020',
    code: '3.0L 1KD-FTV / 1GD-FTV',
    drivetrain: '4WD • Common-Rail Turbo Diesel',
    orientation: 'RHD',
    status: 'live',
    tier: 'Tier 3 • Upcountry 4×4',
    ugandaNotes:
      'Backbone of NGO, corporate, and upcountry transport across Uganda. Live 3D 1KD-FTV common-rail diesel & VNT turbo, H4/L4 4WD transfer case, and double-wishbone suspension.',
    keyFailures: [
      'Common-rail injector knock & black smoke from high-sulfur or water-contaminated diesel',
      'EGR carbon buildup & variable-nozzle turbo (VNT) sticking',
      'Double-wishbone upper/lower ball joints & steering rack wear off-road',
    ],
    singlePassUgx: 20000,
    modules: PRADO_MODULES,
  },
  {
    id: 'subaru-forester-fb20',
    make: 'Subaru',
    model: 'Forester / Impreza',
    year: '2012–2020',
    code: '2.0L EJ20 / FB20 Boxer',
    drivetrain: 'Symmetrical AWD • Lineartronic CVT',
    orientation: 'RHD',
    status: 'live',
    tier: 'Tier 3 • Enthusiast AWD',
    ugandaNotes:
      'Uganda’s passionate "Subaru Nation" upcountry favorite—live 3D Flat-Four Boxer engine, Symmetrical AWD + Lineartronic CVT, and RHD compliance bush chassis.',
    keyFailures: [
      'Cooling neglect & dust-clogged radiators stressing EJ20 head gaskets',
      'Lineartronic CVT solenoid & fluid heat degradation',
      'Front control arm rear bushings & AWD wheel bearing wear',
    ],
    singlePassUgx: 20000,
    modules: SUBARU_MODULES,
  },
  {
    id: 'mazda-cx5-skyactiv',
    make: 'Mazda',
    model: 'CX-5 / Demio',
    year: '2013–2021',
    code: 'SKYACTIV-G / SKYACTIV-D',
    drivetrain: 'FWD / AWD • 6-Speed SkyActiv-Drive',
    orientation: 'RHD',
    status: 'live',
    tier: 'Tier 4 • Modern Crossovers',
    ugandaNotes:
      'Rapidly growing urban crossover in Kampala—live 3D SKYACTIV-G 14:1 vs SKYACTIV-D diesel sulfur guide, 6-speed lock-up auto, and Q-85 i-ELOOP chassis.',
    keyFailures: [
      'SKYACTIV-D intake carbon & DPF regeneration warnings in short city trips',
      'High-compression SKYACTIV-G knock sensitivity to low-octane fuel',
      'i-ELOOP / start-stop battery voltage faults',
    ],
    singlePassUgx: 20000,
    modules: MAZDA_MODULES,
  },
];

export function getVehicleById(id: string): VehicleProfile {
  return VEHICLES.find((v) => v.id === id) ?? VEHICLES[0];
}
