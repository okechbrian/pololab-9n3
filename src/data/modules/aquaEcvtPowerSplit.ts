import type { PoloModule } from '@/types/polo';

export const aquaEcvtPowerSplitModule: PoloModule = {
  id: 'aqua-ecvt-powersplit',
  title: 'Hybrid Synergy Drive — e-CVT Planetary Power-Split',
  shortTitle: 'e-CVT Power-Split',
  subtitle: 'P510 Transaxle • MG1 Generator • MG2 Traction • Zero Belts or Clutches',
  phase: 1,
  status: 'ready',
  difficulty: 'Intermediate',
  description:
    'Unlike a belt-driven Super CVT-i, the Toyota Aqua & Fielder Hybrid e-CVT has NO steel belt, NO torque converter, and NO clutch packs. A single bulletproof planetary gearset blends the 1NZ-FXE petrol engine with two electric motors (MG1 & MG2).',
  specs: [
    { label: 'Transaxle', value: 'Toyota P510 e-CVT' },
    { label: 'Electric Motors', value: 'MG1 (Gen) + MG2 (45 kW)' },
    { label: 'Required Fluid', value: 'Toyota ATF WS (3.4 L)' },
    { label: 'Clutch / Belt', value: 'None — Pure Planetary' },
  ],
  defaultCameraPos: [5.4, 2.7, 5.9],
  defaultTargetPos: [0, 0.2, 0],
  parts: [
    {
      id: 'ecvt-planetary-psd',
      name: 'Planetary Power-Split Device (PSD)',
      shortLabel: 'Power-split gears',
      vwCode: '30900-52010',
      category: 'Hybrid Core',
      cameraPos: [1.6, 2.2, 4.7],
      targetPos: [0, 0.25, 0],
      pinPos: [0.05, 1.15, 0.45],
      explodedOffset: [0, 0.9, 0.4],
      summary:
        'Single planetary gearset linking the Sun gear (MG1), Planet Carrier (1NZ-FXE petrol engine), and Outer Ring gear (MG2 & front wheels).',
      howItWorks:
        'By varying MG1’s speed and electrical resistance, the Power-Split Device continuously alters the effective gear ratio between the petrol engine and wheels without a single shifting clutch.',
      failureSymptoms: [
        'Extremely reliable mechanically—failures are almost always caused by running dry or using wrong conductive fluid instead of Toyota ATF WS',
        'Rattling at idle on high-mileage cars from a worn engine-to-transaxle input damper spring',
      ],
      maintenanceNote:
        'UGANDA TIP: Many Kampala drivers fear "hybrid CVT failure", but Toyota’s planetary e-CVT is far more durable than a belt CVT. Simply drain & fill 3.4 L of genuine Toyota ATF WS every 60,000 km.',
      obdCodes: ['P0A94', 'P0A7A'],
      liveReadouts: [
        {
          label: 'MG1 Gen Speed',
          pid: 'Techstream MG1',
          unit: 'rpm',
          nominal: 2150,
          amplitude: 680,
          speedScale: 900,
          decimals: 0,
          normalRange: '-10,000 to +10,000',
        },
        {
          label: 'MG2 Wheel Motor',
          pid: 'Techstream MG2',
          unit: 'rpm',
          nominal: 1420,
          amplitude: 340,
          speedScale: 850,
          decimals: 0,
          normalRange: '0 – 13,500 rpm',
        },
      ],
    },
    {
      id: 'ecvt-mg1-generator',
      name: 'MG1 Starter / Generator Motor (Sun Gear)',
      shortLabel: 'MG1 generator',
      vwCode: 'G92A0-52010',
      category: 'High-Voltage Motor',
      cameraPos: [-3.8, 2.0, 4.4],
      targetPos: [-1.45, 0.25, 0],
      pinPos: [-1.52, 0.95, 0.45],
      explodedOffset: [-1.05, 0.45, 0],
      summary:
        'Permanent-magnet AC motor attached to the central Sun gear—starts the 1NZ-FXE petrol engine silently and generates high-voltage power for MG2 and the HV battery.',
      howItWorks:
        'Eliminates both the traditional 12V starter motor and the 12V belt alternator. Spins the petrol engine up to ~1,000 rpm instantaneously before injecting fuel.',
      failureSymptoms: [
        'High-voltage insulation leak code (P0AA6) if transaxle fluid is contaminated with conductive generic ATF',
        'Inverter overheating or MG1 resolver fault preventing engine start',
      ],
      maintenanceNote:
        'NEVER use non-WS transmission oil in a Toyota hybrid transaxle—MG1 and MG2 copper stator windings are bathed directly in the ATF WS fluid.',
      obdCodes: ['P0AA6', 'P0A1A', 'P0A2B'],
    },
    {
      id: 'ecvt-mg2-traction',
      name: 'MG2 High-Torque Traction Motor (Ring Gear)',
      shortLabel: 'MG2 traction motor',
      vwCode: 'G92B0-52010',
      category: 'High-Voltage Motor',
      cameraPos: [3.9, 2.0, 4.4],
      targetPos: [1.45, 0.25, 0],
      pinPos: [1.52, 0.95, 0.45],
      explodedOffset: [1.05, 0.45, 0],
      summary:
        '45 kW (60 hp) / 169 Nm electric drive motor permanently geared to the front wheels—powers silent EV crawling in Kampala traffic and regenerative braking.',
      howItWorks:
        'Drives the car electrically from 0–40 km/h and reverses the car exclusively on electricity (there is no mechanical reverse gear!). During braking, MG2 becomes a generator to recharge the HV pack.',
      failureSymptoms: [
        'Weak regenerative braking or sudden switch to friction brakes when ABS accumulator or MG2 inverter faults occur',
        'MG2 over-temperature warning during steep upcountry climbs with a failing inverter coolant pump',
      ],
      maintenanceNote:
        'Because MG2 handles most light deceleration via regeneration, Aqua front brake pads routinely last 80,000–120,000 km in Kampala.',
      obdCodes: ['P0A78', 'P0A2F', 'P0A3F'],
    },
    {
      id: 'ecvt-hv-cables',
      name: 'Shielded Orange 3-Phase HV Power Cables',
      shortLabel: '3-phase HV cables',
      vwCode: 'G9208-52010',
      category: 'High-Voltage Safety',
      cameraPos: [0.2, 3.1, 4.2],
      targetPos: [0, 1.35, 0],
      pinPos: [0, 1.52, 0.25],
      explodedOffset: [0, 1.15, 0],
      summary:
        'Bright safety-orange braided high-voltage cables carrying boosted 500V AC 3-phase power between the inverter and MG1/MG2.',
      howItWorks:
        'Each cable carries a grounded metallic shield to prevent EMI interference with radio/ECU lines and triggers immediate HV shutdown if damaged or unplugged.',
      failureSymptoms: [
        'Check Hybrid System warning and P0AA6 isolation fault if rodents chew orange insulation or splash shields are missing on rough murram roads',
        'Interlock open code (P0A0D) if connector latches are not fully seated after servicing',
      ],
      maintenanceNote:
        'HIGH-VOLTAGE SAFETY: Always treat bright orange cables as lethal (up to 500V AC). Remove the rear-seat orange HV Service Plug and wait 10 minutes wearing Class 0 insulated gloves before servicing.',
      obdCodes: ['P0AA6', 'P0A0D'],
    },
  ],
};
