import type { PoloModule } from '@/types/polo';

export const subaruBoxerEngineModule: PoloModule = {
  id: 'subaru-boxer-engine',
  title: '2.0L EJ20 / FB20 Horizontally Opposed Boxer Engine',
  shortTitle: 'Boxer Engine',
  subtitle: '1,995 cc • Flat-Four 180° • 1-3-2-4 Firing • Subaru Forester/Impreza',
  phase: 1,
  status: 'ready',
  difficulty: 'Intermediate',
  description:
    'The icon of Uganda’s "Subaru Nation". Pistons punch horizontally left and right in 180° opposition for a low center of gravity and silky balance—requiring strict cooling maintenance to protect twin side head gaskets.',
  specs: [
    { label: 'Layout', value: 'Flat-4 Boxer (180° Opposed)' },
    { label: 'Firing Order', value: '1 - 3 - 2 - 4' },
    { label: 'Timing', value: 'Belt (EJ20) / Chain (FB20)' },
    { label: 'Engine Oil', value: '0W-20 / 5W-30 Full Synth' },
  ],
  defaultCameraPos: [5.2, 3.2, 5.8],
  defaultTargetPos: [0, 0.25, 0],
  parts: [
    {
      id: 'sub-boxer-block',
      name: 'Split Aluminum Boxer Crankcase & Opposed Pistons',
      shortLabel: 'Boxer block & pistons',
      vwCode: '10103-AC030',
      category: 'Boxer Core',
      cameraPos: [4.8, 2.8, 5.2],
      targetPos: [0, 0.2, 0],
      pinPos: [0, 0.1, 0.95],
      explodedOffset: [0, -0.5, 0],
      summary:
        'Vertically split aluminum crankcase housing a short longitudinal crankshaft with Cylinders 1 & 3 on the right bank and 2 & 4 on the left bank.',
      howItWorks:
        'Opposing pistons move outward and inward together like a boxer’s gloves, cancelling primary and secondary vibration while sitting ultra-low in the engine bay.',
      failureSymptoms: [
        'Elevated oil consumption on early 2011–2014 FB20 engines due to low-tension oil control rings',
        'Rhythmic knocking under load if oil level is allowed to drop low during spirited highway driving',
      ],
      maintenanceNote:
        'UGANDA SUBARU RULE: Check the dipstick every 1,000 km and use quality 5W-30 synthetic—boxer horizontal cylinders are less forgiving of low oil than upright inline-4s.',
      obdCodes: ['P0301', 'P0302', 'P0303', 'P0304'],
    },
    {
      id: 'sub-head-gaskets',
      name: 'Twin Side Cylinder Heads & Multi-Layer Head Gaskets',
      shortLabel: 'Side heads & gaskets',
      vwCode: '11044-AA770',
      category: 'Thermal Critical',
      cameraPos: [4.4, 2.2, 4.4],
      targetPos: [1.35, 0.25, 0],
      pinPos: [1.52, 0.65, 0.25],
      explodedOffset: [1.1, 0.15, 0],
      summary:
        'Left and right DOHC cylinder heads bolted to the flanks of the block—horizontal coolant jackets sit directly on the head gaskets.',
      howItWorks:
        'Two separate camshaft banks breathe through side ports; because coolant pools along the horizontal gasket seam, neglected acidic coolant corrodes single-layer EJ20 gaskets over time.',
      failureSymptoms: [
        'Overheating in Kampala traffic, bubbling overflow tank, and sweet coolant smell from external or internal head-gasket seepage',
        'Oil weeping onto the exhaust manifold causing burnt-oil smoke from under the bonnet',
      ],
      maintenanceNote:
        'Flush Subaru Super Coolant (Blue) every 60,000 km, keep radiator fins free of red dust, and NEVER mix tap water into a Subaru cooling system!',
      obdCodes: ['P0117', 'P0128'],
      liveReadouts: [
        {
          label: 'Coolant Temp',
          pid: 'SSM ECT',
          unit: '°C',
          nominal: 89.0,
          amplitude: 3.5,
          speedScale: 4.0,
          decimals: 1,
          normalRange: '84 – 96 °C (<102°C)',
        },
        {
          label: 'AVCS Cam Advance',
          pid: 'Intake AVCS',
          unit: '°',
          nominal: 16.0,
          amplitude: 11.0,
          speedScale: 10.0,
          decimals: 1,
          normalRange: '0 – 45 ° CA',
        },
      ],
    },
    {
      id: 'sub-timing-front',
      name: 'Dual-Bank Timing Chain (FB20) / Belt (EJ20)',
      shortLabel: 'Dual-bank timing',
      vwCode: '13143-AA110',
      category: 'Valvetrain',
      cameraPos: [0.4, 2.1, 5.2],
      targetPos: [0, 0.25, 1.05],
      pinPos: [-0.95, 0.42, 1.15],
      explodedOffset: [0, 0.2, 1.05],
      summary:
        'Synchronizes both left and right cylinder-head camshafts to the central crankshaft across a wide front timing cover.',
      howItWorks:
        'Older EJ20 engines use one long toothed rubber belt (replace strictly every 100,000 km!); newer 2012+ FB20 engines use twin maintenance-free steel timing chains.',
      failureSymptoms: [
        'Catastrophic bent valves on EJ20 if a cracked rubber timing belt or seized idler pulley snaps',
        'Front timing cover oil sweating on high-mileage FB20 engines',
      ],
      maintenanceNote:
        'On EJ20 imports, replace the timing belt, ALL idler pulleys, hydraulic tensioner, and water pump immediately after arrival in Uganda—never trust odometer stickers.',
      obdCodes: ['P0016', 'P0018', 'P0021'],
    },
    {
      id: 'sub-intake-crossover',
      name: 'Cross-Over Intake Plenum & Top-Mount Oil Filter',
      shortLabel: 'Intake & top filter',
      vwCode: '15208-AA15A',
      category: 'Service & Induction',
      cameraPos: [2.4, 3.4, 4.4],
      targetPos: [0, 1.15, 0],
      pinPos: [0, 1.38, 0.15],
      explodedOffset: [0, 1.05, 0],
      summary:
        'Equal-length spider intake runners feeding both left and right heads, with FB20’s signature upright top-mounted oil filter for clean 5-minute changes.',
      howItWorks:
        'Balances airflow across both horizontally opposed banks while keeping the airbox high and dry for muddy upcountry splashes.',
      failureSymptoms: [
        'Rough idle and P0171 lean codes from split rubber PCV hoses or dirty MAF sensors',
      ],
      maintenanceNote:
        'Always use genuine blue Subaru 15208-AA15A oil filters—they have a specific high-pressure bypass valve (~23 psi) engineered for Subaru oil pumps.',
      obdCodes: ['P0171', 'P0101'],
    },
  ],
};
