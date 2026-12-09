import type { PoloModule } from '@/types/polo';

export const prado4wdTransferModule: PoloModule = {
  id: 'prado-4wd-transfer',
  title: '4WD Transfer Case (H4 / L4) & Center Diff Lock',
  shortTitle: '4WD Transfer Case',
  subtitle: '2.56:1 Low Range • Morse Drive Chain • Center Diff Lock',
  phase: 2,
  status: 'ready',
  difficulty: 'Intermediate',
  description:
    'The mechanical heart of Uganda’s upcountry 4×4 fleet (Prado full-time Torsen 4WD & Hilux part-time 4WD). Splits gearbox torque between front and rear propeller shafts and multiplies torque 2.56× in L4 for deep mud and escarpment climbs.',
  specs: [
    { label: 'Low-Range Ratio', value: '2.566:1 Planetary Reduction' },
    { label: 'Front Drive', value: 'Heavy Morse Silent Chain' },
    { label: 'Transfer Oil', value: 'SAE 75W-90 GL-4/GL-5 (1.4 L)' },
    { label: 'UG 4×4 Rule', value: 'Engage H4/L4 Monthly' },
  ],
  defaultCameraPos: [5.4, 2.7, 5.9],
  defaultTargetPos: [0, 0.1, 0],
  parts: [
    {
      id: 'tcase-low-planetary',
      name: '2.56:1 Low-Range (L4) Planetary Gearset',
      shortLabel: 'L4 low-range gears',
      vwCode: '36221-60090',
      category: 'Torque Multiplication',
      cameraPos: [-3.8, 2.1, 4.4],
      targetPos: [-1.15, 0.25, 0],
      pinPos: [-1.25, 0.92, 0.4],
      explodedOffset: [-0.95, 0.55, 0],
      summary:
        'Heavy-duty planetary reduction stage multiplying engine torque by 2.566× for slow, controlled crawling through upcountry mud or steep rocky descents.',
      howItWorks:
        'In H4 (High), the input shaft locks 1:1 straight through; shifting to L4 (in Neutral at a dead stop) routes torque through the planetary reduction carrier.',
      failureSymptoms: [
        'Blinking "4LO" dash light and refusal to shift into Low Range when the electric shift actuator seizes from never being exercised',
        'Grinding noise if a driver attempts to engage L4 while still rolling',
      ],
      maintenanceNote:
        'UGANDA 4×4 HABIT: Engage H4/L4 and Center Diff Lock for 2 minutes on loose dirt once a month so actuator forks and seals never corrode stuck before rainy season!',
      obdCodes: ['C1223', 'P1760'],
    },
    {
      id: 'tcase-center-diff',
      name: 'Center Differential & Lock Actuator',
      shortLabel: 'Center diff & lock',
      vwCode: '41301-60100',
      category: 'Traction Split',
      cameraPos: [0.4, 2.4, 4.8],
      targetPos: [0.15, 0.25, 0],
      pinPos: [0.15, 1.05, 0.45],
      explodedOffset: [0, 0.9, 0.4],
      summary:
        'Torsen limited-slip center differential (Prado) with electric lock sleeve that binds front and rear axles 50:50 on slippery mud.',
      howItWorks:
        'Unlocked, it lets front and rear wheels turn at different speeds on dry Kampala tarmac without driveline bind; locked, it guarantees drive even if one axle loses all grip.',
      failureSymptoms: [
        'Severe tire scrubbing, binding, and broken CV axles if driven on dry tarmac with Center Diff Lock (or Hilux H4) accidentally left engaged',
        'Actuator O-ring seepage dripping gear oil onto the transfer case underside',
      ],
      maintenanceNote:
        'NEVER lock the center differential (or use H4 on a part-time Hilux) on dry paved tarmac—only use locked 4WD on mud, gravel, grass, or sand.',
      obdCodes: [],
    },
    {
      id: 'tcase-morse-chain',
      name: 'Heavy Morse Front-Output Drive Chain',
      shortLabel: 'Front drive chain',
      vwCode: '36293-35040',
      category: 'Front Output',
      cameraPos: [1.6, 1.6, 5.0],
      targetPos: [0.45, -0.25, 0.45],
      pinPos: [0.55, -0.32, 0.85],
      explodedOffset: [0.35, -0.45, 0.85],
      summary:
        'Multi-row silent steel drive chain dropping torque sideways from the mainshaft down to the offset front propeller shaft.',
      howItWorks:
        'Quietly transfers up to 50% of 1KD-FTV torque to the front differential whenever 4WD is engaged.',
      failureSymptoms: [
        'Loud "bang-bang" jumping under heavy mud acceleration when a stretched chain skips teeth over the front sprocket',
      ],
      maintenanceNote:
        'Change transfer case and front/rear differential 75W-90 oil immediately after deep river/flood crossings—water enters through axle breathers and turns oil milky.',
      obdCodes: [],
    },
    {
      id: 'tcase-propshafts',
      name: 'Front & Rear Propeller Shafts + Greaseable U-Joints',
      shortLabel: 'Propshafts & U-joints',
      vwCode: '37110-60A40',
      category: 'Driveline',
      cameraPos: [3.8, 1.8, 4.6],
      targetPos: [1.65, 0.15, 0],
      pinPos: [1.75, 0.55, 0.25],
      explodedOffset: [1.1, 0.15, 0],
      summary:
        'Tubular steel front and rear driveshafts with sliding slip yokes and greaseable universal joints (U-joints).',
      howItWorks:
        'Accommodates long upcountry suspension travel while transmitting high diesel torque to both differentials.',
      failureSymptoms: [
        'Signature Prado/Hilux "thump" from underneath when releasing the brake pedal at traffic lights (dry slip yoke spline needing lithium grease!)',
        'High-speed floorboard vibration at 80–100 km/h from a worn U-joint cross bearing',
      ],
      maintenanceNote:
        'UGANDA GARAGE ESSENTIAL: Pump 2–3 shots of Moly/Lithium chassis grease into all 6 propshaft Zerk nipples at EVERY 5,000–10,000 km oil service—cures the famous Prado stop-start clunk immediately.',
      obdCodes: [],
    },
  ],
};
