import type { PoloModule } from '@/types/polo';

export const gearbox09gModule: PoloModule = {
  id: 'gearbox-09g',
  title: '09G 6-Speed Automatic Transmission',
  shortTitle: '09G Gearbox',
  subtitle: 'Aisin TF-60SN • Torque Converter • ATF Loop',
  phase: 2,
  status: 'coming-soon',
  difficulty: 'Advanced',
  description:
    'Interactive cutaway of the Aisin-sourced 09G 6-speed planetary automatic fitted to the 1.6L BTS Polo 9N3, including torque converter lockup, Lepelletier planetary gearset, valve body solenoids, and JWS 3309 ATF cooling loop.',
  specs: [
    { label: 'Transmission', value: 'VW 09G (Aisin TF-60SN)' },
    { label: 'Gear Ratios', value: '6 Forward + Reverse' },
    { label: 'ATF Spec', value: 'VW G 055 025 / JWS 3309' },
    { label: 'Service Interval', value: 'Every 60,000 km (drain & fill)' },
  ],
  defaultCameraPos: [5.5, 3.0, 5.5],
  defaultTargetPos: [0, 0, 0],
  parts: [],
  plannedHighlights: [
    'Torque converter cutaway (impeller, turbine, stator & lock-up clutch)',
    'Animated 6-speed planetary gearset power flow',
    'Electro-hydraulic valve body & N91–N93 pressure control solenoids',
    'Animated JWS 3309 ATF fluid circulation through the heat exchanger',
  ],
};

export const sensorMapModule: PoloModule = {
  id: 'sensor-map',
  title: 'Engine Bay Sensor & OBD-II Diagnostic Map',
  shortTitle: 'Sensor & OBD Map',
  subtitle: 'G28 • G40 • G62 • G71/G42 • G39 • J338',
  phase: 3,
  status: 'coming-soon',
  difficulty: 'Intermediate',
  description:
    'Spatial engine-bay diagnostic map showing where each critical 1.6L BTS sensor lives, how signals feed the ECU, and live simulated OBD-II / VCDS measuring block values.',
  specs: [
    { label: 'Diagnostic Bus', value: 'K-Line / CAN OBD-II (VCDS)' },
    { label: 'Primary Timing', value: 'G28 Crank + G40 Cam' },
    { label: 'Load & Fueling', value: 'G71/G42 MAP/IAT + G39 O2' },
    { label: 'Thermal Input', value: 'G62 Coolant Temp Sensor' },
  ],
  defaultCameraPos: [5.5, 3.0, 5.5],
  defaultTargetPos: [0, 0, 0],
  parts: [],
  plannedHighlights: [
    'G28 Crankshaft Speed & G40 Camshaft Hall Sensor spatial locations',
    'G62 Dual Coolant Temp Sensor & G71/G42 MAP/IAT manifold probes',
    'G39 Upstream Lambda & J338 Electronic Throttle Body actuator',
    'Simulated live OBD-II PID / VCDS readout cards in the inspector',
  ],
};

export const steeringSuspensionModule: PoloModule = {
  id: 'steering-suspension',
  title: 'Electro-Hydraulic Steering & Front Suspension',
  shortTitle: 'Steering & Susp.',
  subtitle: 'MacPherson Strut • TRW/Koyo EHPS • Console Bush',
  phase: 4,
  status: 'coming-soon',
  difficulty: 'Beginner',
  description:
    'Front subframe geometry of the Polo 9N3 covering the MacPherson strut assembly, steering rack, TRW/Koyo electro-hydraulic power steering pump, and the famous rear lower-arm console bush wear point.',
  specs: [
    { label: 'Front Layout', value: 'MacPherson Strut + Subframe' },
    { label: 'Steering Assist', value: 'TRW / Koyo Electro-Hydraulic' },
    { label: 'PS Fluid', value: 'VW G 004 000 M2 (Green)' },
    { label: 'Known Wear Item', value: 'Rear Control Arm Console Bush' },
  ],
  defaultCameraPos: [5.5, 3.0, 5.5],
  defaultTargetPos: [0, 0, 0],
  parts: [],
  plannedHighlights: [
    'Interactive MacPherson strut compression & steering knuckle pivot',
    'TRW/Koyo EHPS pump + G250 steering angle sensor warning behavior',
    'Lower wishbone control arm & 9N3 solid-rubber console bush upgrade',
    'Drop link & anti-roll bar clunk diagnostic checkpoints',
  ],
};

export const coolingChargingModule: PoloModule = {
  id: 'cooling-charging',
  title: 'Cooling & Charging Circuit',
  shortTitle: 'Cooling & Charging',
  subtitle: 'Water Pump • Thermostat • Radiator • Alternator',
  phase: 5,
  status: 'coming-soon',
  difficulty: 'Beginner',
  description:
    'Complete thermal and 12V charging loop for the 1.6L BTS: water pump, thermostat housing, radiator & dual-speed fan switch, pressurized expansion tank, and serpentine-driven alternator.',
  specs: [
    { label: 'Coolant Spec', value: 'G12++ / G13 (50/50 Mix)' },
    { label: 'Thermostat Open', value: '87 °C Main / 102 °C Fan' },
    { label: 'Charging Target', value: '13.8 – 14.4 V DC' },
    { label: 'Drive Belt', value: '6PK Multi-Rib Serpentine' },
  ],
  defaultCameraPos: [5.5, 3.0, 5.5],
  defaultTargetPos: [0, 0, 0],
  parts: [],
  plannedHighlights: [
    'Animated blue-to-red coolant temperature gradient across thermostat opening',
    'Expansion tank pressure cap & G32 coolant level probe',
    'Alternator clutch pulley, voltage regulator & serpentine belt routing',
    'Radiator fan stage 1/2 thermal switch & fuse-strip diagnostics',
  ],
};
