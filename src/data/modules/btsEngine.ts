import type { PoloModule } from '@/types/polo';

export const btsEngineModule: PoloModule = {
  id: 'bts-engine',
  title: '1.6L BTS 16V Inline-4 Engine',
  shortTitle: '1.6L BTS Engine',
  subtitle: 'EA111 DOHC • Chain-Driven • 1-3-4-2',
  phase: 1,
  status: 'ready',
  difficulty: 'Intermediate',
  description:
    'The 2006 Polo 9N3 1.6L BTS is an aluminum-block EA111 16-valve engine producing 77 kW (105 PS). Unlike the twin-belt 1.4L 16V Polo engines, the BTS drives its dual overhead camshafts via a roller timing chain lubricated by engine oil.',
  specs: [
    { label: 'Displacement', value: '1,598 cc (76.5 × 86.9 mm)' },
    { label: 'Output', value: '77 kW / 105 PS @ 5,600 rpm' },
    { label: 'Valvetrain', value: 'DOHC 16V — Chain-Driven' },
    { label: 'Firing Order', value: '1 - 3 - 4 - 2' },
  ],
  defaultCameraPos: [5.4, 3.1, 6.2],
  defaultTargetPos: [0, 0.55, 0],
  parts: [
    {
      id: 'engine-block',
      name: 'Cylinder Block, Head & Oil Sump',
      shortLabel: 'Cylinder block',
      vwCode: 'EA111 BTS',
      category: 'Core Structure',
      cameraPos: [4.8, 2.2, 5.4],
      targetPos: [0, 0.25, 0],
      pinPos: [0.55, 0.15, 0.96],
      explodedOffset: [0, -0.35, 0],
      summary:
        'Die-cast aluminum-alloy cylinder block with cast-iron cylinder liners, multi-layer steel head gasket deck, and lower stamped oil pan housing the 1.6L rotating assembly.',
      howItWorks:
        'Provides rigid main bearing saddles for the crankshaft, machined water jackets around all four bores for coolant circulation, and pressurized oil galleries feeding the cylinder head, roller rockers, and hydraulic timing chain tensioner.',
      failureSymptoms: [
        'Oil seepage around the upper/lower sump sealant seam or rocker cover perimeter',
        'Coolant loss or milky oil emulsion if the multi-layer head gasket leaks under overheating',
        'PCV / crankcase breather hose cracks causing rough idle and unmetered air leaks',
      ],
      maintenanceNote:
        'Oil capacity: 3.6 L with filter. Use VW 502 00 (5W-40) or VW 504 00 (5W-30) full synthetic every 10,000 km / 12 months. Always use a torque wrench on aluminum block threads.',
      obdCodes: ['P0171', 'P0524', 'P0118'],
    },
    {
      id: 'crankshaft',
      name: 'Forged Crankshaft & Flywheel Ring',
      shortLabel: 'Crankshaft',
      vwCode: '03C 105',
      category: 'Bottom End',
      cameraPos: [3.8, -0.3, 4.2],
      targetPos: [0, -0.75, 0],
      pinPos: [1.15, -0.85, 0.58],
      explodedOffset: [0, -1.25, 0],
      summary:
        'Five-main-bearing forged steel crankshaft with 180° offset throws (cylinders 1 & 4 paired opposite 2 & 3) that converts reciprocating piston force into smooth rotational torque.',
      howItWorks:
        'Driven by the four connecting rods on each power stroke, the crankshaft rotates the rear flexplate/torque converter drive plate (on 09G automatics) while its front nose drives both the timing chain sprocket and the alternator/water-pump serpentine pulley.',
      failureSymptoms: [
        'No-start or sudden stall while warm caused by a failing G28 crankshaft speed sensor reading the rear impulse wheel',
        'Deep rhythmic bottom-end knock under load from worn main or big-end bearings (oil starvation)',
        'Front crank seal oil leak coating the serpentine belt and lower sump',
      ],
      maintenanceNote:
        'The G28 impulse ring sits at the transmission end of the crankshaft—never pry against the rear seal flange. Crankshaft main cap bolts are torque-to-yield and single-use.',
      obdCodes: ['P0321', 'P0322', 'P0335'],
    },
    {
      id: 'pistons-rods',
      name: 'Pistons & Connecting Rods (1-3-4-2)',
      shortLabel: 'Pistons & rods',
      vwCode: '03C 107',
      category: 'Bottom End',
      cameraPos: [2.8, 1.3, 4.1],
      targetPos: [-0.25, 0.4, 0],
      pinPos: [-0.55, 0.62, 0.46],
      explodedOffset: [0, 0.15, 0],
      summary:
        'Four lightweight cast-aluminum pistons (76.5 mm bore, 86.9 mm stroke) linked via floating wrist pins and forged connecting rods executing the 1-3-4-2 four-stroke cycle.',
      howItWorks:
        'Every 720° (two crank revolutions), each cylinder completes Intake → Compression → Power → Exhaust spaced 180° apart: Cyl 1 fires at 0°, Cyl 3 at 180°, Cyl 4 at 360°, and Cyl 2 at 540°. Three piston rings seal combustion pressure and scrape oil off the cylinder walls.',
      failureSymptoms: [
        'Cold piston slap (light metallic tapping that fades as the engine warms up)',
        'Blue exhaust smoke or elevated oil consumption (>0.5 L / 1,000 km) from stuck oil-control rings',
        'Low compression on one cylinder leading to persistent single-cylinder misfire codes',
      ],
      maintenanceNote:
        'Healthy 1.6L BTS compression is 11–15 bar across all 4 cylinders with <3 bar variance between cylinders. Short-trip carbon buildup can stick oil scraper rings.',
      obdCodes: ['P0301', 'P0302', 'P0303', 'P0304'],
    },
    {
      id: 'timing-chain',
      name: 'Timing Chain, Sprockets & Hydraulic Tensioner',
      shortLabel: 'Timing chain',
      vwCode: '03C 109',
      category: 'Timing & Valvetrain',
      cameraPos: [-5.4, 1.4, 3.8],
      targetPos: [-2.42, 0.65, 0],
      pinPos: [-2.55, 0.85, 0.25],
      explodedOffset: [-1.45, 0, 0],
      summary:
        'Steel roller timing chain connecting the crankshaft sprocket to twin camshaft sprockets at an exact 2:1 speed ratio, tensioned by oil pressure and nylon guide rails.',
      howItWorks:
        'Unlike the 1.4L 16V Polo 9N3 engines (BBY, BBZ, BUD) which use dual rubber toothed timing belts, the 1.6L BTS uses a timing chain inside an oil-sealed cover. For every 2 crank turns, both camshafts turn once; the hydraulic tensioner uses engine oil pressure plus an internal spring to keep chain slack zeroed.',
      failureSymptoms: [
        '2–3 second metallic rattle immediately on cold start (chain slack before oil pressure builds)',
        'Rough idle, sluggish acceleration, or cam/crank correlation fault if the chain stretches',
        'Plastic chain guide wear debris showing up in the oil pan or filter pleats',
      ],
      maintenanceNote:
        'CRITICAL BTS FACT: Chain-driven (NOT belt-driven). No fixed belt interval, but chain longevity depends heavily on clean VW 502 00 oil changes every 10,000 km. Replace chain, both sprockets, guides, and hydraulic tensioner as a complete kit if cold-start rattle persists.',
      obdCodes: ['P0016', 'P0341', '16394'],
    },
    {
      id: 'camshafts',
      name: 'Twin Overhead Camshafts & 16V Valvetrain',
      shortLabel: 'Camshafts',
      vwCode: 'DOHC 16V',
      category: 'Timing & Valvetrain',
      cameraPos: [3.5, 3.5, 3.8],
      targetPos: [0, 1.95, 0],
      pinPos: [0.55, 2.08, 0.52],
      explodedOffset: [0, 1.35, 0],
      summary:
        'Dual overhead camshafts (one intake, one exhaust) actuating 16 valves (4 per cylinder) via low-friction roller rocker followers and hydraulic lash adjusters.',
      howItWorks:
        'Spinning at half crankshaft speed, the intake cam lobes open two intake valves per cylinder during the downward intake stroke, while the exhaust cam opens two exhaust valves on the upward exhaust stroke. Hydraulic lifters automatically maintain zero valve clearance.',
      failureSymptoms: [
        'Continuous top-end ticking from a bled-down or clogged hydraulic valve lifter',
        'Camshaft position sensor (G40) implausible signal if intake timing drifts',
        'Loss of high-rpm breathing or misfire if a roller follower wears or jumps off',
      ],
      maintenanceNote:
        'Intake camshaft includes variable cam timing actuator on BTS variants—sludged oil slows vane response. Check G40 Hall sensor signal and oil pressure if P0011/P0016 appears.',
      obdCodes: ['P0011', 'P0340', 'P0341'],
    },
    {
      id: 'ignition-coils',
      name: 'Coil-on-Plug Ignition Coils (4x)',
      shortLabel: 'Ignition coils',
      vwCode: 'N70 / N127 / N291 / N292',
      category: 'Ignition',
      cameraPos: [2.6, 4.0, 3.4],
      targetPos: [-0.2, 2.35, 0],
      pinPos: [-1.65, 2.78, 0],
      explodedOffset: [0, 2.25, 0],
      summary:
        'Four individual pencil-style ignition coil packs mounted directly over the center of each cylinder, firing spark plugs sequentially in 1-3-4-2 order.',
      howItWorks:
        'The Simos/Bosch ECU triggers each coil’s primary driver milliseconds before piston Top Dead Center (TDC) on the compression stroke, stepping 12V up to 25,000+ V across the spark plug gap to ignite the compressed air-fuel charge.',
      failureSymptoms: [
        'Sudden heavy vibration, flashing Check Engine Light, and loss of power under acceleration',
        'Cylinder-specific misfire codes (P0301–P0304); swapping coil to another cylinder moves the fault',
        'Brittle wiring harness insulation near the top loom causing intermittent misfire',
      ],
      maintenanceNote:
        'OEM plugs: NGK ZFR6T-11G (or Bosch equivalent), torque to 25 Nm cleanly in a cool aluminum head. Always pull coil packs straight up using a VW coil puller tool to avoid cracking the top cap.',
      obdCodes: ['P0300', 'P0301', 'P0302', 'P0303', 'P0304'],
    },
    {
      id: 'intake-manifold',
      name: 'Composite Intake Manifold & Plenum',
      shortLabel: 'Intake manifold',
      vwCode: '03C 129',
      category: 'Air & Exhaust',
      cameraPos: [3.2, 2.3, 5.2],
      targetPos: [0, 1.35, 1.1],
      pinPos: [0, 1.58, 1.62],
      explodedOffset: [0, 0.35, 1.85],
      summary:
        'Glass-fiber-reinforced polyamide intake plenum with four tuned-length curved runners channeling metered air from the J338 electronic throttle body into each intake port.',
      howItWorks:
        'Smooth molded runners balance cylinder-to-cylinder airflow and boost low-end torque via pressure wave tuning. Houses the combined MAP/Intake Air Temp sensor (G71/G42) and vacuum tap for the brake booster and EVAP purge valve.',
      failureSymptoms: [
        'High or surging idle caused by hardened O-ring gaskets at the cylinder head flange',
        'Delayed throttle response and rough idle from carbon buildup around the J338 throttle plate',
        'Hissing vacuum leak from split brake-booster or PCV breather hoses',
      ],
      maintenanceNote:
        'Clean the J338 throttle body bore carefully with throttle cleaner and perform a Basic Settings adaptation (VCDS Group 060) after disconnecting or cleaning so idle trims reset cleanly.',
      obdCodes: ['P0171', 'P0106', 'P0507', 'P0121'],
    },
    {
      id: 'exhaust-manifold',
      name: 'Tubular Exhaust Manifold & Pre-Cat Collector',
      shortLabel: 'Exhaust header',
      vwCode: '03C 253 / G39',
      category: 'Air & Exhaust',
      cameraPos: [3.2, 2.0, -5.2],
      targetPos: [0, 0.95, -1.0],
      pinPos: [0, 1.05, -1.55],
      explodedOffset: [0, -0.1, -1.85],
      summary:
        'Four-into-one stainless steel exhaust header integrated with a close-coupled catalytic converter and upstream oxygen sensor (G39) to light off emissions rapidly.',
      howItWorks:
        'Scavenges hot combustion gases out of all four exhaust ports into a single collector. The upstream Lambda probe (G39) measures exhaust oxygen content in real time so the ECU trims fuel injection to stoichiometric lambda 1.0.',
      failureSymptoms: [
        'Ticking exhaust leak when cold from warped flange, cracked weld, or blown manifold gasket',
        'Rotten-egg smell, sluggish top-end pull, or P0420 efficiency fault if the pre-cat core degrades',
        'High fuel consumption and rich/lean trim errors from a sluggish G39 oxygen sensor',
      ],
      maintenanceNote:
        'Apply high-temp copper anti-seize only to the outer threads (never the sensor tip) when replacing G39. Inspect the underbody flex joint for soot marks if cabin fumes or exhaust boom appear.',
      obdCodes: ['P0420', 'P0130', 'P0135', 'P0141'],
    },
  ],
};
