import type { ModuleId, ServiceProcedure } from '@/types/polo';

export const SERVICE_PROCEDURES: ServiceProcedure[] = [
  {
    id: 'polo-09g-atf-refill',
    vehicleId: 'vw-polo-9n3',
    moduleId: 'gearbox-09g',
    title: 'VW Polo 9N3 09G Gearbox Oil Refill & 35–45°C Level Check',
    shortTitle: 'Polo 09G ATF Refill',
    difficulty: 'Intermediate',
    duration: '60 – 90 mins',
    estimatedUgx: 'UGX 180,000 – 260,000 (4L JWS 3309 + crush washer)',
    fluidOrPartSpec: 'VW G 055 025 A2 / Toyota Type T-IV / Mobil ATF 3309 (3.5 – 4.0L)',
    kisekkaCounterName:
      'Original Toyota T-IV or Mobil 3309 (NEVER red Dexron II/III!)',
    hasInteractive3DSim: true,
    simType: 'polo-09g',
    neverFillTraps: [
      {
        name: 'Bellhousing Flywheel Inspection Window ("Hole with visible moving gears")',
        looksLike:
          'Top bellhousing opening (black/green rubber plug) where toothed starter ring gear is visible spinning.',
        consequence:
          'DRY BELLHOUSING! Zero oil enters the gearbox — floods the starter & flexplate on automatics, and instantly destroys the dry clutch disc on manuals!',
      },
      {
        name: 'Unmarked Plain Bolt on Top of Manual 02T Housing',
        looksLike:
          'Hex/Torx case bolt sitting near the shift tower on 5-speed manual Polos.',
        consequence:
          'Internal reverse gear pivot bolt! Unscrewing it lets the reverse idler shaft drop inside the gearbox casing.',
      },
    ],
    fillMethods: [
      {
        id: '09g-top-shortcut',
        label: 'Top-Fill Shortcut (No Pump)',
        badge: 'EASIEST FOR 09G',
        difficulty: 'Easy Shortcut',
        needsBottomPump: false,
        simMode: 'top',
        summary:
          'Skip the M10×1.0 bottom fill adapter completely! Drain into a measured jug and gravity-funnel the exact same volume of JWS 3309 down the top breather vent tube (or clean G38 speed sensor port).',
        entryPort:
          'Black plastic top breather cap (under battery tray / airbox) OR top G38/G68 speed sensor hole (1× 10mm bolt — wipe spotless first!)',
        caveat:
          'Safe as long as the gearbox was not already leaking low. If you suspect a prior leak, pour 3.5L from the top and do one quick 2-min 35–45°C drip check at the bottom 5mm plug with engine idling in Park.',
        steps: [
          'Drain old ATF from bottom 5mm plug + green standpipe into a marked measuring jug (usually 3.0 – 3.3L).',
          'Reinstall green standpipe (2 Nm) and outer 5mm plug with new crush washer (27 Nm).',
          'Pop off the black plastic top breather cap beneath the airbox/battery tray (or remove the spotless G38 sensor held by one 10mm bolt).',
          'Insert a clean narrow funnel and slowly pour the exact volume drained of fresh VW G 055 025 / Toyota Type T-IV.',
          'Refit breather cap / sensor, start engine, cycle P→R→N→D→P, and optionally verify 35–45°C bottom drip if prior level was unknown.',
        ],
      },
      {
        id: '09g-bottom-oem',
        label: 'Factory Bottom Pump (OEM)',
        badge: 'EXACT LEVEL',
        difficulty: 'Factory OEM',
        needsBottomPump: true,
        simMode: 'bottom',
        summary:
          'Official VW VAS 6262 method — pump 3.5–4.0L upward through the bottom M10×1.0 drain port (with green standpipe installed), then verify exact overflow drip at 35°C–45°C idling in Park.',
        entryPort:
          'Bottom sump 5mm Hex drain hole threaded with M10×1.0 brass fill adapter.',
        steps: [
          'Level Polo on 4 stands, drain outer 5mm plug + inner green standpipe (~3.2L total).',
          'Screw green standpipe back in gently (2 Nm) — NEVER forget it!',
          'Thread M10×1.0 adapter into drain hole and pump 3.5–4.0L cherry-red JWS 3309 upward.',
          'Start engine, cycle P→R→N→D→P, monitor G93 = 35°C–45°C, open drain plug WITH ENGINE RUNNING until steady drip, then torque to 27 Nm.',
        ],
      },
      {
        id: '02t-manual-shortcut',
        label: '5-Speed Manual (02T)',
        badge: '15 MIN · NO HEAT CHECK',
        difficulty: 'Manual Gearbox',
        needsBottomPump: false,
        simMode: 'manual',
        summary:
          'Manual Polo 9N3s have NO standpipe and NO 40°C engine-running check. Fill either through the 17mm Hex side fill plug OR gravity-funnel via the top Reverse Light Switch.',
        entryPort:
          'Side 17mm Hex fill plug OR top 22mm Reverse Light Switch (F4 — has 2-pin electrical plug).',
        caveat:
          'NEVER unscrew plain unlabeled top case bolts and NEVER pour oil into the bellhousing flywheel window!',
        steps: [
          'Crack the 17mm Hex side fill plug open first (or unplug & unscrew the 22mm Reverse Light Switch on top).',
          'Remove bottom 17mm Hex drain plug, drain completely, and torque drain plug back to 30 Nm.',
          'Pour exactly 1.9L – 2.0L of VW G 052 512 A2 / 75W (GL-4) synthetic gear oil until it just trickles out the side 17mm hole.',
          'Reinstall fill plug (30 Nm) or Reverse Light Switch (20 Nm) & reconnect 2-pin plug.',
        ],
      },
    ],
    manualVariantNote: {
      title: 'Have a 5-Speed Manual Polo 9N3 (02T Gearbox)?',
      summary:
        'Manual 02T gearboxes are simpler — no standpipe and no 40°C engine-running check! Always crack the side FILL plug open BEFORE removing the bottom drain plug.',
      specs: [
        'Tool: 17mm Hex (Allen) socket for both bottom Drain and front/side Fill plugs',
        'Fluid: 1.9L – 2.0L of VW G 052 512 A2 / 75W (GL-4) synthetic gear oil',
        'Level Rule: Car level, engine OFF — fill into side hole until oil just trickles out, torque both plugs to 30 Nm',
      ],
    },
    tools: [
      {
        name: '5mm Hex (Allen) Bit & Torque Wrench',
        spec: 'Drain plug torque: 27 Nm · Standpipe: 2 Nm (hand-snug)',
        ugandaNote: 'Use a crisp 5mm hex so you never round out the plug',
      },
      {
        name: 'M10×1.0 Bottom-Fill Adapter + Hand Pump',
        spec: 'VW VAS 6262 equivalent adapter hose',
        ugandaNote: 'Can also use a clean garden sprayer bottle with M10×1.0 brass barb',
      },
      {
        name: '4 Jack Stands + Spirit Level',
        spec: 'Vehicle MUST sit dead level front-to-back & side-to-side',
        ugandaNote: 'Never jack only the front — tilting gives a false standpipe level',
      },
      {
        name: 'VCDS / OBD-II Live Scanner',
        spec: 'Read Gearbox Module 02 → Group 006 (G93 ATF Temp)',
        ugandaNote: 'Target window is strictly 35°C – 45°C while engine idles in Park',
      },
    ],
    steps: [
      {
        step: 1,
        title: 'Park Dead Level & Warm Slightly (Engine OFF)',
        action:
          'Raise the Polo 9N3 evenly on 4 jack stands (or a 4-post lift) and verify the sump pan is dead level. Switch the engine OFF and confirm ATF is below 40°C so you do not burn your hands.',
        torqueOrSpec: 'Car level ±1° · Engine OFF',
        focusPartId: 'bellhousing-case',
        simPreset: {
          drainPlugOpen: false,
          standpipeInstalled: true,
          fillHoseConnected: false,
          engineRunning: false,
          gearPosition: 'P',
          atfTempC: 28,
          selectedFluid: 'jws3309',
          fluidLiters: 3.1,
          fluidFreshness: 'old',
        },
      },
      {
        step: 2,
        title: 'Remove Outer 5mm Drain Plug (First ~1.0L Drains)',
        action:
          'Place a clean drain pan underneath and unscrew the outer 5mm Hex drain plug on the bottom of the black stamped steel sump. Only about 0.8–1.0L of dark old ATF will come out — this is normal because the internal plastic standpipe holds the rest back.',
        torqueOrSpec: '5mm Hex · Replace aluminum crush washer',
        focusPartId: 'bellhousing-case',
        simPreset: {
          drainPlugOpen: true,
          standpipeInstalled: true,
          fillHoseConnected: false,
          engineRunning: false,
          gearPosition: 'P',
          atfTempC: 28,
          selectedFluid: 'jws3309',
          fluidLiters: 2.1,
          fluidFreshness: 'old',
        },
      },
      {
        step: 3,
        title: 'Unscrew Inner Green Plastic Standpipe (~2.2L More Drains)',
        action:
          'Reach straight UP inside the same drain hole with the 5mm Hex key and unscrew the threaded green/black plastic level standpipe. Another ~2.0–2.3L of old fluid will gush out (total drained ≈ 3.0–3.5L; torque converter retains ~3.5L).',
        warning:
          'Do NOT drop or lose the plastic standpipe — without it, the gearbox cannot hold fluid height!',
        torqueOrSpec: '5mm Hex up inside drain port',
        focusPartId: 'bellhousing-case',
        simPreset: {
          drainPlugOpen: true,
          standpipeInstalled: false,
          fillHoseConnected: false,
          engineRunning: false,
          gearPosition: 'P',
          atfTempC: 28,
          selectedFluid: 'jws3309',
          fluidLiters: 0.2,
          fluidFreshness: 'old',
        },
      },
      {
        step: 4,
        title: 'Reinstall Plastic Standpipe Hand-Snug (CRITICAL!)',
        action:
          'Optional: drop the 8× 10mm pan bolts (7 Nm) to clean the sump magnets and fit a new mesh strainer + gasket. Then screw the green plastic standpipe BACK UP inside the drain hole until gently snug (2 Nm).',
        warning:
          'Never over-tighten the plastic standpipe (2 Nm max) — cracking it ruins the level height.',
        torqueOrSpec: 'Standpipe: 2 Nm · Pan bolts: 7 Nm',
        focusPartId: 'valve-body',
        simPreset: {
          drainPlugOpen: true,
          standpipeInstalled: true,
          fillHoseConnected: false,
          engineRunning: false,
          gearPosition: 'P',
          atfTempC: 26,
          selectedFluid: 'jws3309',
          fluidLiters: 0.2,
          fluidFreshness: 'fresh',
        },
      },
      {
        step: 5,
        title: 'Attach M10×1.0 Adapter & Pump 3.5–4.0L JWS 3309 Upward',
        action:
          'Thread the M10×1.0 fill adapter into the drain hole (below the reinstalled standpipe) and pump 3.5 to 4.0 liters of fresh VW G 055 025 A2 / Toyota Type T-IV (JWS 3309) upward into the pan so it intentionally overfills slightly above the standpipe rim.',
        warning:
          'NEVER use Dexron II/III or CVT fluid — only JWS 3309 / Toyota T-IV / VW G 055 025 A2.',
        torqueOrSpec: '3.5 – 4.0L JWS 3309 (cherry red)',
        focusPartId: 'bellhousing-case',
        simPreset: {
          drainPlugOpen: true,
          standpipeInstalled: true,
          fillHoseConnected: true,
          engineRunning: false,
          gearPosition: 'P',
          atfTempC: 26,
          selectedFluid: 'jws3309',
          fluidLiters: 3.9,
          fluidFreshness: 'fresh',
        },
      },
      {
        step: 6,
        title: 'Close Plug, Start Engine & Cycle P → R → N → D → P',
        action:
          'Quickly remove the fill adapter and thread the drain plug in finger-tight. Start the 1.6L BTS engine, keep your foot firm on the brake, and slowly shift P → R → N → D → R → P pausing 3 seconds in each gear to fill the torque converter and valve body galleries.',
        torqueOrSpec: 'Engine IDLING in Park (P) · Foot on brake',
        focusPartId: 'torque-converter',
        simPreset: {
          drainPlugOpen: false,
          standpipeInstalled: true,
          fillHoseConnected: false,
          engineRunning: true,
          gearPosition: 'D',
          atfTempC: 34,
          selectedFluid: 'jws3309',
          fluidLiters: 3.7,
          fluidFreshness: 'fresh',
        },
      },
      {
        step: 7,
        title: 'At 35°C – 45°C (Engine Running in P!), Open Drain Plug to Set Level',
        action:
          'Watch VCDS Group 006 (G93 ATF temp). As soon as fluid sits between 35°C and 45°C — WITH THE ENGINE STILL IDLING IN PARK — remove the outer 5mm drain plug. Excess fluid pours down the center of the standpipe until it slows to a thin, broken drip.',
        warning:
          'NEVER shut the engine off while the drain plug is open! Turning the engine off drops ~1.4L out of the torque converter and causes fatal underfill.',
        torqueOrSpec: '35°C – 45°C · Engine RUNNING in Park',
        focusPartId: 'bellhousing-case',
        simPreset: {
          drainPlugOpen: true,
          standpipeInstalled: true,
          fillHoseConnected: false,
          engineRunning: true,
          gearPosition: 'P',
          atfTempC: 40,
          selectedFluid: 'jws3309',
          fluidLiters: 3.2,
          fluidFreshness: 'fresh',
        },
      },
      {
        step: 8,
        title: 'Torque Drain Plug to 27 Nm & Road-Test',
        action:
          'As soon as the stream breaks into steady droplets at 35°C–45°C, install the outer 5mm drain plug with a NEW crush washer and torque to 27 Nm BEFORE turning the engine off. Wipe the pan dry, lower the Polo, and test smooth 1–6 upshifts.',
        torqueOrSpec: 'Drain plug: 27 Nm · New crush washer',
        focusPartId: 'bellhousing-case',
        simPreset: {
          drainPlugOpen: false,
          standpipeInstalled: true,
          fillHoseConnected: false,
          engineRunning: true,
          gearPosition: 'P',
          atfTempC: 41,
          selectedFluid: 'jws3309',
          fluidLiters: 3.2,
          fluidFreshness: 'fresh',
        },
      },
    ],
  },
  {
    id: 'polo-ehps-fluid-flush',
    vehicleId: 'vw-polo-9n3',
    moduleId: 'steering-suspension',
    title: 'VW Polo 9N3 TRW EHPS Power Steering Green Fluid Flush',
    shortTitle: 'Polo Green PS Flush',
    difficulty: 'Beginner',
    duration: '35 mins',
    estimatedUgx: 'UGX 65,000 – 95,000 (1L VW G 004 000 M2 / Febi 06161)',
    fluidOrPartSpec: 'VW G 004 000 M2 / Pentosin CHF 11S / Febi 06161 (GREEN)',
    kisekkaCounterName: 'Green hydraulic steering oil (CHF 11S / Febi 06161 — NEVER red ATF)',
    tools: [
      { name: 'Turkey Baster / 100ml Syringe', spec: 'Extract old fluid from green-cap reservoir beneath battery' },
      { name: '10mm & 13mm Socket', spec: 'Loosen battery tray if more hand access is needed' },
      { name: '2× Jack Stands', spec: 'Lift both front wheels off the ground for lock-to-lock bleeding' },
    ],
    steps: [
      {
        step: 1,
        title: 'Locate the Green-Cap TRW Reservoir Under the Battery',
        action:
          'On RHD Polo 9N3s, the electro-hydraulic pump sits down under the left-front headlight/battery tray. Wipe all Kampala dust off the green cap before opening.',
        focusPartId: 'ehps-pump',
      },
      {
        step: 2,
        title: 'Check Dipstick Color & Extract Old Fluid',
        action:
          'Check if a previous mechanic poured red ATF inside. Use a clean syringe to suck out all old fluid from the reservoir.',
        warning: 'If red ATF was used, repeat the draw-and-refill cycle 3 times to purge it completely.',
        focusPartId: 'ehps-pump',
      },
      {
        step: 3,
        title: 'Refill with Fresh Green G 004 000 M2 & Bleed Lock-to-Lock',
        action:
          'Fill to the MAX mark on the green dipstick. With front wheels raised and engine idling, turn the steering wheel slowly full-left to full-right 10 times (do not hold against the stop for >3 seconds), then top up to MAX.',
        torqueOrSpec: 'Capacity ~0.8L · Check cold MIN/MAX lines',
        focusPartId: 'steering-rack',
      },
    ],
  },
  {
    id: 'fielder-cvt-fe-refill',
    vehicleId: 'toyota-corolla-fielder',
    moduleId: 'fielder-super-cvti',
    title: 'Toyota Fielder / Vitz Super CVT-i (K311/K313) CVT-FE Refill',
    shortTitle: 'Fielder CVT-FE Service',
    difficulty: 'Intermediate',
    duration: '60 mins',
    estimatedUgx: 'UGX 190,000 – 270,000 (4L Toyota Genuine CVT-FE)',
    fluidOrPartSpec: 'Toyota Genuine CVT Fluid FE (or TC on pre-2012 K310) — 3.5–4.0L',
    kisekkaCounterName: 'Toyota CVT Fluid FE tin (4L silver/blue tin — NEVER red ATF)',
    hasInteractive3DSim: true,
    simType: 'fielder-cvt',
    neverFillTraps: [
      {
        name: 'Red Toyota Type T-IV / Dexron ATF Instead of CVT-FE',
        looksLike: 'Standard red automatic transmission fluid sold at roadside stations.',
        consequence:
          'CVT push-belts require high metal-to-metal traction friction. Red ATF makes the 42-element steel belt slip & shudder at 30 km/h within 1 week!',
      },
    ],
    tools: [
      { name: '6mm Hex Bit & 24mm Fill Plug Socket', spec: '6mm bottom drain + inner plastic overflow tube; 24mm side fill plug' },
      { name: 'OBD-II / Techstream Scanner', spec: 'Monitor CVT Fluid Temp 35°C – 45°C (or OBD pins 4 & 13 check mode)' },
      { name: '4 Jack Stands + Funnel Hose', spec: 'Car must be dead level; gravity fill through 24mm side port' },
    ],
    steps: [
      {
        step: 1,
        title: 'Crack the 24mm Side Fill Plug BEFORE Draining',
        action:
          'Remove the left front wheel splash shield and loosen the 24mm "FE" or "TC" stamped side fill plug first so you never drain a gearbox you cannot refill.',
        focusPartId: 'cvt-primary-pulley',
      },
      {
        step: 2,
        title: 'Drain Pan & Unscrew 6mm Internal Overflow Tube',
        action:
          'Remove the 6mm bottom drain plug, then reach up with the 6mm hex to unscrew the internal plastic level tube so ~3.5L drains cleanly. Reinstall the plastic tube hand-snug afterward.',
        warning: 'Never mix red ATF into a Toyota Super CVT-i — belt slip starts within 1 week.',
        focusPartId: 'cvt-steel-belt',
      },
      {
        step: 3,
        title: 'Fill 4.0L CVT-FE, Idle in Park & Level-Check at 35–45°C',
        action:
          'Pour ~4.0L of Toyota CVT-FE through the side 24mm port, reinstall fill plug, start engine, cycle P-R-N-D-S-B, and at 35°C–45°C (engine idling in P) open the 6mm bottom plug until the overflow slows to a thin trickle. Torque plug to 40 Nm.',
        torqueOrSpec: '35°C – 45°C · Engine running in Park · Drain plug 40 Nm',
        focusPartId: 'cvt-valve-body',
      },
    ],
  },
  {
    id: 'aqua-hv-fan-cleaning',
    vehicleId: 'toyota-aqua-hybrid',
    moduleId: 'aqua-hv-battery-inverter',
    title: 'Toyota Aqua / Fielder Hybrid Rear-Seat HV Battery Fan Cleaning',
    shortTitle: 'Aqua HV Fan Clean',
    difficulty: 'Beginner',
    duration: '30 mins',
    estimatedUgx: 'UGX 0 – 25,000 (DIY preventive job saving UGX 2.5M battery!)',
    fluidOrPartSpec: 'Soft brush, vacuum/compressed air + optional mesh dust filter',
    kisekkaCounterName: 'Hybrid battery fan clean (every 20,000 km on Kampala dust)',
    tools: [
      { name: 'Trim Clip Pry Tool & 10mm Socket', spec: 'Remove lower rear-seat plastic vent grille & fan duct' },
      { name: 'Soft Paintbrush & Vacuum', spec: 'Never spray water or wet cleaners onto the HV blower motor' },
    ],
    steps: [
      {
        step: 1,
        title: 'Power Car Fully OFF & Remove Key FOB 3 Meters Away',
        action:
          'Confirm READY light is OFF and keep the smart key away from the car. You do NOT need to touch any orange HV cables for routine fan cleaning.',
        warning: 'Never touch orange HV cables without Class 0 (1,000V) gloves & pulling the orange Service Plug.',
        focusPartId: 'hv-service-plug',
      },
      {
        step: 2,
        title: 'Unclip Under-Seat Intake Grille (Left Rear Seat Base)',
        action:
          'Pop the plastic push-clips holding the cooling intake vent below the rear seat cushion. Inspect the mesh — Kampala red dust and carpet lint commonly seal it 90% shut.',
        focusPartId: 'hv-cooling-blower',
      },
      {
        step: 3,
        title: 'Brush Squirrel-Cage Blower Blades & Verify Airflow',
        action:
          'Gently brush caked red dust off every curved blade of the cooling fan while vacuuming it away. Reassemble the grille and verify cool cabin air flows smoothly in READY mode.',
        torqueOrSpec: 'Repeat every 20,000 km in Uganda',
        focusPartId: 'hv-nimh-pack',
      },
    ],
  },
  {
    id: 'prado-1kd-injector-strainer',
    vehicleId: 'toyota-land-cruiser-prado',
    moduleId: 'prado-1kd-diesel',
    title: 'Toyota Prado 1KD-FTV Oil Pickup Strainer & Injector Seal Check',
    shortTitle: 'Prado 1KD Strainer Check',
    difficulty: 'Advanced',
    duration: '45 – 90 mins',
    estimatedUgx: 'UGX 80,000 – 140,000 (Updated OEM copper washers + FIPG)',
    fluidOrPartSpec: '4× OEM Toyota Updated Copper Injector Seats + 10W-30/5W-30 C2/CF-4',
    kisekkaCounterName: 'Original Toyota 1KD copper injector washers (never reuse old ones!)',
    tools: [
      { name: 'Techstream / OBD-II Diesel Scanner', spec: 'Read Cylinder 1–4 Injector Feedback (must be within ±3.0 mm³/st)' },
      { name: 'Borescope Camera (or 10mm Sump Drop)', spec: 'Inspect oil pickup mesh through drain hole during every oil change' },
    ],
    steps: [
      {
        step: 1,
        title: 'Check Live Injector Feedback Values Cold & Hot',
        action:
          'Connect scanner and log Injection Feedback values at idle (A/C off). Any cylinder reading beyond ±3.0 mm³/st or loud morning diesel knock signals injector wear or blow-by.',
        focusPartId: 'kd-common-rail',
      },
      {
        step: 2,
        title: 'Inspect Sump Oil Pickup Strainer Every Oil Change',
        action:
          'During an engine oil drain, slide an inspection camera up through the sump drain hole (or drop the lower pan) to confirm zero black carbon flakes are clogging the oil pickup mesh.',
        warning: 'A 70% clogged strainer starves the big-end bearings and seizes the 1KD-FTV engine!',
        focusPartId: 'kd-iron-block',
      },
      {
        step: 3,
        title: 'Replace Leaking Copper Injector Washers & Clean Seats',
        action:
          'If blow-by smoke vents from the oil filler cap at idle, pull the injectors, scrub the head seats spotless, fit updated OEM copper washers, and torque clamp bolts evenly to 24 Nm.',
        torqueOrSpec: 'Injector clamp bolts: 24 Nm · New fuel return seals',
        focusPartId: 'kd-common-rail',
      },
    ],
  },
  {
    id: 'subaru-lineartronic-plug-guide',
    vehicleId: 'subaru-forester-fb20',
    moduleId: 'subaru-symmetrical-awd',
    title: 'Subaru Forester Lineartronic CVTF-II vs. Front Diff Plug Guide',
    shortTitle: 'Subaru CVT vs Diff Plugs',
    difficulty: 'Intermediate',
    duration: '60 mins',
    estimatedUgx: 'UGX 240,000 – 340,000 (5L Subaru CVTF-II + 1.4L 75W-90)',
    fluidOrPartSpec: 'Subaru Genuine CVTF-II (Green) + Separate 75W-90 GL-5 Front Diff',
    kisekkaCounterName: 'Subaru CVTF-II (Green) — Separate from 75W-90 front diff gear oil!',
    hasInteractive3DSim: true,
    simType: 'subaru-awd',
    neverFillTraps: [
      {
        name: 'Forward Torx T70 Front Differential Drain Plug',
        looksLike: 'Large T70 star-bit drain plug right forward of the black CVT pan.',
        consequence:
          'Draining T70 empties the 75W-90 front differential! If you refill the CVT thinking you drained it, the dry front diff seizes within 5 km!',
      },
    ],
    tools: [
      { name: '8mm Hex Bit (CVT Sump & Fill)', spec: 'CVT pan drain & rear-side fill plug' },
      { name: 'Torx T70 Socket (Front Diff ONLY!)', spec: 'Front differential drain plug sits forward of the CVT pan' },
    ],
    steps: [
      {
        step: 1,
        title: 'NEVER Confuse the Torx T70 Front Diff Plug with the CVT Drain!',
        action:
          'Identify both compartments BEFORE loosening anything: the forward housing with the huge Torx T70 plug is the 75W-90 Front Differential. The rear black rectangular pan with the 8mm Hex is the Lineartronic CVT sump.',
        warning: 'Draining the T70 diff and refilling the CVT destroys the front differential in 5 km!',
        focusPartId: 'sub-front-equal-axles',
      },
      {
        step: 2,
        title: 'Crack Side 8mm CVT Fill Plug, Then Drain & Pump 5L CVTF-II',
        action:
          'Loosen the 8mm side fill plug first, drain the black CVT sump (~4.5–5.0L), replace the crush washer, and pump genuine green Subaru CVTF-II until it trickles out.',
        focusPartId: 'sub-lineartronic-chain',
      },
      {
        step: 3,
        title: 'Idle in Park, Cycle Gears & Verify Level at 35°C – 45°C',
        action:
          'Start engine, cycle P-R-N-D, warm CVT fluid to 35°C–45°C via OBD scanner, and top up through the side 8mm port with engine running until it drips steadily. Torque to 34 Nm.',
        torqueOrSpec: '35°C – 45°C · Engine running in Park · 34 Nm',
        focusPartId: 'sub-center-transfer',
      },
    ],
  },
  {
    id: 'mazda-atf-fz-istop-reset',
    vehicleId: 'mazda-cx5-skyactiv',
    moduleId: 'mazda-skyactiv-drive',
    title: 'Mazda CX-5 SKYACTIV-Drive Blue ATF FZ Refill & i-Stop BMS Check',
    shortTitle: 'Mazda ATF FZ & i-Stop',
    difficulty: 'Intermediate',
    duration: '50 mins',
    estimatedUgx: 'UGX 220,000 – 310,000 (4L Mazda Genuine Blue ATF FZ)',
    fluidOrPartSpec: 'Mazda Genuine ATF FZ (BLUE) — 3.5 – 4.0L drain-and-fill',
    kisekkaCounterName: 'Mazda ATF FZ (Blue bottle — NEVER red M-V or Dexron!)',
    tools: [
      { name: '8mm Hex Bit & 10mm Socket', spec: '8mm bottom sump drain plug + 10mm bolt securing the hidden dipstick' },
      { name: 'OBD-II Scanner (FORScan / Autel)', spec: 'Verify ATF Temp = 50°C for dipstick reading + i-Stop BMS reset' },
    ],
    steps: [
      {
        step: 1,
        title: 'Locate the Bolted Hidden Dipstick Beneath the Airbox',
        action:
          'Unlike VW 09G, Mazda SKYACTIV-Drive actually has a short black dipstick bolted with a 10mm bolt down below the engine air filter housing! Unbolt it first to confirm access.',
        focusPartId: 'maz-mechatronic-tcm',
      },
      {
        step: 2,
        title: 'Drain Sump (~3.5L) & Refill with Blue Mazda ATF FZ',
        action:
          'Remove the 8mm Hex bottom pan drain plug, measure the exact volume drained (~3.5L), fit a new crush washer (torque 35 Nm), and pour the exact same amount of fresh BLUE Mazda ATF FZ down the dipstick tube.',
        warning: 'Never use red ATF — it degrades the 89% full-range lock-up clutch and submerged TCM.',
        focusPartId: 'maz-lockup-tc',
      },
      {
        step: 3,
        title: 'Verify Dipstick Mark at 50°C (Engine Idling in Park)',
        action:
          'Warm the gearbox to 50°C on OBD scanner, cycle P-R-N-D, leave engine idling in Park, and confirm fluid sits right in the middle of the 50°C hash marks on the dipstick. Bolt dipstick back down.',
        torqueOrSpec: '50°C ATF temp · Engine idling in Park',
        focusPartId: 'maz-planetary-6at',
      },
    ],
  },
];

export function getServiceByModuleId(
  moduleId: ModuleId,
): ServiceProcedure | undefined {
  return SERVICE_PROCEDURES.find((s) => s.moduleId === moduleId);
}

export function getServicesByVehicleId(vehicleId: string): ServiceProcedure[] {
  return SERVICE_PROCEDURES.filter((s) => s.vehicleId === vehicleId);
}
