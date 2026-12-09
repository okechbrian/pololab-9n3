import type { PoloModule } from '@/types/polo';

export const aquaAtkinsonEngineModule: PoloModule = {
  id: 'aqua-1nz-fxe-atkinson',
  title: '1.5L 1NZ-FXE Atkinson-Cycle Hybrid Engine',
  shortTitle: '1NZ-FXE Atkinson',
  subtitle: 'Beltless Front End • Electric Water Pump • Cooled EGR • 25+ km/L',
  phase: 3,
  status: 'ready',
  difficulty: 'Intermediate',
  description:
    'The hybrid cousin of the Fielder’s 1NZ-FE: uses late intake valve closing (Atkinson cycle), an electric water pump, zero accessory drive belts, and cooled Exhaust Gas Recirculation (EGR) to deliver 22–28 km/L in Kampala traffic.',
  specs: [
    { label: 'Cycle', value: 'Atkinson (13.4:1 Exp.)' },
    { label: 'Drive Belts', value: 'Zero (100% Beltless)' },
    { label: 'Engine Oil', value: '0W-20 Synthetic (3.7 L)' },
    { label: 'Key UG Care', value: 'EGR Cleaning + Electric WP' },
  ],
  defaultCameraPos: [5.4, 3.0, 6.1],
  defaultTargetPos: [0, 0.5, 0],
  parts: [
    {
      id: 'fxe-atkinson-core',
      name: '1NZ-FXE High-Expansion Atkinson Block & Pistons',
      shortLabel: 'Atkinson core',
      vwCode: '11401-21060',
      category: 'Hybrid Engine',
      cameraPos: [4.8, 2.0, 5.4],
      targetPos: [0, 0.15, 0],
      pinPos: [0.35, -0.25, 0.85],
      explodedOffset: [0, -0.55, 0],
      summary:
        '13.4:1 geometric compression aluminum engine that keeps intake valves open slightly into the compression stroke, squeezing extra work out of every drop of petrol.',
      howItWorks:
        'Lower effective compression gives weak low-RPM torque—which doesn’t matter because MG2’s electric motor supplies massive instant torque from 0 rpm while the engine stays in its ultra-efficient thermal sweet spot.',
      failureSymptoms: [
        'Violent cold-start misfire rattle if head gasket seeps coolant or EGR ports clog unevenly',
        'Higher fuel consumption if thick 20W-50 oil is poured in instead of thin 0W-20 synthetic',
      ],
      maintenanceNote:
        'Use ONLY 0W-20 (or 5W-30 full synthetic max) because the 1NZ-FXE starts and stops dozens of times per trip in Kampala traffic and needs instant oil flow.',
      obdCodes: ['P0300', 'P0301', 'P0302'],
    },
    {
      id: 'fxe-electric-wp',
      name: 'Beltless Electric Engine Water Pump',
      shortLabel: 'Electric water pump',
      vwCode: '161A0-29015',
      category: 'Beltless Cooling',
      cameraPos: [-3.9, 1.8, 4.4],
      targetPos: [-1.52, 0.05, 0.45],
      pinPos: [-1.62, 0.12, 0.65],
      explodedOffset: [-1.1, 0, 0.6],
      summary:
        'Variable-speed 12V brushless electric water pump replacing the traditional belt-driven pump—eliminating serpentine belts completely.',
      howItWorks:
        'The ECM speeds up or slows down coolant flow independently of engine RPM, continuing to cool the head even after the petrol engine shuts off at traffic lights.',
      failureSymptoms: [
        'Red engine over-temperature icon and P261B code around 140,000–180,000 km when the plastic internal impeller swells and jams',
        'Heater blowing cold air before sudden overheating on highway climbs',
      ],
      maintenanceNote:
        'PREVENTIVE UGANDA RULE: Replace the electric water pump proactively at ~150,000 km (or immediately on P261B) with genuine Aisin/Toyota—a seized pump blows the 1NZ-FXE head gasket quickly.',
      obdCodes: ['P261B', 'P261C', 'P261D'],
      liveReadouts: [
        {
          label: 'Electric WP Speed',
          pid: 'Techstream EWP',
          unit: 'rpm',
          nominal: 2450,
          amplitude: 520,
          speedScale: 900,
          decimals: 0,
          normalRange: '0 – 4,500 rpm',
        },
        {
          label: 'Coolant Temp',
          pid: 'PID 0x05 ECT',
          unit: '°C',
          nominal: 88.0,
          amplitude: 3.0,
          decimals: 1,
          normalRange: '82 – 96 °C',
        },
      ],
    },
    {
      id: 'fxe-cooled-egr',
      name: 'Cooled EGR Valve & Heat Exchanger',
      shortLabel: 'Cooled EGR valve',
      vwCode: '25620-21020',
      category: 'Emissions & Efficiency',
      cameraPos: [3.6, 2.3, 4.6],
      targetPos: [1.35, 1.1, -0.35],
      pinPos: [1.45, 1.28, -0.25],
      explodedOffset: [0.95, 0.65, -0.4],
      summary:
        'Stainless-steel exhaust gas cooler and stepper valve that feeds cooled inert exhaust back into the intake manifold to cut pumping losses and knock.',
      howItWorks:
        'Reduces cylinder combustion temperatures and throttle pumping losses at highway cruise, boosting hybrid fuel economy by 4–6%.',
      failureSymptoms: [
        'Loud knocking/rattling under light acceleration and P0401 ("Insufficient EGR Flow") when carbon soot clogs the fine cooler fins',
        'Uneven cylinder temperatures accelerating head gasket fatigue if left blocked',
      ],
      maintenanceNote:
        'Clean the EGR valve, stainless cooler core, and intake manifold EGR passages every 100,000 km—especially important with Uganda’s local fuel sulfur levels.',
      obdCodes: ['P0401', 'P0402', 'P0403'],
    },
    {
      id: 'fxe-electric-ac',
      name: 'High-Voltage Electric A/C Compressor',
      shortLabel: 'Electric HV A/C',
      vwCode: '88370-52010',
      category: 'Beltless Accessories',
      cameraPos: [-2.8, 0.9, 4.8],
      targetPos: [-1.15, -0.65, 0.72],
      pinPos: [-1.25, -0.58, 0.92],
      explodedOffset: [-0.85, -0.6, 0.85],
      summary:
        '144V electric scroll air-conditioning compressor that keeps the cabin ice-cold in Kampala traffic jams even while the petrol engine is completely OFF.',
      howItWorks:
        'Powered directly from the front inverter via orange HV leads, allowing cold cabin air to also keep the rear-seat HV battery cool in equatorial heat.',
      failureSymptoms: [
        'Warm AC and P0AA6 HV isolation fault if a roadside AC technician injects standard PAG oil instead of non-conductive ND-11 POE compressor oil!',
      ],
      maintenanceNote:
        'CRITICAL HYBRID AC WARNING: NEVER let a mechanic use standard PAG AC oil or universal UV dye in a Toyota Hybrid—it conducts electricity inside the HV windings and instantly bricks the compressor!',
      obdCodes: ['P0AA6', 'B1479'],
    },
  ],
};
