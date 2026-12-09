import type { PoloModule } from '@/types/polo';

export const fielderSuperCvtiModule: PoloModule = {
  id: 'fielder-super-cvti',
  title: 'Toyota Super CVT-i (K311 / K410) Transmission',
  shortTitle: 'Super CVT-i',
  subtitle: 'Steel Push-Belt • Conical Variator Pulleys • Toyota CVTF-FE',
  phase: 2,
  status: 'ready',
  difficulty: 'Intermediate',
  description:
    'Continuously Variable Transmission found in 2012+ Toyota Fielder, Premio, Allion, and Vitz imports. Replaces fixed gears with two hydraulic conical pulleys and a steel push-belt—extremely smooth, but unforgiving of wrong fluid in Kampala traffic.',
  specs: [
    { label: 'Transmission', value: 'Toyota K311 / K410 CVT-i' },
    { label: 'Ratio Spread', value: '2.48:1 (Low) -> 0.39:1 (OD)' },
    { label: 'Required Fluid', value: 'Toyota Genuine CVTF-FE / TC' },
    { label: 'UG Service', value: 'Drain & Fill / 40,000 km' },
  ],
  defaultCameraPos: [5.2, 2.6, 5.8],
  defaultTargetPos: [0, 0.15, 0],
  parts: [
    {
      id: 'cvt-torque-converter',
      name: 'Lock-Up Torque Converter',
      shortLabel: 'Torque converter',
      vwCode: '32000-12190',
      category: 'Input Coupling',
      cameraPos: [-4.4, 1.8, 4.4],
      targetPos: [-1.75, 0.25, 0],
      pinPos: [-1.85, 0.58, 0.45],
      explodedOffset: [-1.15, 0, 0],
      summary:
        'Fluid coupling with an early flex-lockup clutch that cushions launches from standstill and locks solidly above ~20 km/h to save fuel.',
      howItWorks:
        'Transfers 1NZ-FE engine torque into the CVT forward/reverse planetary input without jerky belt engagement on steep Kampala hills.',
      failureSymptoms: [
        'Low-speed judder or shudder at 20–40 km/h from degraded CVTF friction modifiers affecting lock-up clutch engagement',
        'Delayed forward engagement after shifting from Park to Drive',
      ],
      maintenanceNote:
        'Most "bad CVT" shudders on newly imported Fielders are cured by two consecutive drain-and-fills with genuine Toyota CVTF-FE before condemning the gearbox.',
      obdCodes: ['P0741', 'P2757'],
    },
    {
      id: 'cvt-primary-pulley',
      name: 'Primary (Drive) Conical Variator Pulley',
      shortLabel: 'Primary pulley',
      vwCode: '30410-12020',
      category: 'Variator',
      cameraPos: [-1.6, 2.3, 4.8],
      targetPos: [-0.55, 0.35, 0],
      pinPos: [-0.55, 1.18, 0.35],
      explodedOffset: [-0.35, 0.75, 0.3],
      summary:
        'Input conical pulley split into one fixed sheave and one hydraulically sliding sheave that widens for low-gear starts and narrows for highway overdrive.',
      howItWorks:
        'Hydraulic oil pressure behind the movable primary sheave pushes the cones together, forcing the steel belt outward to a larger radius as vehicle speed rises.',
      failureSymptoms: [
        'High-pitched whine rising with RPM from scored conical pulley faces after belt slip',
        'RPM flaring without acceleration when primary pressure drops',
      ],
      maintenanceNote:
        'Never rev the engine in Neutral and slam into Drive—shock loads cause instant microscopic belt slip that scores the hardened pulley cones.',
      obdCodes: ['P0776', 'P0841', 'P2820'],
      liveReadouts: [
        {
          label: 'Primary Pulley RPM',
          pid: 'Techstream NIN',
          unit: 'rpm',
          nominal: 1650,
          amplitude: 320,
          speedScale: 900,
          decimals: 0,
          normalRange: '700 – 5,800 rpm',
        },
        {
          label: 'CVT Ratio',
          pid: 'Pulley Ratio',
          unit: ':1',
          nominal: 1.42,
          amplitude: 0.75,
          decimals: 2,
          normalRange: '2.48 Low – 0.39 OD',
        },
      ],
    },
    {
      id: 'cvt-steel-belt',
      name: 'Segmented Push-Type Steel Drive Belt',
      shortLabel: 'Steel CVT belt',
      vwCode: '901068 / K311-BELT',
      category: 'Variator',
      cameraPos: [0.4, 2.4, 5.1],
      targetPos: [0.25, 0.35, 0],
      pinPos: [0.25, 1.05, 0.55],
      explodedOffset: [0, 0.95, 0.5],
      summary:
        'Over 400 precision maraging-steel V-elements held together by dual layered steel bands—pushes torque under immense hydraulic clamping pressure.',
      howItWorks:
        'Unlike a rubber scooter belt that pulls, a Bosch/Toyota steel CVT belt transmits power by pushing stacked steel blocks around the primary and secondary cones.',
      failureSymptoms: [
        'Sudden loss of drive with metallic rattling inside the bellhousing if bands snap from chronic overheating',
        'Fine steel shavings on the pan magnets signaling advanced belt/pulley wear',
      ],
      maintenanceNote:
        'CRITICAL UGANDA RULE: NEVER put red Dexron ATF or generic "universal" transmission oil into a Toyota CVT—it lacks steel-on-steel traction additives and ruins the belt within weeks.',
      obdCodes: ['P0730', 'P0868'],
    },
    {
      id: 'cvt-secondary-pulley',
      name: 'Secondary (Driven) Clamping Pulley',
      shortLabel: 'Secondary pulley',
      vwCode: '30420-12020',
      category: 'Variator',
      cameraPos: [3.2, 2.2, 4.8],
      targetPos: [1.05, 0.35, 0],
      pinPos: [1.05, 1.18, 0.35],
      explodedOffset: [0.55, 0.75, 0.3],
      summary:
        'Output conical pulley that maintains continuous clamping tension on the steel belt while feeding power to the front differential.',
      howItWorks:
        'Moves in exact opposition to the primary pulley: closed tight at low speed for high torque multiplication, then opening smoothly at highway speeds.',
      failureSymptoms: [
        'Belt slip codes under hard overtaking or steep hills when secondary clamping pressure leaks',
        'Bearing hum matching road speed rather than engine RPM',
      ],
      maintenanceNote:
        'Check secondary pulley pressure live in Toyota Techstream when diagnosing hill-climb shudder.',
      obdCodes: ['P0746', 'P2714'],
    },
    {
      id: 'cvt-valve-body',
      name: 'Electro-Hydraulic Valve Body & CVTF-FE Cooler',
      shortLabel: 'Valve body & cooler',
      vwCode: '35410-12670',
      category: 'Hydraulics',
      cameraPos: [1.8, -0.3, 5.0],
      targetPos: [0.2, -0.82, 0.1],
      pinPos: [0.25, -0.95, 0.55],
      explodedOffset: [0, -0.95, 0.4],
      summary:
        'Lower aluminum control maze with linear pressure solenoids, fluid temperature sensor, pan strainer, and coolant-to-CVTF heat exchanger.',
      howItWorks:
        'Regulates line pressure up to 50+ bar to clamp the steel belt while routing hot CVTF through the heat exchanger to prevent thermal breakdown in Kampala jams.',
      failureSymptoms: [
        'Harsh engagement, limp mode, or blinking dash warnings when solenoids stick from oxidized burnt fluid',
        'CVT overheating in heavy traffic when radiator coolant is neglected',
      ],
      maintenanceNote:
        'Set Toyota CVTF-FE overflow level strictly at 35°C–45°C with engine idling in Park (same thermal discipline as the VW 09G!). Replace the internal paper/mesh strainer every 80,000 km.',
      obdCodes: ['P0711', 'P0965', 'P2759'],
      liveReadouts: [
        {
          label: 'CVTF Fluid Temp',
          pid: 'Techstream TFT',
          unit: '°C',
          nominal: 76.0,
          amplitude: 6.5,
          speedScale: 8.0,
          decimals: 1,
          normalRange: '35–45 check / <105 hot',
        },
        {
          label: 'Line Clamping Press.',
          pid: 'SLT Solenoid',
          unit: 'bar',
          nominal: 18.5,
          amplitude: 9.0,
          speedScale: 12.0,
          decimals: 1,
          normalRange: '7 – 52 bar',
        },
      ],
    },
  ],
};
