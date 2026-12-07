import type { PoloModule } from '@/types/polo';

export const gearbox09gModule: PoloModule = {
  id: 'gearbox-09g',
  title: '09G 6-Speed Automatic Transmission',
  shortTitle: '09G Gearbox',
  subtitle: 'Aisin TF-60SN • Torque Converter • JWS 3309',
  phase: 2,
  status: 'ready',
  difficulty: 'Advanced',
  description:
    'The 2006 Polo 9N3 1.6L BTS automatic uses VW’s transverse 09G gearbox (Aisin Warner TF-60SN). It pairs a lock-up torque converter with a compact Lepelletier planetary gearset, an 8-solenoid electro-hydraulic valve body, and a top-mounted ATF heat exchanger.',
  specs: [
    { label: 'Transmission', value: 'VW 09G (Aisin TF-60SN)' },
    { label: 'Ratios', value: '6 Forward + Reverse' },
    { label: 'ATF Spec', value: 'VW G 055 025 / JWS 3309' },
    { label: 'Level Check', value: '35°C–45°C (Running)' },
  ],
  defaultCameraPos: [5.6, 2.9, 6.2],
  defaultTargetPos: [0, 0.45, 0],
  parts: [
    {
      id: 'bellhousing-case',
      name: 'Cutaway Bellhousing, Case & Oil Pan',
      shortLabel: 'Bellhousing',
      vwCode: '09G / TF-60SN',
      category: 'Housing & Sump',
      cameraPos: [4.8, 2.5, 5.4],
      targetPos: [-0.3, 0.45, 0],
      pinPos: [-0.95, 1.48, 0.82],
      explodedOffset: [0, -0.45, 0],
      summary:
        'Die-cast aluminum bellhousing bolted directly to the 1.6L BTS block, main planetary gearcase, and stamped steel bottom ATF sump housing the internal overflow level standpipe.',
      howItWorks:
        'Seals the torque converter housing and forms the structural cradle for the planetary carrier, clutch packs, and valve body. Inside the bottom pan, a threaded plastic standpipe sets exact ATF fill height during the 35°C–45°C thermal expansion check.',
      failureSymptoms: [
        'Red/brown ATF weeping from the stamped oil pan gasket seam or front axle output seals',
        'Stripped aluminum pan drain/fill threads from over-torquing (spec is 27 Nm on level plug)',
        'Water ingress or corroded electrical 8-pin/14-pin pass-through seals causing harness wicking',
      ],
      maintenanceNote:
        'Replace the sump pan gasket and internal strainer filter every 60,000 km during a pan-drop ATF service. Check the green/black overflow standpipe tube length if someone previously serviced the pan.',
      obdCodes: ['P0705', 'P0706', '00293'],
    },
    {
      id: 'torque-converter',
      name: 'Torque Converter (Impeller, Turbine & Stator)',
      shortLabel: 'Torque converter',
      vwCode: '09G 323',
      category: 'Torque Coupling',
      cameraPos: [-5.2, 1.9, 3.8],
      targetPos: [-2.05, 0.55, 0],
      pinPos: [-2.05, 1.42, 0.15],
      explodedOffset: [-1.55, 0, 0],
      summary:
        'Fluid coupling bolted to the BTS flexplate with an engine-driven impeller, bladed turbine connected to the transmission input shaft, central one-way stator, and lock-up clutch (TCC).',
      howItWorks:
        'At launch, the impeller slings ATF outward into the turbine while the stator redirects returning fluid to multiply engine torque up to ~2.1:1. Once cruising in 3rd–6th gear, the J217 TCM pulses solenoid N91 to clamp the internal lock-up clutch, eliminating fluid slip and heat.',
      failureSymptoms: [
        'Noticeable RPM hunting or washboard shudder at 60–80 km/h under light throttle',
        'Delayed forward/reverse engagement when cold or hot due to converter drainback/seal wear',
        'Overheating ATF and poor highway fuel economy if the TCC lock-up clutch fails to apply',
      ],
      maintenanceNote:
        'Keep the TCC lock-up circuit healthy with clean JWS 3309 ATF. When removing the transmission, always unbolt the converter from the flexplate through the starter window and seat it fully onto both pump splines before mating.',
      obdCodes: ['P0741', 'P0740', '00297'],
    },
    {
      id: 'planetary-gearset',
      name: 'Lepelletier 6-Speed Planetary Gearset',
      shortLabel: 'Planetary gears',
      vwCode: 'Sun / Planets / Ring',
      category: 'Gear Train',
      cameraPos: [2.8, 2.2, 4.2],
      targetPos: [0.15, 0.55, 0],
      pinPos: [0.15, 1.32, 0.25],
      explodedOffset: [0, 0.95, 0],
      summary:
        'Compact Aisin Lepelletier planetary assembly combining a central sun gear, four orbiting planet gears on a rotating carrier, and an internal-toothed ring gear to produce 6 forward speeds plus reverse.',
      howItWorks:
        'Multi-plate clutches (K1, K2, K3) and brake bands/packs (B1, B2) selectively hold or drive the sun gear, carrier, and ring gear. Locking different members steps the output ratio from 4.15:1 in 1st gear down to 0.69:1 overdrive in 6th.',
      failureSymptoms: [
        '2-3 or 3-4 RPM flare (engine revs spike between gears) when clutch friction material wears',
        'Metallic planetary whine on deceleration or coasting in low gears',
        'Slipping under hard acceleration accompanied by burnt, dark-brown ATF odor',
      ],
      maintenanceNote:
        'The 09G uses a delicate K1/K2/B1 clutch engagement overlap controlled by valve body pressures—never ignore harsh shifts, as slamming clutches accelerates planetary bushing and sprag wear.',
      obdCodes: ['P0730', 'P0732', 'P0733', 'P0734'],
    },
    {
      id: 'valve-body',
      name: 'Electro-Hydraulic Valve Body & G93 Sensor',
      shortLabel: 'Valve body',
      vwCode: '09G 325 039',
      category: 'Hydraulic Control',
      cameraPos: [2.6, -0.4, 4.4],
      targetPos: [0.25, -0.28, 0.55],
      pinPos: [0.25, -0.35, 1.05],
      explodedOffset: [0, -1.45, 0.95],
      summary:
        'Precision-machined aluminum hydraulic control block mounted inside the sump/front cover containing spool valves, accumulators, steel separator plate, and the G93 ATF temperature sensor.',
      howItWorks:
        'Routes pressurized ATF from the pump through narrow cast labyrinths to apply and release clutches smoothly. The embedded G93 thermistor reports real-time fluid temperature to the J217 TCM to adjust shift timing and thermal protection.',
      failureSymptoms: [
        'Classic 9N3 / 09G symptom: harsh bang or jolt on 5-4 or 3-2 downshifts ONLY after warming up (>70°C)',
        'Delayed 2-3 flare when hot as worn aluminum spool bores leak line pressure as ATF thins out',
        'Erratic shift firmness or false overheat warnings if the G93 internal harness thermistor drifts',
      ],
      maintenanceNote:
        'Hot-only harsh shifting is the hallmark of worn valve body bores—fresh ATF alone rarely cures severe wear. Repair by installing a remanufactured valve body or Sonnax Zip/oversize pressure-regulator kit, followed by a TCM basic-setting drive cycle.',
      obdCodes: ['P0711', 'P0712', 'P0713', 'P0730'],
    },
    {
      id: 'shift-solenoids',
      name: 'Pressure Control & Shift Solenoids (8x)',
      shortLabel: 'Solenoids',
      vwCode: 'N88–N93 / N282–N283',
      category: 'Hydraulic Control',
      cameraPos: [2.3, 0.2, 4.1],
      targetPos: [0.25, -0.18, 0.95],
      pinPos: [0.3, -0.05, 1.48],
      explodedOffset: [0, -1.25, 1.95],
      summary:
        'Six linear PWM pressure-control solenoids (N90, N91, N92, N93, N282, N283) and two on/off shift solenoids (N88, N89) commanded by the J217 Transmission Control Module.',
      howItWorks:
        'N93 regulates main line pressure, N91 modulates torque converter lock-up, and N90/N92/N282/N283 individually feather K1/K2/K3/B1 clutch fill pressures so gear changes feel seamless. Each solenoid can be tested electrically at the 14-pin transmission plug.',
      failureSymptoms: [
        'Transmission stuck in 3rd-gear hydraulic limp mode (all PRNDS indicators lit solid on cluster)',
        'Harsh slam into Drive or Reverse when N93 main line pressure solenoid sticks high',
        'Intermittent solenoid open/short faults that appear once the gearbox reaches operating temp',
      ],
      maintenanceNote:
        'Bench/harness check at 20°C: linear PWM solenoids (N90–N93, N282–N283) should measure 5.0–5.6 Ω; on/off solenoids (N88, N89) measure 11–15 Ω. Clean metallic clutch fuzz off solenoid end screens during service.',
      obdCodes: ['P0753', 'P0758', 'P0763', 'P2714', '00264'],
    },
    {
      id: 'atf-cooler-loop',
      name: 'ATF Heat Exchanger & JWS 3309 Fluid Circuit',
      shortLabel: 'ATF cooler',
      vwCode: 'VW G 055 025',
      category: 'Cooling & Fluid',
      cameraPos: [-3.4, 3.2, 4.4],
      targetPos: [-0.35, 1.55, -0.15],
      pinPos: [-0.35, 1.88, -0.15],
      explodedOffset: [0, 1.35, -0.65],
      summary:
        'Top-mounted oil-to-water ATF heat exchanger circulating hot converter fluid alongside engine G12++ coolant to stabilize transmission temperature around 85°C–95°C.',
      howItWorks:
        'Engine coolant flows through stacked aluminum plates to warm cold ATF rapidly after startup and reject torque-converter heat in heavy city traffic. Hot ATF exits the converter/pump circuit, passes through the cooler core, and returns to lubricate the planetary gearset.',
      failureSymptoms: [
        'Dark burnt ATF or thermal limp mode in stop-and-go traffic from clogged cooler passages',
        'Pink "strawberry milkshake" emulsion in the sump/expansion tank if internal cooler plates corrode',
        'External coolant or ATF seepage from aged heat-exchanger O-ring seals',
      ],
      maintenanceNote:
        'CRITICAL 09G SERVICE SPEC: Use ONLY VW G 055 025 A2 / Mobil ATF 3309 (JWS 3309 / Toyota T-IV)—never Dexron VI or DSG fluid. Ignore "lifetime fill" claims: drain-and-fill ~3.3 L every 60,000 km (~7.0 L total). Set final level with engine idling in Park strictly between 35°C and 45°C via VCDS Block 006 (G93) until the standpipe slows to a thin drip.',
      obdCodes: ['P0218', 'P0711', '01192'],
    },
    {
      id: 'output-differential',
      name: 'Multi-Plate Clutch Drum & Final Drive Gear',
      shortLabel: 'Final drive',
      vwCode: '09G 409',
      category: 'Final Drive',
      cameraPos: [4.8, 1.8, 4.2],
      targetPos: [1.75, 0.55, 0],
      pinPos: [1.85, 0.95, 0.25],
      explodedOffset: [1.55, 0, 0],
      summary:
        'Rear multi-plate clutch drum pack (K1/K2) transferring planetary output torque through a helical transfer gearset into the open front differential and left/right CV axles.',
      howItWorks:
        'Hydraulic piston pressure compresses interleaved steel and friction discs inside the drum to lock planetary members, then drives the large helical final-drive ring gear. The G38 output speed sensor monitors drum/transfer speed so the TCM calculates slip and shift points.',
      failureSymptoms: [
        'Speedometer drop-out or erratic shift timing when the G38 output speed sensor fails',
        'Road-speed-dependent hum from worn differential carrier bearings',
        'ATF dripping from left or right drive-axle flange lip seals',
      ],
      maintenanceNote:
        'Verify both CV inner flange bolts and axle seals are dry during every oil change; low ATF from an unnoticed axle seal leak quickly starves the rear clutch drum and valve body.',
      obdCodes: ['P0722', 'P0720', '00297'],
    },
  ],
};
