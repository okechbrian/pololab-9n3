import type { PoloModule } from '@/types/polo';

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
