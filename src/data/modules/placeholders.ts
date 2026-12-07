import type { PoloModule } from '@/types/polo';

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
