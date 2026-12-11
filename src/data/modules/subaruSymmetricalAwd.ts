import type { PoloModule } from '@/types/polo';

export const subaruSymmetricalAwdModule: PoloModule = {
  id: 'subaru-symmetrical-awd',
  title: 'Symmetrical AWD & Lineartronic Chain-CVT',
  shortTitle: 'Symmetrical AWD',
  subtitle: 'Inline Longitudinal • Steel Chain CVT • Equal-Length Half-Shafts',
  phase: 2,
  status: 'ready',
  difficulty: 'Intermediate',
  description:
    'Why Subarus dominate wet Ugandan upcountry highways: the Boxer engine, Lineartronic CVT, and rear driveshaft sit in one straight symmetrical centerline with equal-length front axles—zero torque steer and continuous 4-wheel grip.',
  specs: [
    { label: 'AWD Layout', value: 'Full-Time Symmetrical AWD' },
    { label: 'Transmission', value: 'TR580 Lineartronic Chain CVT' },
    { label: 'Required Fluid', value: 'Subaru CVTF-II (Green)' },
    { label: 'Tire Rule', value: 'Match All 4 Tire Sizes!' },
  ],
  defaultCameraPos: [5.4, 3.0, 5.8],
  defaultTargetPos: [0, 0.1, 0],
  parts: [
    {
      id: 'sub-lineartronic-chain',
      name: 'Lineartronic LuK Steel Pull-Chain & Conical Pulleys',
      shortLabel: 'Lineartronic CVT',
      vwCode: '31000-AJ160',
      category: 'Chain CVT',
      cameraPos: [-2.8, 2.2, 4.8],
      targetPos: [-0.85, 0.2, 0],
      pinPos: [-0.95, 0.95, 0.35],
      explodedOffset: [-0.7, 0.65, 0],
      summary:
        'Unlike Toyota’s push-belt CVT, Subaru’s Lineartronic uses a flexible heavy-duty LuK steel link chain that pulls around conical pulleys for wider ratio spread.',
      howItWorks:
        'Varies ratio seamlessly while keeping the boxer engine in its torque band; uses Subaru Green CVTF-II fluid cooled through a heat exchanger.',
      failureSymptoms: [
        'Flashing "AT OIL TEMP" + ABS/Hill-Start lights when the lock-up duty solenoid inside the upper valve body fails (~120k–160k km)',
        'Chain whine or shudder if generic red ATF is mistakenly poured into the CVT',
      ],
      maintenanceNote:
        'UGANDA SUBARU TIP: Flashing AT OIL TEMP with code P2764 is usually just a replaceable lock-up solenoid on the top valve body—NOT a ruined whole CVT! Drain & fill genuine Subaru CVTF-II every 50,000 km.',
      obdCodes: ['P2764', 'P0971', 'P0700'],
      liveReadouts: [
        {
          label: 'CVT Fluid Temp',
          pid: 'SSM CVTF',
          unit: '°C',
          nominal: 74.0,
          amplitude: 6.0,
          speedScale: 7.0,
          decimals: 1,
          normalRange: '35–45 check / <105 hot',
        },
      ],
    },
    {
      id: 'sub-front-equal-axles',
      name: 'Symmetrical Equal-Length Front Differential & Half-Shafts',
      shortLabel: 'Equal front axles',
      vwCode: '28321-SG000',
      category: 'Symmetrical AWD',
      cameraPos: [-1.8, 2.5, 5.2],
      targetPos: [-1.35, -0.15, 0],
      pinPos: [-1.42, -0.25, 1.25],
      explodedOffset: [-0.5, -0.35, 0.85],
      summary:
        'Front hypoid differential integrated directly behind the engine with perfectly matched left and right CV half-shafts.',
      howItWorks:
        'Equal-length axles balance left/right drive weight identically so the steering wheel stays rock-steady during wet mud acceleration.',
      failureSymptoms: [
        'Clicking noise on full lock when torn rubber CV boots let Kampala red grit into the outer joints',
        'Gear oil whine if the separate front differential 75W-90 compartment is drained by mistake during a CVT service!',
      ],
      maintenanceNote:
        'CRITICAL GARAGE WARNING: Subaru’s front differential uses 75W-90 gear oil in a SEPARATE chamber from the green CVTF-II—never mix up the two drain plugs!',
      obdCodes: [],
    },
    {
      id: 'sub-center-transfer',
      name: 'Active Torque Split (ATS) Multi-Plate AWD Transfer Clutch',
      shortLabel: 'Active AWD clutch',
      vwCode: '31523-AA410',
      category: 'Torque Split',
      cameraPos: [2.8, 2.1, 4.8],
      targetPos: [0.95, 0.2, 0],
      pinPos: [1.05, 0.85, 0.35],
      explodedOffset: [0.65, 0.55, 0],
      summary:
        'Electronically controlled wet multi-plate clutch sending 60:40 nominal split and up to 50:50 lock instantly when front tires slip on mud.',
      howItWorks:
        'Reads all 4 ABS wheel speed sensors and throttle angle continuously to pre-load rear traction before wheelspin even starts.',
      failureSymptoms: [
        'Tight-turn binding ("crow-hopping") in parking lots if mismatched tire sizes or worn tires overload the center transfer clutch',
      ],
      maintenanceNote:
        'MANDATORY AWD TIRE RULE: All 4 tires on a Subaru MUST be the same size and within ~2mm tread depth—running one mismatched spare tire long-term burns out the center AWD clutch!',
      obdCodes: ['C0071'],
    },
    {
      id: 'sub-rear-propshaft',
      name: 'Centerline Rear Propeller Shaft & Rear Differential',
      shortLabel: 'Rear shaft & diff',
      vwCode: '27111-SG011',
      category: 'Rear Drive',
      cameraPos: [4.2, 1.9, 4.6],
      targetPos: [2.05, 0.15, 0],
      pinPos: [2.15, 0.52, 0.25],
      explodedOffset: [1.1, 0.15, 0],
      summary:
        'Straight-line balanced rear driveshaft running down the transmission tunnel to the compact rear differential.',
      howItWorks:
        'Delivers smooth rear push on wet tarmac and muddy upcountry hills with minimal driveline angle loss.',
      failureSymptoms: [
        'Rhythmic hum at 70–100 km/h from worn rear wheel bearings or dry rear differential 75W-90 oil',
      ],
      maintenanceNote:
        'Replace rear differential 75W-90 GL-5 oil every 50,000 km (takes less than 1.0 L).',
      obdCodes: [],
    },
  ],
};
