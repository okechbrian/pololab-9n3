import type { PoloModule } from '@/types/polo';

export const mazdaSkyactivDriveModule: PoloModule = {
  id: 'mazda-skyactiv-drive',
  title: '6-Speed SkyActiv-Drive Full-Range Lock-Up Auto',
  shortTitle: 'SkyActiv-Drive 6AT',
  subtitle: '89% Lock-Up Clutch • Planetary 6-Speed • Mazda ATF FZ (Blue)',
  phase: 2,
  status: 'ready',
  difficulty: 'Intermediate',
  description:
    'Mazda refused to use belt CVTs—instead engineering a crisp 6-speed planetary automatic whose multi-plate clutch locks up 89% of the time for manual-like response, high efficiency, and zero CVT belt shudder in Kampala.',
  specs: [
    { label: 'Transmission', value: 'FW6A-EL 6-Speed Planetary' },
    { label: 'Lock-Up Range', value: '89% Full-Range Clutch' },
    { label: 'Required Fluid', value: 'Mazda ATF FZ (Blue)' },
    { label: 'UG Service', value: 'Drain & Fill / 60,000 km' },
  ],
  defaultCameraPos: [5.2, 2.7, 5.8],
  defaultTargetPos: [0, 0.15, 0],
  parts: [
    {
      id: 'maz-lockup-tc',
      name: 'Compact Full-Range Lock-Up Torque Converter',
      shortLabel: 'Full-range lock-up',
      vwCode: 'FZ01-19-100',
      category: 'Input Coupling',
      cameraPos: [-4.2, 1.8, 4.4],
      targetPos: [-1.65, 0.25, 0],
      pinPos: [-1.72, 0.65, 0.45],
      explodedOffset: [-1.1, 0, 0],
      summary:
        'Compact fluid torque converter paired with a heavy-duty wet multi-plate lock-up clutch that engages from as low as 10 km/h.',
      howItWorks:
        'Eliminates mushy automatic fluid slip during city acceleration while still cushioning stop-and-go Kampala traffic launches smoothly.',
      failureSymptoms: [
        'Slight lock-up chatter around 2nd–3rd gear if ATF FZ fluid degrades past 100,000 km',
      ],
      maintenanceNote:
        'Use ONLY genuine blue Mazda ATF FZ—never substitute red Dexron or Toyota WS.',
      obdCodes: ['P0741'],
    },
    {
      id: 'maz-planetary-6at',
      name: '6-Speed Planetary Gearset & Multi-Plate Clutches',
      shortLabel: '6-speed planetaries',
      vwCode: 'FZ01-19-200',
      category: 'Gear Train',
      cameraPos: [0.4, 2.2, 4.8],
      targetPos: [0.15, 0.25, 0],
      pinPos: [0.15, 1.05, 0.45],
      explodedOffset: [0, 0.85, 0.4],
      summary:
        'Three compact planetary gearsets delivering 6 direct mechanical forward ratios with zero belt slip.',
      howItWorks:
        'Engages crisp downshifts in milliseconds via direct-acting linear solenoids with automatic rev-matching.',
      failureSymptoms: [
        'Extremely durable mechanically; occasional harsh 2-3 shift cured by ATF FZ refresh and TCM adaptive relearn',
      ],
      maintenanceNote:
        'Perform a 3.5 L drain-and-fill of Mazda ATF FZ every 60,000 km; check level at 50°C using the hidden dipstick bolted under the airbox.',
      obdCodes: ['P0730', 'P0753'],
    },
    {
      id: 'maz-mechatronic-tcm',
      name: 'Internal Mechatronic TCM & Blue ATF FZ Cooler',
      shortLabel: 'Internal TCM & FZ',
      vwCode: 'FZ01-21-1J0',
      category: 'Mechatronics',
      cameraPos: [2.4, -0.2, 4.8],
      targetPos: [0.35, -0.78, 0.1],
      pinPos: [0.45, -0.92, 0.55],
      explodedOffset: [0, -0.9, 0.45],
      summary:
        'Transmission Control Module mounted directly on top of the hydraulic valve body inside the transaxle for instant shift calibration.',
      howItWorks:
        'Eliminates long external wiring harnesses while measuring exact ATF FZ fluid temperature and hydraulic line pressure.',
      failureSymptoms: [
        'Limp mode (stuck in 3rd gear) if battery voltage drops sharply or fluid overheats from neglected radiator coolant',
      ],
      maintenanceNote:
        'Always verify battery health before condemning a SkyActiv-Drive TCM code.',
      obdCodes: ['U0101', 'P0882'],
    },
  ],
};
