import type { PoloModule } from '@/types/polo';

export const fielder1nzEngineModule: PoloModule = {
  id: 'fielder-1nz-engine',
  title: '1.5L 1NZ-FE VVT-i Inline-4 Engine',
  shortTitle: '1NZ-FE Engine',
  subtitle: '1,496 cc • DOHC 16V Chain • Hydraulic VVT-i • Toyota Fielder/Vitz',
  phase: 1,
  status: 'ready',
  difficulty: 'Beginner',
  description:
    'Uganda’s most ubiquitous petrol engine—found in the Toyota Corolla Fielder, Vitz, Probox, Succeed, and Ist. Features a lightweight aluminum block, timing chain, and hydraulic VVT-i intake cam phasing for fuel economy.',
  specs: [
    { label: 'Displacement', value: '1,496 cc (75.0 × 84.7 mm)' },
    { label: 'Output', value: '81 kW / 109 PS @ 6,000 rpm' },
    { label: 'Valvetrain', value: 'DOHC 16V Chain + VVT-i' },
    { label: 'Engine Oil', value: '5W-30 SN/SP (3.7 L)' },
  ],
  defaultCameraPos: [5.4, 3.0, 6.2],
  defaultTargetPos: [0, 0.55, 0],
  parts: [
    {
      id: 'nz-block',
      name: '1NZ-FE Aluminum Cylinder Block',
      shortLabel: '1NZ-FE block',
      vwCode: '11401-21040',
      category: 'Engine Core',
      cameraPos: [5.2, 2.2, 5.8],
      targetPos: [0, 0.2, 0],
      pinPos: [0.35, -0.35, 0.85],
      explodedOffset: [0, -0.55, 0],
      summary:
        'Die-cast aluminum open-deck inline-4 block with cast-iron cylinder liners and an offset crankshaft centerline to cut piston friction.',
      howItWorks:
        'Offsetting the cylinder axis slightly from the crankshaft reduces piston side-thrust during the power stroke, helping 1NZ-FE cars achieve 15–18 km/L.',
      failureSymptoms: [
        'Blue exhaust smoke or rapid oil consumption on high-mileage imports with carbon-seized oil control rings',
        'Coolant mixing with oil or overheating after driving with a leaking radiator or stuck thermostat',
      ],
      maintenanceNote:
        'Change 5W-30 API SN/SP oil every 5,000–7,500 km in Kampala dusty/traffic conditions; thick 20W-50 mineral oil starves the VVT-i phaser and timing chain tensioner.',
      obdCodes: ['P0300', 'P0117'],
    },
    {
      id: 'nz-crank-pistons',
      name: 'Offset Crankshaft, Pistons & Rods',
      shortLabel: 'Pistons & crank',
      vwCode: '13101-21090',
      category: 'Rotating Assembly',
      cameraPos: [4.4, 1.4, 4.9],
      targetPos: [0, -0.3, 0],
      pinPos: [0.65, -0.88, 0.55],
      explodedOffset: [0, -1.05, 0],
      summary:
        'Forged steel 4-throw crankshaft paired with lightweight aluminum pistons firing in 1-3-4-2 order.',
      howItWorks:
        'Pistons 1 & 4 rise together while 2 & 3 sit 180° opposite, delivering one combustion power stroke every 180° of crank rotation.',
      failureSymptoms: [
        'Deep knocking under load from worn rod bearings after oil starvation or counterfeit oil filters',
        'Cold piston slap or low compression across adjacent cylinders',
      ],
      maintenanceNote:
        'Always inspect genuine Toyota 90915-YZZE1 oil filters—counterfeit filters in local markets often lack working anti-drainback valves, causing dry cold starts.',
      obdCodes: ['P0335', 'P0301', 'P0302'],
    },
    {
      id: 'nz-vvti-phaser',
      name: 'VVT-i Cam Phaser & Oil Control Valve (OCV)',
      shortLabel: 'VVT-i phaser',
      vwCode: '15330-21011',
      category: 'Valvetrain',
      cameraPos: [-3.4, 2.5, 4.4],
      targetPos: [-1.45, 1.35, 0.3],
      pinPos: [-1.52, 1.48, 0.45],
      explodedOffset: [-1.15, 0.75, 0.4],
      summary:
        'Hydraulic vane phaser on the intake camshaft controlled by the ECU-pulsed Oil Control Valve (OCV) to continuously advance or retard intake valve timing.',
      howItWorks:
        'At idle, VVT-i retards the intake cam for smooth combustion; under acceleration, the OCV directs pressurized engine oil into the phaser chambers to advance timing for stronger mid-range torque.',
      failureSymptoms: [
        '1–2 second metallic startup rattle when the internal VVT-i lock pin wears',
        'Sluggish acceleration, rough idle, and P0011/P0012 when sludge clogs the tiny OCV mesh filter screen',
      ],
      maintenanceNote:
        'UGANDA TIP: Clean the hidden mesh OCV filter screen tucked under the alternator bracket during major services—sludge from cheap oil is the #1 cause of 1NZ-FE VVT-i codes.',
      obdCodes: ['P0011', 'P0012', 'P1349'],
      liveReadouts: [
        {
          label: 'VVT-i Cam Advance',
          pid: 'Techstream VVT',
          unit: '°',
          nominal: 14.0,
          amplitude: 10.5,
          speedScale: 12.0,
          decimals: 1,
          normalRange: '0 – 42 ° CA',
        },
        {
          label: 'OCV Duty Cycle',
          pid: 'OBD-II OCV',
          unit: '%',
          nominal: 42.0,
          amplitude: 16.0,
          speedScale: 10.0,
          decimals: 0,
          normalRange: '25 – 75 %',
        },
      ],
    },
    {
      id: 'nz-timing-chain',
      name: 'Roller Timing Chain & Hydraulic Tensioner',
      shortLabel: 'Timing chain',
      vwCode: '13506-21020',
      category: 'Valvetrain',
      cameraPos: [-4.2, 1.9, 4.1],
      targetPos: [-1.5, 0.5, 0],
      pinPos: [-1.62, 0.55, 0.35],
      explodedOffset: [-1.1, 0.25, 0],
      summary:
        'Maintenance-free steel timing chain driving both overhead camshafts at half crankshaft speed, kept tight by a ratcheting hydraulic tensioner.',
      howItWorks:
        'Runs bathed in pressurized engine oil behind the front aluminum timing cover with curved nylon slipper guides to damp vibration.',
      failureSymptoms: [
        'Continuous metallic whirring or chain slap from the front timing cover at idle',
        'Cam/crank correlation code (P0016) if stretched chain jumps timing marks',
      ],
      maintenanceNote:
        'Never ignore leaking front crank seals or timing cover seepage; keep oil level at the full mark so the hydraulic tensioner stays primed.',
      obdCodes: ['P0016', 'P0340'],
    },
    {
      id: 'nz-coils-injectors',
      name: 'Denso Coils & Multi-Port Fuel Injectors',
      shortLabel: 'Coils & injectors',
      vwCode: '90919-02240',
      category: 'Ignition & Fuel',
      cameraPos: [3.2, 3.2, 4.6],
      targetPos: [0, 1.72, 0],
      pinPos: [0.05, 1.95, 0.15],
      explodedOffset: [0, 1.15, 0],
      summary:
        'Four individual Denso coil-on-plug units and 12-hole fuel injectors delivering atomized petrol to each cylinder.',
      howItWorks:
        'The Toyota ECM fires each coil sequentially (1-3-4-2) and adjusts injector pulse width using MAF and upstream O2 sensor feedback.',
      failureSymptoms: [
        'Engine misfire and shaking at traffic lights from cracked coil rubber boots or fouled spark plugs',
        'Hesitation, poor fuel economy, and sputtering after filling contaminated or water-mixed petrol',
      ],
      maintenanceNote:
        'UGANDA FUEL NOTE: Replace the in-tank fuel filter every 40,000 km and clean injectors ultrasonically if sputtering appears after upcountry refuels.',
      obdCodes: ['P0301', 'P0302', 'P0303', 'P0304', 'P0171'],
      liveReadouts: [
        {
          label: 'Short Fuel Trim',
          pid: 'PID 0x06 STFT',
          unit: '%',
          nominal: 1.5,
          amplitude: 3.2,
          decimals: 1,
          normalRange: '-10 to +10 %',
        },
        {
          label: 'MAF Airflow',
          pid: 'PID 0x10 MAF',
          unit: 'g/s',
          nominal: 2.4,
          amplitude: 0.6,
          speedScale: 4.5,
          decimals: 1,
          normalRange: '1.8 – 3.0 idle',
        },
      ],
    },
    {
      id: 'nz-intake-maf',
      name: 'Resonated Intake Manifold & MAF Sensor',
      shortLabel: 'Intake & MAF',
      vwCode: '22204-22010',
      category: 'Air Induction',
      cameraPos: [3.8, 2.1, 5.0],
      targetPos: [0, 1.1, 0.95],
      pinPos: [0.15, 1.05, 1.25],
      explodedOffset: [0, 0.45, 1.05],
      summary:
        'Composite intake plenum fed through a hot-wire Mass Air Flow (MAF) meter and electronic throttle body.',
      howItWorks:
        'Measures incoming air mass directly via a heated platinum wire inside the MAF housing so the ECM calculates exact fuel delivery.',
      failureSymptoms: [
        'Erratic idle, stalling when AC engages, and P0171 lean codes from Kampala red dust coating the MAF hot-wire',
        'Whistling vacuum leaks from hardened intake manifold gaskets',
      ],
      maintenanceNote:
        'Blow out or replace the engine air filter every 5,000–10,000 km on dusty murram roads, and clean the MAF only with dedicated electronics/MAF cleaner spray.',
      obdCodes: ['P0101', 'P0102', 'P0171'],
    },
  ],
};
