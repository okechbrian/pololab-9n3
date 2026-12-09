import type { PoloModule } from '@/types/polo';

export const prado1kdDieselModule: PoloModule = {
  id: 'prado-1kd-diesel',
  title: '3.0L 1KD-FTV Common-Rail (D-4D) Turbo Diesel',
  shortTitle: '1KD-FTV Diesel',
  subtitle: '2,982 cc • 1,600-bar Common Rail • VNT Turbo • Prado / Hilux',
  phase: 1,
  status: 'ready',
  difficulty: 'Intermediate',
  description:
    'Uganda’s flagship upcountry, corporate, and NGO turbo-diesel powerhouse in the Land Cruiser Prado, Hilux, and Fortuner. Uses a 1,600-bar Denso common-rail injection system and Variable-Nozzle Turbocharger (VNT) that require clean diesel and disciplined injector checks.',
  specs: [
    { label: 'Displacement', value: '2,982 cc (96.0 × 103.0 mm)' },
    { label: 'Output', value: '127 kW / 410 Nm @ 1,600 rpm' },
    { label: 'Injection', value: 'Denso Common-Rail 1,600 bar' },
    { label: 'UG Fuel Care', value: 'Water Trap + 10k Fuel Filter' },
  ],
  defaultCameraPos: [5.5, 3.0, 6.2],
  defaultTargetPos: [0, 0.5, 0],
  parts: [
    {
      id: 'kd-iron-block',
      name: '1KD-FTV Cast-Iron Block & High-Torque Pistons',
      shortLabel: '1KD-FTV block',
      vwCode: '11401-39405',
      category: 'Diesel Core',
      cameraPos: [5.0, 2.0, 5.6],
      targetPos: [0, 0.15, 0],
      pinPos: [0.35, -0.3, 0.85],
      explodedOffset: [0, -0.55, 0],
      summary:
        'Heavy-duty cast-iron 3.0L inline-4 block with oil-jet-cooled aluminum pistons and twin balance shafts to smooth diesel vibration.',
      howItWorks:
        'Compresses pure air to ~17.9:1 before common-rail injectors atomize diesel directly into the bowl-in-piston chamber for massive 410 Nm low-RPM torque.',
      failureSymptoms: [
        'Heavy white/grey smoke and rhythmic metallic diesel rattle from over-fueling injectors eroding piston crowns',
        'Blocked oil pickup strainer screen in the sump caused by leaking copper injector seat washers ("black death" blow-by carbon)',
      ],
      maintenanceNote:
        'CRITICAL 1KD-FTV UGANDA CHECK: Inspect the oil pickup strainer screen with a borescope during oil changes and replace copper injector seat washers every 100,000 km—a clogged strainer starves the entire engine!',
      obdCodes: ['P0200', 'P0301', 'P0304'],
    },
    {
      id: 'kd-common-rail',
      name: '1,600-bar Common Rail, SCV Pump & 4 D-4D Injectors',
      shortLabel: 'Common rail & SCV',
      vwCode: '23670-39316',
      category: 'Fuel Injection',
      cameraPos: [3.2, 3.1, 4.6],
      targetPos: [0, 1.65, 0.3],
      pinPos: [0.1, 1.88, 0.45],
      explodedOffset: [0, 1.15, 0.4],
      summary:
        'High-pressure Denso HP3 supply pump with Suction Control Valve (SCV) pressurizing a forged steel rail up to 1,600+ bar for 4 precision piezo/solenoid injectors.',
      howItWorks:
        'Maintains ultra-high rail pressure independent of engine RPM so the ECU can fire multiple pilot and main injection pulses per stroke for quiet, clean torque.',
      failureSymptoms: [
        'Hard cold starting, hunting idle, or stalling under overtaking load when the SCV sticks from dirty or water-contaminated diesel',
        'Excessive black smoke and poor fuel economy when injector feedback values exceed ±3.0 mm³/st in Techstream',
      ],
      maintenanceNote:
        'UGANDA DIESEL RULE: Drain the fuel filter water separator immediately if the amber water-in-fuel light blinks, use genuine Toyota fuel filters every 10,000 km, and always code replacement injector compensation IDs into the ECU.',
      obdCodes: ['P0087', 'P0093', 'P0627', 'P1229'],
      liveReadouts: [
        {
          label: 'Common Rail Press.',
          pid: 'Techstream FRP',
          unit: 'MPa',
          nominal: 38.5,
          amplitude: 14.0,
          speedScale: 65.0,
          decimals: 1,
          normalRange: '32 idle – 160 load',
        },
        {
          label: 'Injector Feedback',
          pid: 'Cyl #1 Corr.',
          unit: 'mm³',
          nominal: 0.4,
          amplitude: 0.45,
          decimals: 2,
          normalRange: '-3.0 to +3.0 healthy',
        },
      ],
    },
    {
      id: 'kd-vnt-turbo',
      name: 'Variable-Nozzle Turbocharger (VNT) & Intercooler',
      shortLabel: 'VNT turbocharger',
      vwCode: '17201-30110',
      category: 'Forced Induction',
      cameraPos: [4.2, 1.9, -4.2],
      targetPos: [1.35, 0.72, -0.75],
      pinPos: [1.45, 0.92, -0.65],
      explodedOffset: [1.05, 0.55, -0.85],
      summary:
        'Exhaust-driven turbocharger with stepper-motor adjustable inlet vanes feeding compressed air through a top-mount intercooler.',
      howItWorks:
        'At low RPM, the VNT vanes close narrowly to accelerate exhaust gas and eliminate turbo lag on steep upcountry climbs; at high RPM, vanes open wide to prevent overboost.',
      failureSymptoms: [
        'Sudden limp mode and P0046 / P1251 during highway overtaking when carbon soot jams the movable VNT vane ring',
        'Loud high-pitched siren whine or oil pooling inside the intercooler hoses from worn turbo shaft seals',
      ],
      maintenanceNote:
        'Let the engine idle for 30–60 seconds after hard highway climbs before shutting off so engine oil cools the red-hot turbo center bearing.',
      obdCodes: ['P0046', 'P0299', 'P1251'],
      liveReadouts: [
        {
          label: 'Boost Pressure',
          pid: 'MAP Boost',
          unit: 'kPa',
          nominal: 118,
          amplitude: 28,
          speedScale: 65,
          decimals: 0,
          normalRange: '100 idle – 215 peak',
        },
      ],
    },
    {
      id: 'kd-egr-cooler',
      name: 'Diesel EGR Valve & Intake Carbon Tract',
      shortLabel: 'Diesel EGR tract',
      vwCode: '25800-30120',
      category: 'Emissions',
      cameraPos: [-3.6, 2.2, 4.4],
      targetPos: [-1.25, 1.05, 0.55],
      pinPos: [-1.35, 1.25, 0.65],
      explodedOffset: [-0.95, 0.6, 0.6],
      summary:
        'Recirculates cooled diesel exhaust back into the aluminum intake manifold to lower peak combustion NOx temperatures.',
      howItWorks:
        'Mixes metered exhaust with boosted intercooler air—over time, oil mist from the PCV breather combines with diesel soot to form thick black sludge inside the intake.',
      failureSymptoms: [
        'Sluggish throttle response, elevated fuel burn, and P0400 / P0401 codes when sticky carbon narrows intake runners by 50%+',
      ],
      maintenanceNote:
        'Decarbonize the 1KD-FTV intake manifold and EGR cooler every 100,000–120,000 km to restore factory torque and fuel economy.',
      obdCodes: ['P0400', 'P0401'],
    },
  ],
};
