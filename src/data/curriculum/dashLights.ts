import type { DashWarningLight } from '@/types/polo';

export const DASH_WARNING_LIGHTS: DashWarningLight[] = [
  // =========================================================================
  // ALL 11 VW POLO 9N3 DASHBOARD WARNING LIGHTS (FULL EPC-LEVEL TRIAGE DEPTH)
  // =========================================================================
  {
    id: 'polo-epc',
    vehicleId: 'vw-polo-9n3',
    code: 'EPC',
    name: 'Electronic Power Control (Drive-by-Wire / Throttle)',
    color: 'amber',
    urgency: 'DRIVE WITH CARE',
    whatItMeans:
      'The Magneti Marelli ECU has detected a fault in the electronic throttle, brake-pedal safety cut, ignition misfire, or engine-speed sensors and reduced engine power to protect the drivetrain.',
    canDriveNote:
      'Usually drivable at reduced speed to a safe spot or workshop. If the car will not rev past 2,000 RPM or stalls in traffic, pull over safely and scan with VCDS/OBD-II.',
    symptoms: [
      'Brake lights stuck ON or dead',
      'Won’t rev past 2,000 RPM (limp)',
      'Shakes / misfires on hills',
      'Idle hunts up & down',
      'Hard hot start / stalls',
      'EPC + ABS + Steering together',
    ],
    causes: [
      {
        rank: 1,
        title: 'Faulty Brake Light Switch (F / F47 Under Brake Pedal)',
        symptomTags: ['Brake lights stuck ON or dead', 'Won’t rev past 2,000 RPM (limp)'],
        likelihood: 'Very Common',
        diyTest:
          'Have someone look at your rear brake lights while you press and release the pedal. If all 3 brake lights stay permanently ON, never light up, or flicker, this switch is your #1 culprit!',
        fix: 'Replace the 4-pin twist-lock brake light switch above the brake pedal arm (twist 45° counter-clockwise to remove). No tools needed — takes 5 minutes.',
        obdCodes: ['00526', 'P0571', '16955'],
        estimatedUgx: 'UGX 35,000 – 65,000',
        targetModuleId: 'sensor-map',
        targetPartId: 'ecu-j220',
      },
      {
        rank: 2,
        title: 'Dirty / Sticking Electronic Throttle Body (J338) or Missed Adaptation',
        symptomTags: ['Idle hunts up & down', 'Won’t rev past 2,000 RPM (limp)'],
        likelihood: 'Very Common',
        diyTest:
          'Remove the intake duct and inspect the brass butterfly plate for thick black Kampala carbon ring around the bore edges. Also ask if it was recently cleaned without VCDS reset.',
        fix: 'Clean throttle bore cleanly with carburetor/throttle spray & lint-free cloth, then run VCDS Basic Setting Group 060 (Throttle Body Alignment) with ignition ON, engine OFF.',
        obdCodes: ['P0121', 'P0221', '17950', '17953'],
        estimatedUgx: 'UGX 30,000 – 80,000 (Clean + VCDS TBA)',
        targetModuleId: 'sensor-map',
        targetPartId: 'actuator-j338',
      },
      {
        rank: 3,
        title: 'Accelerator Pedal Position Sensor (G79 / G185) Mismatch',
        symptomTags: ['Won’t rev past 2,000 RPM (limp)', 'Idle hunts up & down'],
        likelihood: 'Common',
        diyTest:
          'Check if EPC triggers right after a heavy car-wash or rainy-day damp floor mat. On VCDS Block 062, confirm both Pedal Track 1 and Track 2 sweep smoothly as you press the pedal.',
        fix: 'Dry & clean the 6-pin accelerator pedal plug with contact cleaner; replace the RHD pedal assembly if voltage tracks drop out.',
        obdCodes: ['P2122', 'P2127', 'P2138', '18047'],
        estimatedUgx: 'UGX 120,000 – 220,000 (Used OEM RHD pedal)',
        targetModuleId: 'sensor-map',
        targetPartId: 'ecu-j220',
      },
      {
        rank: 4,
        title: 'Failing Ignition Coil Pack (N70–N292) or Fouled Spark Plugs',
        symptomTags: ['Shakes / misfires on hills'],
        likelihood: 'Very Common',
        diyTest:
          'Read misfire cylinder (P0301–P0304), then swap that pencil coil with Cylinder 1. If the fault follows the coil to Cylinder 1, the coil is dead.',
        fix: 'Replace failed pencil coil pack (Bosch/NGK/Beru) and fit genuine NGK ZFR6T-11G / laser iridium plugs.',
        obdCodes: ['P0300', 'P0301', 'P0302', 'P0303', 'P0304'],
        estimatedUgx: 'UGX 85,000 – 140,000 per OEM coil',
        targetModuleId: 'bts-engine',
        targetPartId: 'ignition-coils',
      },
      {
        rank: 5,
        title: 'Crankshaft (G28) / MAP (G71) Sensor or Intake Vacuum Leak',
        symptomTags: ['Hard hot start / stalls', 'Idle hunts up & down'],
        likelihood: 'Common',
        diyTest:
          'Watch tachometer while cranking — if needle stays completely dead at 0 RPM, G28 crank sensor is open-circuit. Also inspect cracked PCV & brake booster hoses for hissing.',
        fix: 'Replace G28 crank sensor (behind starter/block) or repair split rubber vacuum hose & clean G71/G42 MAP sensor.',
        obdCodes: ['P0322', 'P0106', 'P0171', '16706'],
        estimatedUgx: 'UGX 95,000 – 180,000',
        targetModuleId: 'sensor-map',
        targetPartId: 'sensor-g28',
      },
      {
        rank: 6,
        title: 'Weak 12V Battery or Hairline-Cracked Battery-Top Strip Fuse',
        symptomTags: ['EPC + ABS + Steering together', 'Hard hot start / stalls'],
        likelihood: 'Critical Check',
        diyTest:
          'Measure battery voltage while cranking (must stay above 10.5V) and unscrew/inspect the metal 40A/50A strip fuses on top of the battery box for invisible hairline cracks.',
        fix: 'Replace cracked strip fuse plate, clean corroded battery clamps, or fit a healthy 60Ah–65Ah 12V battery.',
        obdCodes: ['00532', '18010', 'P0562'],
        estimatedUgx: 'UGX 25,000 (fuse) – 320,000 (battery)',
        targetModuleId: 'cooling-charging',
        targetPartId: 'alternator',
      },
    ],
  },
  {
    id: 'polo-cel',
    vehicleId: 'vw-polo-9n3',
    code: 'CEL',
    name: 'Check Engine / Emissions Light (Solid vs. Flashing)',
    color: 'amber',
    urgency: 'DRIVE WITH CARE',
    whatItMeans:
      'Engine Management (ECU J220) logged an emissions, fuel-trim, ignition, or timing fault. SOLID amber = schedule diagnosis soon; FLASHING amber = active severe misfire dumping raw fuel into the catalytic converter!',
    canDriveNote:
      'If SOLID and driving normally, safe to drive carefully to a scanner. If FLASHING and shaking violently, reduce speed immediately and stop so you do not melt the exhaust catalyst.',
    symptoms: [
      'Light is FLASHING + engine shakes',
      'Heavy fuel consumption + black soot',
      'Cold morning timing rattle',
      'Temp gauge erratic / poor cold start',
      'Solid light, drives normally',
    ],
    causes: [
      {
        rank: 1,
        title: 'Active Cylinder Misfire — Dead Coil Pack or Spark Plug (FLASHING CEL)',
        symptomTags: ['Light is FLASHING + engine shakes'],
        likelihood: 'Very Common',
        diyTest:
          'Pull OBD codes (P0301–P0304) and swap the misfiring cylinder’s coil with Cylinder 1 to verify before buying parts.',
        fix: 'Replace dead pencil ignition coil and inspect spark plug gap/oil fouling in plug wells.',
        obdCodes: ['P0300', 'P0301', 'P0302', 'P0303', 'P0304'],
        estimatedUgx: 'UGX 85,000 – 160,000',
        targetModuleId: 'bts-engine',
        targetPartId: 'ignition-coils',
      },
      {
        rank: 2,
        title: 'Lazy Upstream Lambda (O2) Sensor (G39) or Catalytic Efficiency (P0420)',
        symptomTags: ['Heavy fuel consumption + black soot', 'Solid light, drives normally'],
        likelihood: 'Very Common',
        diyTest:
          'Watch live O2 Bank 1 Sensor 1 voltage on scanner at warm idle — it should switch rapidly between 0.1V and 0.9V; a flatline means a dead sensor.',
        fix: 'Replace upstream 4/5-wire Bosch Lambda sensor (avoid cheap universal splice sensors that fail within months).',
        obdCodes: ['P0133', 'P0134', 'P0135', 'P0420'],
        estimatedUgx: 'UGX 180,000 – 320,000',
        targetModuleId: 'sensor-map',
        targetPartId: 'sensor-g39',
      },
      {
        rank: 3,
        title: 'Stretched EA111 BTS Timing Chain / Weak Tensioner (P0016)',
        symptomTags: ['Cold morning timing rattle'],
        likelihood: 'Critical Check',
        diyTest:
          'Listen closely on cold morning start-up for 2–4 seconds of metallic slapping on the left (driver-side belt) end of the engine.',
        fix: 'Replace complete simplex timing chain kit (chain, guides, hydraulic tensioner) and switch to VW 502.00 5W-40 synthetic oil before valves bend.',
        obdCodes: ['P0016', '16394', 'P0341'],
        estimatedUgx: 'UGX 450,000 – 750,000 (Full chain kit + labor)',
        targetModuleId: 'bts-engine',
        targetPartId: 'timing-chain',
      },
      {
        rank: 4,
        title: 'Faulty Green Coolant Temp Sensor (G62) or Intake Vacuum Leak (P0171)',
        symptomTags: ['Temp gauge erratic / poor cold start', 'Heavy fuel consumption + black soot'],
        likelihood: 'Common',
        diyTest:
          'Compare ECU Coolant Temp on OBD against cold ambient air (should match ~25°C in Kampala morning). Check intake manifold hoses for cracks.',
        fix: 'Pop C-clip and install genuine green 4-pin G62 sensor with new O-ring (engine cold!), or replace split breather hose.',
        obdCodes: ['P0118', 'P0116', 'P0171', '16502'],
        estimatedUgx: 'UGX 45,000 – 90,000',
        targetModuleId: 'sensor-map',
        targetPartId: 'sensor-g62',
      },
    ],
  },
  {
    id: 'polo-steering',
    vehicleId: 'vw-polo-9n3',
    code: 'PS',
    name: 'Power Steering Warning (Amber / Red Wheel — TRW EHPS)',
    color: 'amber',
    urgency: 'DRIVE WITH CARE',
    whatItMeans:
      'The 9N3 Electro-Hydraulic Power Steering (TRW or Koyo) electric pump lost power, voltage, hydraulic fluid, or steering-angle signal from sensor G250.',
    canDriveNote:
      'You STILL have mechanical steering, but the wheel becomes very heavy at low parking speeds. If the light is RED or headlights dim violently when turning, stop and check battery/charging first!',
    symptoms: [
      'Steering heavy + headlights dim',
      'Steering heavy + red fluid in tank',
      'Intermittent light over bumps',
      'Pump completely silent (dead)',
    ],
    causes: [
      {
        rank: 1,
        title: 'Cracked 50A Strip Fuse on Battery Box or Weak Battery / Alternator',
        symptomTags: ['Steering heavy + headlights dim', 'Pump completely silent (dead)'],
        likelihood: 'Very Common',
        diyTest:
          'The TRW pump draws up to 60 Amps! Check charging voltage (must be 13.8–14.4V) and unbolt the 50A metal strip fuse #3 on top of the battery box to check for hairline cracks.',
        fix: 'Replace cracked 50A strip fuse & clean battery terminal fuse plate; fix alternator if charging drops below 13.4V.',
        obdCodes: ['00566', '01288', '00532'],
        estimatedUgx: 'UGX 25,000 – 60,000 (fuse/terminal fix)',
        targetModuleId: 'cooling-charging',
        targetPartId: 'alternator',
      },
      {
        rank: 2,
        title: 'Low Fluid or WRONG Red ATF Poured Into Green G 004 Reservoir',
        symptomTags: ['Steering heavy + red fluid in tank'],
        likelihood: 'Very Common',
        diyTest:
          'Unscrew the green cap under the left headlight/battery tray and wipe the dipstick on white tissue — it MUST be green/clear, NEVER red ATF!',
        fix: 'Syringe and flush completely with genuine green VW G 004 000 M2 / Pentosin CHF 11S / Febi 06161 (1L) and bleed lock-to-lock.',
        obdCodes: ['00566'],
        estimatedUgx: 'UGX 65,000 – 95,000',
        targetModuleId: 'steering-suspension',
        targetPartId: 'ehps-pump',
      },
      {
        rank: 3,
        title: 'Failed G250 Steering Angle Sensor on RHD Rack Pinion',
        symptomTags: ['Intermittent light over bumps', 'Steering heavy + headlights dim'],
        likelihood: 'Common',
        diyTest:
          'Check VCDS Module 44 (Steering Assist) — code 00816 confirms open/shorted G250 sensor or water-corroded green plug on the pump.',
        fix: 'Dry & clean the 3-pin G250 plug at the pump first; replace G250 sensor on the right-hand rack pinion (match TRW vs. Koyo brand!).',
        obdCodes: ['00816', '01290'],
        estimatedUgx: 'UGX 180,000 – 320,000',
        targetModuleId: 'steering-suspension',
        targetPartId: 'steering-rack',
      },
      {
        rank: 4,
        title: 'Water-Damaged TRW / Koyo EHPS Pump Motor ECU',
        symptomTags: ['Pump completely silent (dead)'],
        likelihood: 'Critical Check',
        diyTest:
          'Verify 12V power and ground right at the thick 2-pin plug on the pump beneath the left bumper; if power + CAN bus are present and VCDS cannot talk to Module 44, pump electronics failed.',
        fix: 'Fit tested RHD TRW/Koyo pump assembly (must match your rack brand), refill with green G 004 fluid, and clear faults.',
        obdCodes: ['01309', '00566'],
        estimatedUgx: 'UGX 450,000 – 750,000 (Used OEM pump)',
        targetModuleId: 'steering-suspension',
        targetPartId: 'ehps-pump',
      },
    ],
  },
  {
    id: 'polo-oil-pressure',
    vehicleId: 'vw-polo-9n3',
    code: 'OIL',
    name: 'Red Oil Pressure Can (Flashing + 3 Loud Beeps)',
    color: 'red',
    urgency: 'STOP IMMEDIATELY',
    whatItMeans:
      'CRITICAL: Engine oil pressure dropped below ~1.2 bar above 1,800 RPM! Continuing to drive for even 60 seconds can spin the crankshaft bearings and destroy the 1.6L BTS engine.',
    canDriveNote:
      'DO NOT DRIVE! Pull over safely and turn the ignition OFF immediately. Check the dipstick first before restarting.',
    symptoms: [
      'Flashes + beeps on corners/braking',
      'Flashes at hot idle in Kampala jam',
      'Loud engine ticking / knocking',
      'Oil level full, engine sounds quiet',
    ],
    causes: [
      {
        rank: 1,
        title: 'Critically Low Engine Oil Level',
        symptomTags: ['Flashes + beeps on corners/braking', 'Loud engine ticking / knocking'],
        likelihood: 'Very Common',
        diyTest:
          'Wait 3 minutes on level ground and pull the yellow engine oil dipstick. If dry or below MIN, the oil pump is sucking air on corners.',
        fix: 'Top up immediately with 5W-40 VW 502.00 full synthetic oil and trace oil leaks (rocker cover, rear main seal, or sump gasket).',
        obdCodes: ['No OBD code — Cluster warning'],
        estimatedUgx: 'UGX 40,000 – 160,000 (Oil + filter service)',
        targetModuleId: 'bts-engine',
        targetPartId: 'engine-block',
      },
      {
        rank: 2,
        title: 'Failed Oil Pressure Switch (F1) or Oil Seeping Through Its Connector',
        symptomTags: ['Oil level full, engine sounds quiet'],
        likelihood: 'Common',
        diyTest:
          'Unplug the 1-pin oil pressure switch screwed into the cylinder head / oil filter housing — if engine oil is leaking INSIDE the plastic plug, the diaphragm ruptured.',
        fix: 'Verify true mechanical oil pressure with a manual gauge (>2.0 bar @ 2,000 RPM hot), then replace genuine F1 pressure switch.',
        obdCodes: ['Cluster 3-beep warning'],
        estimatedUgx: 'UGX 35,000 – 65,000',
        targetModuleId: 'bts-engine',
        targetPartId: 'engine-block',
      },
      {
        rank: 3,
        title: 'Sludge-Clogged Sump Oil Pickup Strainer or Collapsed Cheap Filter',
        symptomTags: ['Flashes at hot idle in Kampala jam', 'Loud engine ticking / knocking'],
        likelihood: 'Critical Check',
        diyTest:
          'Inspect under the oil filler cap for thick black tar sludge from missed oil changes or counterfeit filters.',
        fix: 'Drop the aluminum oil sump, scrub the metal pickup screen spotless, fit a genuine Mann/Mahle oil filter, and refill fresh 5W-40 synthetic oil.',
        obdCodes: ['Mechanical pressure gauge test required'],
        estimatedUgx: 'UGX 180,000 – 320,000',
        targetModuleId: 'bts-engine',
        targetPartId: 'crankshaft',
      },
    ],
  },
  {
    id: 'polo-coolant',
    vehicleId: 'vw-polo-9n3',
    code: 'TEMP',
    name: 'Red Coolant Thermometer / Level Light (Flashing + Beep)',
    color: 'red',
    urgency: 'STOP IMMEDIATELY',
    whatItMeans:
      'Either coolant level in the round expansion bottle dropped below the two metal prongs (cold morning beep) OR engine temperature exceeded 115°C (overheating!).',
    canDriveNote:
      'Check the temperature needle! If the needle is ABOVE 90°C, STOP IMMEDIATELY and shut off the engine — driving overheated warps the aluminum BTS head and blows the head gasket.',
    symptoms: [
      'Beeps on cold morning start (needle <90°C)',
      'Overheats in Kampala traffic jam (fans OFF)',
      'Overheats on highway (>100°C)',
      'Pink coolant puddle under front',
    ],
    causes: [
      {
        rank: 1,
        title: 'Low Coolant Level or Dirty Expansion Tank Level Prongs',
        symptomTags: ['Beeps on cold morning start (needle <90°C)', 'Pink coolant puddle under front'],
        likelihood: 'Very Common',
        diyTest:
          'When stone COLD, check the round expansion tank — level must sit between MIN and MAX. Never open a hot cap! Look for white/pink dried crust on the plastic thermostat housing.',
        fix: 'Top up 50/50 pink G12+/G13 + distilled water (NEVER plain borehole water!) and pressure-test for leaks; scrape oxidized metal prongs inside tank or replace tank.',
        obdCodes: ['Cluster level warning'],
        estimatedUgx: 'UGX 35,000 (coolant) – 95,000 (expansion bottle)',
        targetModuleId: 'cooling-charging',
        targetPartId: 'expansion-tank',
      },
      {
        rank: 2,
        title: 'Cracked 40A Battery-Top Fan Strip Fuse or Failed J293 Fan Controller',
        symptomTags: ['Overheats in Kampala traffic jam (fans OFF)'],
        likelihood: 'Very Common',
        diyTest:
          'Switch A/C ON at idle — the radiator cooling fan MUST spin immediately! If it stays dead, check the 40A strip fuse on top of the battery box and the 3-pin thermo-switch on the radiator.',
        fix: 'Replace cracked 40A strip fuse, faulty radiator fan thermo-switch (F18), or J293 fan control module under the left chassis rail.',
        obdCodes: ['P0480', '18080'],
        estimatedUgx: 'UGX 25,000 (fuse) – 180,000 (fan module)',
        targetModuleId: 'cooling-charging',
        targetPartId: 'radiator-fan',
      },
      {
        rank: 3,
        title: 'Stuck-Closed Thermostat or Cracked Plastic Thermostat Housing',
        symptomTags: ['Overheats on highway (>100°C)', 'Pink coolant puddle under front'],
        likelihood: 'Common',
        diyTest:
          'With engine warmed to 90°C, carefully feel both upper and lower radiator hoses — if upper is scorching hot and lower stays ice cold, the thermostat is jammed shut.',
        fix: 'Replace thermostat + plastic housing assembly (Behr/Mahle/Wahler) and bleed air thoroughly with cabin heater on HOT.',
        obdCodes: ['P0128', 'P0116'],
        estimatedUgx: 'UGX 140,000 – 240,000',
        targetModuleId: 'cooling-charging',
        targetPartId: 'thermostat-housing',
      },
      {
        rank: 4,
        title: 'Sheared Plastic Water Pump Impeller',
        symptomTags: ['Overheats on highway (>100°C)', 'Overheats in Kampala traffic jam (fans OFF)'],
        likelihood: 'Critical Check',
        diyTest:
          'Check for steady return flow into the top small return hose of the expansion bottle when revving gently to 2,000 RPM; zero flow + cold cabin heater means the impeller spun loose.',
        fix: 'Replace water pump with an upgraded metal-impeller unit (HEPU/INA/SKF) and fresh G12+/G13 pink coolant.',
        obdCodes: ['Mechanical flow test'],
        estimatedUgx: 'UGX 180,000 – 300,000',
        targetModuleId: 'cooling-charging',
        targetPartId: 'water-pump',
      },
    ],
  },
  {
    id: 'polo-battery',
    vehicleId: 'vw-polo-9n3',
    code: 'BATT',
    name: 'Red Battery / Charging System Light',
    color: 'red',
    urgency: 'STOP IMMEDIATELY',
    whatItMeans:
      'The alternator is NOT charging the 12V battery. The car is running purely off remaining battery reserve — Power Steering (TRW), ABS, and Ignition will die within 15–30 minutes!',
    canDriveNote:
      'Switch OFF A/C, radio, and non-essential lights immediately. Open the bonnet first to confirm the serpentine belt has NOT snapped (a snapped belt also stops the water pump!).',
    symptoms: [
      'Light ON + steering just went heavy',
      'Light flickers at low idle / dims lights',
      'Squealing belt noise under bonnet',
      'Dead battery every morning',
    ],
    causes: [
      {
        rank: 1,
        title: 'Snapped or Slipping Serpentine Poly-V Belt / Seized Tensioner',
        symptomTags: ['Squealing belt noise under bonnet', 'Light ON + steering just went heavy'],
        likelihood: 'Very Common',
        diyTest:
          'Pop the bonnet immediately and look down the left (offside) end of the BTS engine — verify the ribbed drive belt is intact and spinning the alternator pulley.',
        fix: 'Fit new Contitech/Gates 6PK ribbed belt and inspect the spring tensioner & alternator one-way clutch pulley.',
        obdCodes: ['00532', 'P0562'],
        estimatedUgx: 'UGX 65,000 – 150,000',
        targetModuleId: 'cooling-charging',
        targetPartId: 'serpentine-belt',
      },
      {
        rank: 2,
        title: 'Worn Bosch / Valeo Alternator Voltage Regulator Brushes',
        symptomTags: ['Light flickers at low idle / dims lights', 'Dead battery every morning'],
        likelihood: 'Very Common',
        diyTest:
          'Put a multimeter across battery posts with engine idling: healthy charging is 13.8V – 14.4V. Anything around 12.2V means the regulator brushes are worn down.',
        fix: 'Unbolt the 2 screws on the back of the alternator and replace the voltage regulator/brush pack (far cheaper than replacing the whole alternator!).',
        obdCodes: ['01117', 'P0562'],
        estimatedUgx: 'UGX 95,000 – 180,000 (Regulator pack)',
        targetModuleId: 'cooling-charging',
        targetPartId: 'alternator',
      },
      {
        rank: 3,
        title: 'Melted Battery-Top Alternator Cable or Blown 110A/175A Strip Fuse',
        symptomTags: ['Light ON + steering just went heavy', 'Dead battery every morning'],
        likelihood: 'Common',
        diyTest:
          'Inspect the thick black alternator wire bolted to Fuse #1 (110A/175A) on top of the battery box — Polo 9N3 crimps famously overheat, melt the plastic, and drop voltage!',
        fix: 'Clean/recrimp the alternator B+ lug, replace the melted battery fuse box top, and retest 14.2V at the battery posts.',
        obdCodes: ['00532'],
        estimatedUgx: 'UGX 60,000 – 140,000',
        targetModuleId: 'cooling-charging',
        targetPartId: 'alternator',
      },
    ],
  },
  {
    id: 'polo-abs-brake',
    vehicleId: 'vw-polo-9n3',
    code: 'ABS',
    name: 'ABS (Amber) + Red Brake Exclamation (!)',
    color: 'amber',
    urgency: 'DRIVE WITH CARE',
    whatItMeans:
      'Amber ABS alone = anti-lock wheel prevention is disabled (normal brakes still work, but wheels can lock on wet Kampala tarmac). If RED Brake (!) ALSO flashes with 3 beeps, check brake fluid level immediately!',
    canDriveNote:
      'Amber ABS alone: drive cautiously with extra braking distance. Red (!) flashing + spongy pedal: STOP immediately — check brake fluid leak before moving.',
    symptoms: [
      'Amber ABS alone after murram/pothole',
      'ABS + Red (!) flashing + 3 beeps',
      'ABS buzzes/pulses at slow parking speed',
      'Handbrake light stays ON dimly',
    ],
    causes: [
      {
        rank: 1,
        title: 'Cracked 40A ABS Strip Fuse (#6) on Top of Battery Fuse Box',
        symptomTags: ['ABS + Red (!) flashing + 3 beeps'],
        likelihood: 'Very Common',
        diyTest:
          'Classic 9N3 trick: unscrew the two 10mm nuts holding the 40A metal strip fuse on the battery box — hairline cracks are invisible until unbolted! Also verify DOT 4 brake fluid reservoir is at MAX.',
        fix: 'Replace cracked 40A strip fuse (UGX 15k!) and top up DOT 4 fluid if low (and inspect brake pad thickness).',
        obdCodes: ['01276', '00301'],
        estimatedUgx: 'UGX 15,000 – 45,000',
        targetModuleId: 'cooling-charging',
        targetPartId: 'alternator',
      },
      {
        rank: 2,
        title: 'Dirty or Broken Wheel Speed Sensor (G44–G47) / Cut Wire',
        symptomTags: ['Amber ABS alone after murram/pothole'],
        likelihood: 'Very Common',
        diyTest:
          'Scan VCDS Module 03 (ABS Brakes) to see exact corner (e.g., Front Left G47) and inspect the black sensor cable behind the strut for pothole or tyre rub damage.',
        fix: 'Clean red murram mud off the magnetic sensor tip and hub tone ring, or bolt in a new OEM/ATE wheel speed sensor.',
        obdCodes: ['00283', '00285', '00287', '00290'],
        estimatedUgx: 'UGX 65,000 – 110,000',
        targetModuleId: 'steering-suspension',
        targetPartId: 'macpherson-strut',
      },
      {
        rank: 3,
        title: 'Rusted / Damaged Magnetic Wheel Bearing Tone Ring',
        symptomTags: ['ABS buzzes/pulses at slow parking speed'],
        likelihood: 'Common',
        diyTest:
          'Watch live wheel speeds on scanner at 10 km/h — one wheel dropping to 0 km/h momentarily while the other 3 read 10 km/h indicates a chipped magnetic encoder ring on the hub bearing.',
        fix: 'Press in a new front or rear hub bearing assembly with intact magnetic encoder ring (ensure ring faces inward toward the sensor!).',
        obdCodes: ['00283', '00285'],
        estimatedUgx: 'UGX 150,000 – 260,000',
        targetModuleId: 'steering-suspension',
        targetPartId: 'lower-control-arm',
      },
    ],
  },
  {
    id: 'polo-airbag',
    vehicleId: 'vw-polo-9n3',
    code: 'SRS',
    name: 'Red Airbag / SRS Restraint System Warning',
    color: 'red',
    urgency: 'SERVICE SOON',
    whatItMeans:
      'The J234 Airbag Control Unit detected high resistance or an open circuit in an airbag igniter or seat-belt pretensioner. Note: VW airbag lights NEVER clear on their own — even after fixing a loose plug, VCDS/OBD must clear the fault!',
    canDriveNote:
      'Car drives normally, but affected airbags may not deploy in a collision until repaired and cleared.',
    symptoms: [
      'Came on right after sliding seat / car wash',
      'Horn stopped working + steering noise',
      'Came on after flat battery jump-start',
    ],
    causes: [
      {
        rank: 1,
        title: 'Loose Yellow Side-Airbag Connector Under Front Seat (Classic 9N3 Fault)',
        symptomTags: ['Came on right after sliding seat / car wash'],
        likelihood: 'Very Common',
        diyTest:
          'Look under the driver and passenger seats for the bright YELLOW plug — washing/vacuuming or sliding seats forward nudges the pins and raises resistance above 3 ohms.',
        fix: 'Disconnect 12V battery for 10 mins, spray yellow pins with electrical contact cleaner, zip-tie firmly, reconnect battery, and clear fault with VCDS Module 15.',
        obdCodes: ['01217', '01218'],
        estimatedUgx: 'UGX 30,000 – 60,000 (Clean + VCDS reset)',
        targetModuleId: 'sensor-map',
        targetPartId: 'ecu-j220',
      },
      {
        rank: 2,
        title: 'Broken Steering Wheel Clockspring (Slip Ring / G85 Ribbon)',
        symptomTags: ['Horn stopped working + steering noise'],
        likelihood: 'Common',
        diyTest:
          'Press your horn while turning the steering wheel left and right — if the horn is dead or clicks behind the wheel alongside code 00588, the ribbon cable inside the clockspring snapped.',
        fix: 'Replace centered steering wheel clockspring assembly (keep wheels dead straight during install!) and clear SRS fault.',
        obdCodes: ['00588'],
        estimatedUgx: 'UGX 140,000 – 260,000',
        targetModuleId: 'steering-suspension',
        targetPartId: 'steering-rack',
      },
      {
        rank: 3,
        title: 'Low-Voltage Battery Spike Fault Latch',
        symptomTags: ['Came on after flat battery jump-start'],
        likelihood: 'Common',
        diyTest:
          'Scan Module 15 — if the only code stored is 00532 (Supply Voltage B+ Too Low), no airbag hardware is broken.',
        fix: 'Charge/replace weak battery and clear the latched code with VCDS/OBD scanner.',
        obdCodes: ['00532'],
        estimatedUgx: 'UGX 20,000 – 30,000 (Scan & clear)',
        targetModuleId: 'cooling-charging',
        targetPartId: 'alternator',
      },
    ],
  },
  {
    id: 'polo-immo',
    vehicleId: 'vw-polo-9n3',
    code: 'IMMO',
    name: 'Immobilizer Warning (Amber Car + Key Flashing)',
    color: 'amber',
    urgency: 'DRIVE WITH CARE',
    whatItMeans:
      'The instrument cluster immobilizer did not recognize the RFID glass transponder chip inside your key blade — so the ECU lets the engine fire for exactly 2 seconds, then cuts fuel and shuts it off!',
    canDriveNote:
      'The engine will not stay running while this light flashes. Try your spare key first before calling a tow truck!',
    symptoms: [
      'Starts for 2 seconds then dies instantly',
      'Works after tapping top of dashboard',
      'Happened right after dropping key fob',
    ],
    causes: [
      {
        rank: 1,
        title: 'Dropped Key Fob — Dislodged or Cracked Glass Transponder Pill',
        symptomTags: ['Happened right after dropping key fob', 'Starts for 2 seconds then dies instantly'],
        likelihood: 'Very Common',
        diyTest:
          'Try your spare Polo key! If the spare key starts and stays running cleanly, the tiny glass ID48 transponder tube fell out of your main key shell when it split open.',
        fix: 'Re-seat the glass transponder pill inside the key shell (next to the blade) or have an auto-locksmith clone/program a fresh ID48 chip via VCDS/PIN.',
        obdCodes: ['17978', 'P1570', '01176'],
        estimatedUgx: 'UGX 80,000 – 180,000 (Key transponder)',
        targetModuleId: 'sensor-map',
        targetPartId: 'ecu-j220',
      },
      {
        rank: 2,
        title: 'Dry Solder Joints on 9N3 Instrument Cluster Green Plug / Reader Coil',
        symptomTags: ['Works after tapping top of dashboard', 'Starts for 2 seconds then dies instantly'],
        likelihood: 'Very Common',
        diyTest:
          'Famous Polo 9N3 defect: if banging gently on top of the speedometer binnacle makes the key light stop flashing and the car start, the green 32-pin cluster solder joints are cracked!',
        fix: 'Remove cluster (2× Torx T20 screws) and reflow the cracked solder pins on the 32-pin green connector (or clean the 2-pin reader coil plug around the ignition barrel).',
        obdCodes: ['01128', '01176', '17978'],
        estimatedUgx: 'UGX 60,000 – 150,000 (Auto-electrician reflow)',
        targetModuleId: 'sensor-map',
        targetPartId: 'ecu-j220',
      },
    ],
  },
  {
    id: 'polo-prnds',
    vehicleId: 'vw-polo-9n3',
    code: 'PRNDS',
    name: '09G Gearbox Limp Mode (All PRNDS Letters Solid Red Bar)',
    color: 'red',
    urgency: 'DRIVE WITH CARE',
    whatItMeans:
      'The J217 Transmission Control Module locked the 09G 6-speed automatic into 3rd-gear hydraulic failsafe (heavy takeoff, harsh jolt into Drive/Reverse, no upshifts) to prevent clutch burn.',
    canDriveNote:
      'Drivable only a short distance slowly to a workshop. Avoid steep hills (taking off in 3rd gear overheats the torque converter rapidly!).',
    symptoms: [
      'Harsh clunk into D/R + stuck in 3rd gear',
      'Happens ONLY after 20+ mins in hot jam',
      'PRNDS flashes after driving through flood water',
      'Gearbox revs spike (flares) on 2→3 shift',
    ],
    causes: [
      {
        rank: 1,
        title: 'Corroded / Wet 8-Pin & 14-Pin Gearbox Harness Plugs or F125 Range Switch',
        symptomTags: ['PRNDS flashes after driving through flood water', 'Harsh clunk into D/R + stuck in 3rd gear'],
        likelihood: 'Very Common',
        diyTest:
          'Scan VCDS Module 02 (Auto Trans) — codes P0705 / 00293 point to the F125 multifunction range switch on top of the 09G or water/ATF wicked into the round front harness connectors.',
        fix: 'Unplug, dry, and spray contact cleaner on both round 09G front connectors; adjust or replace F125 range switch.',
        obdCodes: ['P0705', '00293', 'P0706'],
        estimatedUgx: 'UGX 50,000 (clean) – 220,000 (F125 switch)',
        targetModuleId: 'gearbox-09g',
        targetPartId: 'bellhousing-case',
      },
      {
        rank: 2,
        title: 'Heat-Soaked N92/N93 Linear Solenoids & Degraded / Wrong ATF',
        symptomTags: ['Happens ONLY after 20+ mins in hot jam', 'Gearbox revs spike (flares) on 2→3 shift'],
        likelihood: 'Very Common',
        diyTest:
          'If shutting the car off and restarting clears PRNDS temporarily until the fluid gets hot again (>85°C), check ATF condition and verify JWS 3309 level at 35–45°C (see Service Lab!).',
        fix: 'Perform proper JWS 3309 / Toyota T-IV drain-and-fill (use our 3D Service Lab!); if hot flares persist, overhaul/replace valve body linear solenoids.',
        obdCodes: ['00264', 'P0741', 'P0730', 'P0711'],
        estimatedUgx: 'UGX 220,000 (ATF) – 1.2M (Valve body overhaul)',
        targetModuleId: 'gearbox-09g',
        targetPartId: 'shift-solenoids',
      },
      {
        rank: 3,
        title: 'Failed G93 Internal ATF Temp Sensor or Overheating Cooler Loop',
        symptomTags: ['Happens ONLY after 20+ mins in hot jam'],
        likelihood: 'Common',
        diyTest:
          'Check VCDS Block 006 — if G93 suddenly jumps to 150°C or -40°C, the internal valve-body harness thermistor is open-circuit.',
        fix: 'Replace internal 09G solenoid wiring loom (contains G93 sensor) and flush top-mounted ATF heat exchanger.',
        obdCodes: ['P0711', 'P0712', 'P0713'],
        estimatedUgx: 'UGX 280,000 – 450,000',
        targetModuleId: 'gearbox-09g',
        targetPartId: 'valve-body',
      },
    ],
  },
  {
    id: 'polo-brake-pads',
    vehicleId: 'vw-polo-9n3',
    code: '(O)',
    name: 'Amber Brake Pad Wear Circle (O) & Fuel Filter Reminders',
    color: 'amber',
    urgency: 'SERVICE SOON',
    whatItMeans:
      'Either the front-left brake pad friction material has worn down to the embedded copper wear loop (~3mm left), OR the thin 2-pin wear sensor wire behind the front-left wheel broke on a Kampala pothole.',
    canDriveNote:
      'Safe to drive short distances, but inspect front pads through the wheel spokes immediately — metal-on-metal grinding ruins the brake discs within days!',
    symptoms: [
      'Grinding or squealing when braking',
      'Pads look thick, light came on after pothole',
      'Weak high-RPM pull / sluggish fuel delivery',
    ],
    causes: [
      {
        rank: 1,
        title: 'Worn Front Brake Pads (Minimum 3mm Friction Remaining)',
        symptomTags: ['Grinding or squealing when braking'],
        likelihood: 'Very Common',
        diyTest:
          'Shine a phone torch through the front wheel spokes — check BOTH outer AND inner pads (inner pads often wear faster if caliper slide pins are dry).',
        fix: 'Fit genuine ATE / TRW / Bosch front brake pads with wear sensor plug, and grease the caliper guide pins.',
        obdCodes: ['Cluster loop circuit'],
        estimatedUgx: 'UGX 110,000 – 180,000 (Front pad set)',
        targetModuleId: 'steering-suspension',
        targetPartId: 'macpherson-strut',
      },
      {
        rank: 2,
        title: 'Snapped Front-Left Brake Wear Sensor Harness Wire',
        symptomTags: ['Pads look thick, light came on after pothole'],
        likelihood: 'Common',
        diyTest:
          'Turn wheel full left and inspect the thin 2-wire black connector clipped to the left-front strut — murram stones routinely sever the wire right at the plug.',
        fix: 'Splice/solder broken wear harness wire with heat-shrink tubing and secure away from the tyre.',
        obdCodes: ['Open wear loop'],
        estimatedUgx: 'UGX 20,000 – 40,000',
        targetModuleId: 'steering-suspension',
        targetPartId: 'macpherson-strut',
      },
      {
        rank: 3,
        title: 'Clogged 6.4-Bar Polo Fuel Pressure Filter (Hidden Under Right Rear)',
        symptomTags: ['Weak high-RPM pull / sluggish fuel delivery'],
        likelihood: 'Common',
        diyTest:
          'Check service history — Polo 9N3 has a built-in fuel pressure regulator inside the cylindrical metal fuel filter under the right-rear sill. Ugandan fuel sediment clogs it every 30,000 km!',
        fix: 'Replace with exact-pressure Mann/Mahle 4-bar or 6.4-bar (match stamping on old filter!) fuel filter.',
        obdCodes: ['P0171', 'P0087'],
        estimatedUgx: 'UGX 75,000 – 120,000',
        targetModuleId: 'bts-engine',
        targetPartId: 'intake-manifold',
      },
    ],
  },

  // =========================================================================
  // FLAGSHIP UGANDA FLEET WARNING LIGHTS (OTHER 5 VEHICLES — FULL DEPTH)
  // =========================================================================
  {
    id: 'fielder-cel-vsc',
    vehicleId: 'toyota-corolla-fielder',
    code: 'CEL+VSC',
    name: 'Check Engine + VSC / TRAC Lights (1NZ-FE)',
    color: 'amber',
    urgency: 'DRIVE WITH CARE',
    whatItMeans:
      'Toyota automatically illuminates VSC/TRAC whenever Check Engine triggers. On Ugandan Fielders/Vitz/Probox, 80% of cases are a dust-coated MAF sensor, clogged VVT-i OCV mesh screen, or loose fuel cap.',
    canDriveNote:
      'Safe to drive calmly to a workshop unless the CEL is flashing (active coil misfire).',
    symptoms: [
      'Rough idle + sluggish above 3,000 RPM',
      'Drinks excess fuel after murram dust',
      'Shudders at 30 km/h after cheap service',
    ],
    causes: [
      {
        rank: 1,
        title: 'Dust-Coated MAF Hot-Wire Sensor (P0171)',
        symptomTags: ['Drinks excess fuel after murram dust'],
        likelihood: 'Very Common',
        diyTest:
          'Unscrew the 2 Phillips screws on the airbox duct and check if red Kampala dust has coated the tiny orange MAF thermistor bulb.',
        fix: 'Spray gently with dedicated MAF cleaner (never touch with fingers or carb cleaner!) and fit a quality air filter.',
        obdCodes: ['P0171', 'P0101'],
        estimatedUgx: 'UGX 35,000 (MAF spray) – 120,000 (OEM MAF)',
        targetModuleId: 'fielder-1nz-engine',
        targetPartId: 'nz-intake-maf',
      },
      {
        rank: 2,
        title: 'Sludge-Clogged VVT-i OCV Mesh Strainer Filter (P0011 / P1349)',
        symptomTags: ['Rough idle + sluggish above 3,000 RPM'],
        likelihood: 'Very Common',
        diyTest:
          'Pull the 14mm bolt holding the tiny cylindrical VVT-i mesh screen beneath the alternator — sludge starves the cam phaser.',
        fix: 'Clean OCV mesh strainer, test OCV solenoid with 12V, and switch to 5W-30 synthetic oil.',
        obdCodes: ['P0011', 'P1349'],
        estimatedUgx: 'UGX 40,000 – 160,000',
        targetModuleId: 'fielder-1nz-engine',
        targetPartId: 'nz-vvti-phaser',
      },
      {
        rank: 3,
        title: 'Wrong ATF Poured Into Super CVT-i (P0841 / P2757)',
        symptomTags: ['Shudders at 30 km/h after cheap service'],
        likelihood: 'Critical Check',
        diyTest:
          'Check receipt from last service — if red Type T-IV or Dexron was used instead of Toyota CVT-FE, stop driving immediately.',
        fix: 'Perform immediate double drain-and-fill with genuine Toyota CVT Fluid FE (see Service Lab!).',
        obdCodes: ['P0841', 'P2757'],
        estimatedUgx: 'UGX 220,000 – 420,000',
        targetModuleId: 'fielder-super-cvti',
        targetPartId: 'cvt-steel-belt',
      },
    ],
  },
  {
    id: 'aqua-check-hybrid',
    vehicleId: 'toyota-aqua-hybrid',
    code: 'HYBRID',
    name: 'Check Hybrid System + Red Master Triangle (!)',
    color: 'red',
    urgency: 'STOP IMMEDIATELY',
    whatItMeans:
      'High-voltage NiMH battery pack voltage imbalance (P0A80), dead inverter electric water pump (P0A93), or HV isolation leak from wrong A/C PAG oil / transaxle fluid (P0AA6).',
    canDriveNote:
      'If the car refuses to enter READY or fans scream loudly under the rear seat, stop and scan before cooking the inverter or HV cells.',
    symptoms: [
      'Rear seat fan roaring + poor fuel economy',
      'Pink inverter tank completely still in READY',
      'Appeared right after roadside A/C gas top-up',
    ],
    causes: [
      {
        rank: 1,
        title: 'Overheated / Weak 144V NiMH Battery Modules (P0A80)',
        symptomTags: ['Rear seat fan roaring + poor fuel economy'],
        likelihood: 'Very Common',
        diyTest:
          'Inspect under-seat HV fan intake for red dust blockage and scan all 10 NiMH block voltages under load (delta >0.3V flags failing modules).',
        fix: 'Clean rear-seat HV cooling blower (see Service Lab!) and balance/replace weak NiMH modules.',
        obdCodes: ['P0A80', 'P3011–P3020'],
        estimatedUgx: 'UGX 0 (fan clean) – 1.8M–2.8M (Pack recondition)',
        targetModuleId: 'aqua-hv-battery-inverter',
        targetPartId: 'hv-nimh-pack',
      },
      {
        rank: 2,
        title: 'Dead Electric Inverter Water Pump (P0A93)',
        symptomTags: ['Pink inverter tank completely still in READY'],
        likelihood: 'Common',
        diyTest:
          'Put Aqua in READY mode and look inside the pink inverter coolant bottle — healthy pumps create visible swirling ripples.',
        fix: 'Replace electric inverter coolant pump immediately and bleed pink Toyota SLLC coolant.',
        obdCodes: ['P0A93'],
        estimatedUgx: 'UGX 250,000 – 420,000',
        targetModuleId: 'aqua-hv-battery-inverter',
        targetPartId: 'hv-inverter-cooler',
      },
      {
        rank: 3,
        title: 'HV Isolation Fault (P0AA6) From Conductive PAG A/C Oil or Wrong Transaxle Fluid',
        symptomTags: ['Appeared right after roadside A/C gas top-up'],
        likelihood: 'Critical Check',
        diyTest:
          'Ask if non-hybrid A/C gauges (PAG oil) or CVT-FE fluid were recently used — Aqua strictly requires dielectric ND-11 POE A/C oil and Toyota ATF WS.',
        fix: 'Flush A/C system & compressor with pure ND-11 POE oil (or flush e-CVT with ATF WS) using Class 0 HV safety.',
        obdCodes: ['P0AA6'],
        estimatedUgx: 'UGX 350,000 – 1.2M',
        targetModuleId: 'aqua-1nz-fxe-atkinson',
        targetPartId: 'fxe-electric-ac',
      },
    ],
  },
  {
    id: 'prado-fuel-turbo',
    vehicleId: 'toyota-land-cruiser-prado',
    code: 'DIESEL',
    name: 'Fuel Filter / Water Sedimenter & 1KD Turbo Limp (CEL)',
    color: 'amber',
    urgency: 'DRIVE WITH CARE',
    whatItMeans:
      'Water or sediment detected in the upcountry diesel fuel filter (drain immediately before it ruins the 1,600-bar HP3 pump!) OR soot-jammed VNT turbo vanes / Suction Control Valve (SCV) triggering limp mode.',
    canDriveNote:
      'If the Water Sedimenter light comes on, STOP and drain the bottom filter tap immediately — water destroys common-rail injectors in minutes!',
    symptoms: [
      'Water-in-fuel icon ON after upcountry fill',
      'Loses power climbing hills at 80–100 km/h',
      'Loud cold diesel knock + white smoke',
    ],
    causes: [
      {
        rank: 1,
        title: 'Clogged Diesel Filter / Water in Sedimenter or Sticking SCV (P0087)',
        symptomTags: ['Water-in-fuel icon ON after upcountry fill', 'Loses power climbing hills at 80–100 km/h'],
        likelihood: 'Very Common',
        diyTest:
          'Open the bottom plastic drain cock on the diesel filter into a clear bottle — check for water separation bubbles at the bottom.',
        fix: 'Fit genuine Toyota 2-micron diesel filter, prime hand pump, and replace HP3 Suction Control Valve (SCV) if P0087 returns.',
        obdCodes: ['P0087', 'P1229'],
        estimatedUgx: 'UGX 95,000 (filter) – 380,000 (SCV)',
        targetModuleId: 'prado-1kd-diesel',
        targetPartId: 'kd-common-rail',
      },
      {
        rank: 2,
        title: 'Soot-Seized VNT Turbo Vanes / Stepper Actuator (P0046)',
        symptomTags: ['Loses power climbing hills at 80–100 km/h'],
        likelihood: 'Common',
        diyTest:
          'Start engine and watch the VNT actuator rod on the turbocharger — it should sweep smoothly; jerky or stuck linkage means carbon-jammed vanes.',
        fix: 'Decoke VNT turbo vane ring + EGR cooler passages and verify boost pressure sensor vacuum hose.',
        obdCodes: ['P0046', 'P0299'],
        estimatedUgx: 'UGX 300,000 – 650,000',
        targetModuleId: 'prado-1kd-diesel',
        targetPartId: 'kd-vnt-turbo',
      },
      {
        rank: 3,
        title: 'Leaking Copper Injector Washers & Sump Pickup Carbon Risk',
        symptomTags: ['Loud cold diesel knock + white smoke'],
        likelihood: 'Critical Check',
        diyTest:
          'Check Techstream Injector Feedback values (must stay within ±3.0 mm³/st) and inspect sump pickup strainer during oil drain (see Service Lab!).',
        fix: 'Replace updated OEM copper washers, clean injector seats, and clean sump oil strainer.',
        obdCodes: ['Feedback > ±3.0 mm³/st'],
        estimatedUgx: 'UGX 140,000 (washers) – 2.2M (4× injectors)',
        targetModuleId: 'prado-1kd-diesel',
        targetPartId: 'kd-iron-block',
      },
    ],
  },
  {
    id: 'subaru-at-oil-temp',
    vehicleId: 'subaru-forester-fb20',
    code: 'AT TEMP',
    name: 'AT OIL TEMP + ABS + CEL Christmas Tree (Lineartronic)',
    color: 'amber',
    urgency: 'DRIVE WITH CARE',
    whatItMeans:
      'Classic 2013+ Subaru Forester/Impreza TR580 Lineartronic alert — usually an open-circuit Lock-Up Duty Solenoid on the top valve body (P2764 / P0971), or wrong fluid/overheat.',
    canDriveNote:
      'If AT OIL TEMP is SOLID amber with ABS+CEL, usually electrical solenoid fault — drive gently to a scanner. If FLASHING or HOT, pull over and let CVT cool.',
    symptoms: [
      'AT OIL TEMP + ABS + Hill-Assist all lit together',
      'Coolant red light flashing + bubbles in overflow',
      'Binding/shudder on tight turns after 1 new tyre',
    ],
    causes: [
      {
        rank: 1,
        title: 'Failed Lineartronic TR580 Lock-Up Duty Solenoid (P2764 / P0971)',
        symptomTags: ['AT OIL TEMP + ABS + Hill-Assist all lit together'],
        likelihood: 'Very Common',
        diyTest:
          'Scan CVT module — P2764 confirms the lock-up solenoid coil resistance drifted out of 10–13.5 ohm spec.',
        fix: 'Replace the top-mounted valve body (or individual lock-up solenoid) and refill genuine Subaru CVTF-II.',
        obdCodes: ['P2764', 'P0971', 'P0700'],
        estimatedUgx: 'UGX 450,000 – 1.4M',
        targetModuleId: 'subaru-symmetrical-awd',
        targetPartId: 'sub-lineartronic-chain',
      },
      {
        rank: 2,
        title: 'EJ20/FB20 Boxer Head Gasket Exhaust Gas in Coolant (Red Temp)',
        symptomTags: ['Coolant red light flashing + bubbles in overflow'],
        likelihood: 'Critical Check',
        diyTest:
          'Check for continuous exhaust bubbles in the radiator overflow bottle and cold cabin heater at idle.',
        fix: 'Perform combustion sniff test, skim both horizontal heads, and install genuine MLS head gaskets.',
        obdCodes: ['P0118', 'Overheat warning'],
        estimatedUgx: 'UGX 1.2M – 2.4M',
        targetModuleId: 'subaru-boxer-engine',
        targetPartId: 'sub-head-gaskets',
      },
      {
        rank: 3,
        title: 'Mismatched Tyre Circumference Binding Center AWD Transfer Clutch',
        symptomTags: ['Binding/shudder on tight turns after 1 new tyre'],
        likelihood: 'Common',
        diyTest:
          'Measure tread depth on all 4 tyres — Subaru Symmetrical AWD requires all 4 tyres matched within 2 mm tread depth!',
        fix: 'Fit matched set of 4 tyres and inspect center AWD transfer clutch fluid.',
        obdCodes: ['AWD torque bind'],
        estimatedUgx: 'UGX 800,000 – 1.6M (Matched tyres)',
        targetModuleId: 'subaru-symmetrical-awd',
        targetPartId: 'sub-center-transfer',
      },
    ],
  },
  {
    id: 'mazda-istop-dpf',
    vehicleId: 'mazda-cx5-skyactiv',
    code: 'i-Stop / DPF',
    name: 'Amber i-Stop Flashing & SKYACTIV-D DPF Warning',
    color: 'amber',
    urgency: 'STOP IMMEDIATELY',
    whatItMeans:
      'Flashing Amber i-Stop = wrong/weak non-EFB 12V battery or missed BMS reset. Flashing DPF on SKYACTIV-D diesel = aborted Kampala traffic regens diluting engine oil with raw diesel fuel!',
    canDriveNote:
      'Amber i-Stop alone is safe to drive. If DPF is FLASHING on a diesel Mazda, PULL THE DIPSTICK IMMEDIATELY — if oil is at or above the X mark, DO NOT DRIVE (risk of bearing failure or diesel runaway)!',
    symptoms: [
      'Amber i-Stop flashing after battery change',
      'DPF light flashing + oil level rising near X',
      'Sluggish acceleration + heavy smoke (Diesel)',
    ],
    causes: [
      {
        rank: 1,
        title: 'Non-EFB Standard Battery Installed Instead of Q-85 EFB (i-Stop)',
        symptomTags: ['Amber i-Stop flashing after battery change'],
        likelihood: 'Very Common',
        diyTest:
          'Check the battery top label — Mazda i-Stop requires a Q-85 Enhanced Flooded Battery (EFB) plus BMS state-of-charge reset.',
        fix: 'Install genuine Q-85 EFB battery and run Mazda BMS + i-Stop initialization procedure.',
        obdCodes: ['P0A8D', 'B13D3'],
        estimatedUgx: 'UGX 420,000 – 580,000 (Q-85 EFB)',
        targetModuleId: 'mazda-rhd-chassis',
        targetPartId: 'maz-ieloop-battery',
      },
      {
        rank: 2,
        title: 'SKYACTIV-D Diesel Oil Dilution & Clogged DPF / Pressure Sensor',
        symptomTags: ['DPF light flashing + oil level rising near X'],
        likelihood: 'Critical Check',
        diyTest:
          'Pull engine oil dipstick and check distance to the top X mark! Also scan exhaust differential pressure sensor (P0471/P2458).',
        fix: 'Drain diluted oil IMMEDIATELY, fit low-SAPS ACEA C3 5W-30 oil, reset oil-data counter via FORScan, and complete a forced highway DPF regen.',
        obdCodes: ['P2458', 'P2459', 'P0471'],
        estimatedUgx: 'UGX 220,000 – 550,000',
        targetModuleId: 'mazda-skyactiv-engine',
        targetPartId: 'maz-421-header',
      },
      {
        rank: 3,
        title: 'Carbon-Choked SKYACTIV-D Intake Manifold & EGR Ports',
        symptomTags: ['Sluggish acceleration + heavy smoke (Diesel)'],
        likelihood: 'Common',
        diyTest:
          'Remove the MAP/Boost sensor on the intake manifold — if coated in 5mm of wet black tar sludge, the intake ports are half blocked.',
        fix: 'Remove intake manifold & EGR pipe for physical carbon decoke and clean MAP sensor.',
        obdCodes: ['P0101', 'P0401', 'P2262'],
        estimatedUgx: 'UGX 350,000 – 650,000',
        targetModuleId: 'mazda-skyactiv-engine',
        targetPartId: 'maz-sky-core',
      },
    ],
  },

  // =========================================================================
  // ADDITIONAL TOYOTA FIELDER / VITZ / PROBOX WARNING LIGHTS (3 MORE -> 4 TOTAL)
  // =========================================================================
  {
    id: 'fielder-ps-eps',
    vehicleId: 'toyota-corolla-fielder',
    code: 'P/S',
    name: 'Dry Electric Power Steering (P/S) Warning Light',
    color: 'amber',
    urgency: 'DRIVE WITH CARE',
    whatItMeans:
      'The dry electric steering column motor ECU logged a torque-sensor zero-point mismatch, low 12V charging voltage, or EPS motor overheat. Note: Fielder/Vitz has NO power steering fluid!',
    canDriveNote:
      'Mechanical steering remains safe, just very heavy at low speeds. Never let a roadside mechanic look for a "power steering fluid tank" on a dry EPS Fielder.',
    symptoms: [
      'Pulls to one side + P/S light after alignment',
      'Rattles under steering wheel over murram',
      'Heavy steering right after weak battery jump',
    ],
    causes: [
      {
        rank: 1,
        title: 'Missed Torque Sensor Zero-Point Calibration After Wheel Alignment',
        symptomTags: ['Pulls to one side + P/S light after alignment'],
        likelihood: 'Very Common',
        diyTest:
          'Ask if rack ends, tie rods, or steering alignment were just done without resetting the EPS computer.',
        fix: 'Connect Techstream / Autel scanner with wheels dead straight and run EPS Torque Sensor Zero-Point Calibration.',
        obdCodes: ['C1515', 'C1525'],
        estimatedUgx: 'UGX 30,000 – 50,000 (Scanner calibration)',
        targetModuleId: 'fielder-rhd-eps',
        targetPartId: 'eps-column-motor',
      },
      {
        rank: 2,
        title: 'Worn Polyurethane EPS Motor Damper Coupling Star',
        symptomTags: ['Rattles under steering wheel over murram'],
        likelihood: 'Very Common',
        diyTest:
          'Wiggle the steering wheel left/right rapidly with engine off — a loose marble/clacking sound directly behind the speedometer confirms a crushed plastic damper star.',
        fix: 'Drop column, replace the cheap polyurethane EPS damper coupling star, and re-calibrate zero point.',
        obdCodes: ['Mechanical column rattle'],
        estimatedUgx: 'UGX 50,000 – 120,000',
        targetModuleId: 'fielder-rhd-eps',
        targetPartId: 'eps-column-motor',
      },
      {
        rank: 3,
        title: 'Weak 12V Alternator Voltage Drop Under Full-Lock Steering',
        symptomTags: ['Heavy steering right after weak battery jump'],
        likelihood: 'Common',
        diyTest:
          'Measure battery voltage at idle (must be 13.8–14.3V). EPS shuts off automatically below 10.5V to protect the ECU.',
        fix: 'Clean battery clamps, check 50A EPS main fuse, and service alternator brushes if below 13.4V.',
        obdCodes: ['C1554', 'C1555'],
        estimatedUgx: 'UGX 30,000 – 180,000',
        targetModuleId: 'fielder-rhd-eps',
        targetPartId: 'eps-dry-rack',
      },
    ],
  },
  {
    id: 'fielder-coolant-blue-red',
    vehicleId: 'toyota-corolla-fielder',
    code: 'TEMP',
    name: 'Coolant Thermometer (Normal Blue Cold vs. Red Overheat)',
    color: 'red',
    urgency: 'STOP IMMEDIATELY',
    whatItMeans:
      'BLUE thermometer on cold morning start is 100% NORMAL (engine warming up — turns off at ~55°C). FLASHING or SOLID RED thermometer means the 1NZ-FE is overheating (>112°C)!',
    canDriveNote:
      'BLUE = drive gently until it turns off. RED = PULL OVER AND SHUT OFF ENGINE IMMEDIATELY to avoid warping the aluminum 1NZ-FE head!',
    symptoms: [
      'Blue light stays on for 2–3 mins every morning',
      'Red light flashes in Kampala traffic jam',
      'Pink coolant leaking at front radiator neck',
    ],
    causes: [
      {
        rank: 1,
        title: 'Normal Cold-Engine Warmup Lamp (BLUE Light Only)',
        symptomTags: ['Blue light stays on for 2–3 mins every morning'],
        likelihood: 'Very Common',
        diyTest:
          'Confirm the icon is BLUE (not red) and switches off within 3–5 minutes of gentle driving. If it stays blue for 20+ minutes on highway, the thermostat is stuck OPEN.',
        fix: 'No repair needed if it extinguishes in 3–5 mins! If stuck blue permanently, replace 82°C OEM thermostat.',
        obdCodes: ['P0128 (only if stuck blue)'],
        estimatedUgx: 'UGX 0 (Normal) – 95,000 (Thermostat)',
        targetModuleId: 'fielder-1nz-engine',
        targetPartId: 'nz-block',
      },
      {
        rank: 2,
        title: 'Dead Electric Radiator Fan Motor or Stuck Thermostat (RED Light)',
        symptomTags: ['Red light flashes in Kampala traffic jam'],
        likelihood: 'Very Common',
        diyTest:
          'Switch A/C ON at idle — the radiator cooling fan MUST spin immediately. If silent, tap the fan motor or check the 30A RDI FAN relay.',
        fix: 'Replace worn electric fan motor brushes/assembly or fit genuine Toyota 82°C thermostat and pink SLLC coolant.',
        obdCodes: ['P0118', 'Overheat'],
        estimatedUgx: 'UGX 140,000 – 280,000',
        targetModuleId: 'fielder-1nz-engine',
        targetPartId: 'nz-block',
      },
      {
        rank: 3,
        title: 'Cracked Plastic Radiator Top Tank or Leaking Water Pump',
        symptomTags: ['Pink coolant leaking at front radiator neck'],
        likelihood: 'Common',
        diyTest:
          'Look for dry pink crusty trails around the water pump weep hole (belt side) or plastic radiator top seam.',
        fix: 'Replace radiator or Aisin water pump and bleed 50/50 Toyota Super Long Life Pink coolant (never borehole water!).',
        obdCodes: ['Visual leak / pressure test'],
        estimatedUgx: 'UGX 180,000 – 380,000',
        targetModuleId: 'fielder-1nz-engine',
        targetPartId: 'nz-timing-chain',
      },
    ],
  },
  {
    id: 'fielder-oil-abs',
    vehicleId: 'toyota-corolla-fielder',
    code: 'OIL / ABS',
    name: 'Red Oil Can & Amber ABS / Brake (!) Lights',
    color: 'red',
    urgency: 'STOP IMMEDIATELY',
    whatItMeans:
      'Red Oil Can = critically low oil pressure (stop immediately!). Amber ABS alone = wheel speed sensor or hub tone ring damaged by Kampala murram potholes.',
    canDriveNote:
      'RED OIL CAN = SHUT ENGINE OFF IMMEDIATELY! Amber ABS alone = drive cautiously with longer braking distance to a workshop.',
    symptoms: [
      'Red oil can flickers at idle or on turns',
      'Amber ABS lit after pothole or hub job',
      'Clicking noise on full-lock turns + ABS',
    ],
    causes: [
      {
        rank: 1,
        title: 'Low 1NZ-FE Oil Level or Sludge-Blocked Sump Screen (Red Oil Can)',
        symptomTags: ['Red oil can flickers at idle or on turns'],
        likelihood: 'Critical Check',
        diyTest:
          'Pull the dipstick immediately on level ground! High-mileage 1NZ-FE engines burn oil if thick SAE 40/50 mineral oil clogged the piston rings.',
        fix: 'Top up 5W-30/10W-30 synthetic oil, inspect oil pressure switch for leaks, and drop sump to clean pickup screen if pressure stays low.',
        obdCodes: ['Mechanical oil pressure test'],
        estimatedUgx: 'UGX 120,000 – 260,000',
        targetModuleId: 'fielder-1nz-engine',
        targetPartId: 'nz-crank-pistons',
      },
      {
        rank: 2,
        title: 'Broken Front/Rear ABS Wheel Speed Sensor or Corroded Plug',
        symptomTags: ['Amber ABS lit after pothole or hub job', 'Clicking noise on full-lock turns + ABS'],
        likelihood: 'Very Common',
        diyTest:
          'Scan ABS module (C0200–C0215) to pinpoint exact wheel and inspect sensor wire behind the strut and outer CV boot.',
        fix: 'Clean red dust off sensor tip or replace damaged wheel speed sensor (and split CV joint if clicking on turns).',
        obdCodes: ['C0200', 'C0205', 'C0210', 'C0215'],
        estimatedUgx: 'UGX 80,000 – 160,000',
        targetModuleId: 'fielder-rhd-eps',
        targetPartId: 'eps-struts',
      },
    ],
  },

  // =========================================================================
  // ADDITIONAL TOYOTA AQUA / FIELDER HYBRID WARNING LIGHTS (3 MORE -> 4 TOTAL)
  // =========================================================================
  {
    id: 'aqua-12v-aux-no-ready',
    vehicleId: 'toyota-aqua-hybrid',
    code: 'NO READY',
    name: 'Car Refuses READY Mode + Dim Dash / Key Light (Weak 12V Aux)',
    color: 'amber',
    urgency: 'DRIVE WITH CARE',
    whatItMeans:
      'Most common "dead hybrid" false alarm in Kampala! The tiny 12V AGM auxiliary battery under the rear right seat is dead — so the hybrid computers cannot close the HV relays to enter READY mode.',
    canDriveNote:
      'Car will not shift into Drive until 12V is jumped from the front red fuse-box jump terminal (NEVER reverse polarity — destroys the UGX 2.5M inverter instantly!).',
    symptoms: [
      'Dash flickers, refuses READY after sitting 2 days',
      'Multiple false ABS + Hybrid warnings on startup',
      'Smart key not detected on push-start button',
    ],
    causes: [
      {
        rank: 1,
        title: 'Weak / Dead 12V AGM Auxiliary Battery Under Rear Seat (S34B20R)',
        symptomTags: ['Dash flickers, refuses READY after sitting 2 days', 'Multiple false ABS + Hybrid warnings on startup'],
        likelihood: 'Very Common',
        diyTest:
          'Check 12V voltage at the red jump post inside the front engine-bay fuse box — anything below 11.8V prevents the HV contactors from clicking ON!',
        fix: 'Jump-start carefully via the front engine-bay red terminal (positive) + strut bolt (ground), then replace the rear-seat 12V AGM auxiliary battery (S34B20R).',
        obdCodes: ['U0100', 'P0A0F (false low-12V codes)'],
        estimatedUgx: 'UGX 280,000 – 380,000 (12V Aux battery)',
        targetModuleId: 'aqua-hv-battery-inverter',
        targetPartId: 'hv-nimh-pack',
      },
      {
        rank: 2,
        title: 'Dead Smart Key CR1632/CR2032 Fob Battery',
        symptomTags: ['Smart key not detected on push-start button'],
        likelihood: 'Very Common',
        diyTest:
          'Hold the Toyota logo side of your key fob directly touching the START button while pressing the brake pedal — if it boots READY immediately, the fob coin battery is flat.',
        fix: 'Fit fresh Panasonic/Energizer coin cell inside the smart key fob.',
        obdCodes: ['Key Not Detected'],
        estimatedUgx: 'UGX 10,000 – 15,000',
        targetModuleId: 'aqua-hv-battery-inverter',
        targetPartId: 'hv-service-plug',
      },
    ],
  },
  {
    id: 'aqua-brake-regen',
    vehicleId: 'toyota-aqua-hybrid',
    code: 'ABS+(!)',
    name: 'Hybrid Brake Actuator / Regen Warning (ABS + VSC + (!))',
    color: 'amber',
    urgency: 'STOP IMMEDIATELY',
    whatItMeans:
      'The electro-hydraulic brake booster & accumulator pump lost pressure — regenerative braking turns off and brake pedal feels hard/wooden with longer stopping distance!',
    canDriveNote:
      'If the RED brake (!) light and continuous buzzer sound together, STOP safely — power brake assist has failed and requires heavy pedal force!',
    symptoms: [
      'Electric buzzing pump runs every 5–10 seconds',
      'Hard wooden brake pedal + ABS + VSC + (!)',
      'Light appeared after brake pad change without scan',
    ],
    causes: [
      {
        rank: 1,
        title: 'Internal Leak in Hybrid Brake Booster Accumulator Pump (C1391 / C1256)',
        symptomTags: ['Electric buzzing pump runs every 5–10 seconds', 'Hard wooden brake pedal + ABS + VSC + (!)'],
        likelihood: 'Very Common',
        diyTest:
          'Sit quietly with ignition ON (don’t touch brake pedal) — if the brake accumulator pump buzzes under the bonnet every 10–15 seconds, internal nitrogen/valve seals are leaking.',
        fix: 'Replace Toyota Aqua/Prius C brake actuator booster assembly and bleed using Techstream Linear Valve Offset Calibration.',
        obdCodes: ['C1391', 'C1252', 'C1256'],
        estimatedUgx: 'UGX 1.2M – 1.8M (Tested actuator + Techstream bleed)',
        targetModuleId: 'aqua-ecvt-powersplit',
        targetPartId: 'ecvt-mg2-traction',
      },
      {
        rank: 2,
        title: 'Missed Techstream Brake Bleed / Linear Valve Relearn After Pad Change',
        symptomTags: ['Light appeared after brake pad change without scan'],
        likelihood: 'Common',
        diyTest:
          'Ask if rear/front brake pads were pushed back while the 12V battery was connected and door opened (actuator auto-primed with caliper off!).',
        fix: 'Perform full Techstream ABS bleed & Linear Solenoid Offset Reset.',
        obdCodes: ['C1345', 'C1214'],
        estimatedUgx: 'UGX 50,000 – 90,000',
        targetModuleId: 'aqua-ecvt-powersplit',
        targetPartId: 'ecvt-mg2-traction',
      },
    ],
  },
  {
    id: 'aqua-maint-egr-coolant',
    vehicleId: 'toyota-aqua-hybrid',
    code: 'TEMP / P0301',
    name: 'Aqua Red Engine Coolant Temp & Cold-Start Knock (CEL)',
    color: 'red',
    urgency: 'STOP IMMEDIATELY',
    whatItMeans:
      'The beltless 1NZ-FXE electric engine water pump stalled (P261B) OR carbon-clogged EGR passages are causing violent morning misfire knock that mimics head gasket failure.',
    canDriveNote:
      'RED Coolant Light = STOP IMMEDIATELY! Driving a hybrid with a dead electric water pump blows the 1NZ-FXE head gasket within 5 minutes.',
    symptoms: [
      'Red thermometer flashes on dashboard',
      'Violent rattling knock on morning engine start',
      'P0401 / P0301 codes logged together',
    ],
    causes: [
      {
        rank: 1,
        title: 'Failed 12V Electric Engine Water Pump (P261B)',
        symptomTags: ['Red thermometer flashes on dashboard'],
        likelihood: 'Very Common',
        diyTest:
          'Scan for P261B (Coolant Pump B Control Performance) — the plastic magnetic rotor swells and jams inside the electric water pump after 150,000 km.',
        fix: 'Replace genuine Aisin electric engine water pump and bleed pink Toyota SLLC coolant in Maintenance Mode.',
        obdCodes: ['P261B'],
        estimatedUgx: 'UGX 380,000 – 550,000',
        targetModuleId: 'aqua-1nz-fxe-atkinson',
        targetPartId: 'fxe-electric-wp',
      },
      {
        rank: 2,
        title: 'Carbon-Clogged Cooled EGR Valve & Intake Manifold Ports',
        symptomTags: ['Violent rattling knock on morning engine start', 'P0401 / P0301 codes logged together'],
        likelihood: 'Very Common',
        diyTest:
          'Before condemning the head gasket or damper, unbolt the stainless EGR pipe and inspect for solid black soot blockage.',
        fix: 'Remove and decarbonize EGR valve, stainless EGR cooler, and all 4 intake manifold EGR passages.',
        obdCodes: ['P0401', 'P0301', 'P0302'],
        estimatedUgx: 'UGX 150,000 – 260,000 (Full EGR decoke)',
        targetModuleId: 'aqua-1nz-fxe-atkinson',
        targetPartId: 'fxe-cooled-egr',
      },
    ],
  },

  // =========================================================================
  // ADDITIONAL TOYOTA PRADO 1KD-FTV WARNING LIGHTS (3 MORE -> 4 TOTAL)
  // =========================================================================
  {
    id: 'prado-tbelt-150k',
    vehicleId: 'toyota-land-cruiser-prado',
    code: 'T-BELT',
    name: 'Amber T-BELT Timing Belt Replacement Lamp (150,000 km)',
    color: 'amber',
    urgency: 'SERVICE SOON',
    whatItMeans:
      'Every 150,000 km, the Prado 1KD-FTV odometer automatically triggers the amber T-BELT lamp to remind you to replace the front rubber camshaft timing belt BEFORE it snaps and bends all 16 valves!',
    canDriveNote:
      'Safe to drive calmly to a workshop — do NOT just reset the light without physically replacing the belt, idler bearing, and hydraulic tensioner!',
    symptoms: [
      'T-BELT turned on right at 150k / 300k km',
      'Belt was replaced, but T-BELT light still stays ON',
    ],
    causes: [
      {
        rank: 1,
        title: 'Due for 150,000 km 1KD-FTV Timing Belt, Tensioner & Idler Service',
        symptomTags: ['T-BELT turned on right at 150k / 300k km'],
        likelihood: 'Very Common',
        diyTest:
          'Unclip the upper plastic front timing cover (4× 10mm bolts) and inspect the rubber belt back for cracks or frayed edges.',
        fix: 'Replace with genuine Toyota timing belt, Koyo idler bearing, and hydraulic tensioner (~1 hour job on 1KD-FTV — super easy front access!).',
        obdCodes: ['Odometer 150,000 km counter'],
        estimatedUgx: 'UGX 380,000 – 550,000 (Genuine belt kit + labor)',
        targetModuleId: 'prado-1kd-diesel',
        targetPartId: 'kd-iron-block',
      },
      {
        rank: 2,
        title: 'Odometer T-BELT Counter Not Reset After Fitting New Belt',
        symptomTags: ['Belt was replaced, but T-BELT light still stays ON'],
        likelihood: 'Very Common',
        diyTest:
          'Confirm a fresh belt was genuinely fitted and marked with date/mileage sticker on the timing cover.',
        fix: 'Reset via odometer pin: Set display to ODO → Ignition OFF → Hold ODO button → Ignition ON (hold 5s) → Release & press once to show "15" (=150,000 km) → Hold 5s until ODO returns!',
        obdCodes: ['Cluster ODO reset sequence'],
        estimatedUgx: 'UGX 0 (2-minute DIY reset)',
        targetModuleId: 'prado-1kd-diesel',
        targetPartId: 'kd-iron-block',
      },
    ],
  },
  {
    id: 'prado-4lo-center-diff',
    vehicleId: 'toyota-land-cruiser-prado',
    code: '4LO / CDL',
    name: 'Flashing 4LO / Center Diff Lock Indicator',
    color: 'amber',
    urgency: 'DRIVE WITH CARE',
    whatItMeans:
      'Either the 4WD transfer case electric shift actuator motor is stuck in mud/moisture, OR Toyota deliberately flashes 4LO + VSC OFF to alert you to an engine/diesel fault code!',
    canDriveNote:
      'Never force sharp turns on dry tarmac if Center Diff Lock is actually engaged (you will feel tyre scrubbing). Scan Engine + 4WD modules first.',
    symptoms: [
      '4LO flashing alongside Check Engine + VSC OFF',
      'Won’t engage or disengage L4L after upcountry mud',
      'Driveline clunk when taking off at traffic lights',
    ],
    causes: [
      {
        rank: 1,
        title: 'Engine / Turbo / SCV Fault Code Triggering 4LO + VSC Limp Flash',
        symptomTags: ['4LO flashing alongside Check Engine + VSC OFF'],
        likelihood: 'Very Common',
        diyTest:
          'If Check Engine is ALSO lit, the transfer case itself is fine! Toyota disables 4LO/VSC whenever an engine code (P0046, P0087, P0400) sets.',
        fix: 'Read and repair the engine/fuel fault code first — clearing the engine code immediately stops 4LO from flashing.',
        obdCodes: ['P0046', 'P0087', 'C1201'],
        estimatedUgx: 'UGX 30,000 (Scan) – varies by engine fix',
        targetModuleId: 'prado-4wd-transfer',
        targetPartId: 'tcase-center-diff',
      },
      {
        rank: 2,
        title: 'Seized Transfer Case Shift Actuator Motor or Dirty Limit Switches',
        symptomTags: ['Won’t engage or disengage L4L after upcountry mud'],
        likelihood: 'Common',
        diyTest:
          'Shift main transmission to Neutral (N) at a full stop, switch H4↔L4, and listen beneath the center console for the electric actuator motor whirring.',
        fix: 'Clean/reseal actuator breather hose, exercise the shift motor, and verify 75W-90 transfer case oil is clean (no water ingress).',
        obdCodes: ['C1290', 'P1718'],
        estimatedUgx: 'UGX 180,000 – 450,000',
        targetModuleId: 'prado-4wd-transfer',
        targetPartId: 'tcase-low-planetary',
      },
      {
        rank: 3,
        title: 'Dry Propshaft Slip Yokes & U-Joint Spiders (Takeoff Clunk)',
        symptomTags: ['Driveline clunk when taking off at traffic lights'],
        likelihood: 'Very Common',
        diyTest:
          'Check grease nipples on both front and rear propeller shafts — dry splines bind under braking and slam when releasing the brake.',
        fix: 'Pump Moly EP2 grease into all 6 propshaft grease nipples every 5,000–10,000 km.',
        obdCodes: ['Preventive maintenance'],
        estimatedUgx: 'UGX 25,000 – 40,000',
        targetModuleId: 'prado-4wd-transfer',
        targetPartId: 'tcase-propshafts',
      },
    ],
  },
  {
    id: 'prado-oil-level-amber',
    vehicleId: 'toyota-land-cruiser-prado',
    code: 'OIL LVL',
    name: 'Amber Oil Level (Wave) vs. Red Oil Pressure Warning',
    color: 'red',
    urgency: 'STOP IMMEDIATELY',
    whatItMeans:
      'AMBER oil can with waves = sump oil level dropped ~1.5L below full. RED oil can = ZERO oil pressure — on a 1KD-FTV, this is the #1 sign of a carbon-clogged oil pickup strainer from leaking copper injector washers!',
    canDriveNote:
      'AMBER = top up immediately. RED = SHUT ENGINE OFF IN 5 SECONDS — do NOT restart until the sump pickup strainer is inspected!',
    symptoms: [
      'Red oil pressure light takes 3+ secs to turn off cold',
      'Amber wavy oil level lamp comes on highway',
      'Smoke puffing out of open oil filler cap at idle',
    ],
    causes: [
      {
        rank: 1,
        title: 'Carbon-Clogged 1KD-FTV Oil Pickup Strainer (Injector Seal Blow-By)',
        symptomTags: ['Red oil pressure light takes 3+ secs to turn off cold', 'Smoke puffing out of open oil filler cap at idle'],
        likelihood: 'Critical Check',
        diyTest:
          'Open the oil filler cap with engine idling — heavy pulsing white smoke confirms leaking copper injector washers turning sump oil into hard carbon!',
        fix: 'Drop lower oil pan immediately, replace clogged pickup strainer, and install 4× updated OEM Toyota copper injector seating washers.',
        obdCodes: ['Critical 1KD-FTV Inspection'],
        estimatedUgx: 'UGX 220,000 – 420,000 (Engine-saving job!)',
        targetModuleId: 'prado-1kd-diesel',
        targetPartId: 'kd-common-rail',
      },
      {
        rank: 2,
        title: 'Low Engine Oil Level (Turbo Seal / High-Mileage Consumption)',
        symptomTags: ['Amber wavy oil level lamp comes on highway'],
        likelihood: 'Common',
        diyTest:
          'Check dipstick on level ground (1KD-FTV takes ~7.0L with filter). Inspect intercooler hoses for excess oil pooling.',
        fix: 'Top up genuine 5W-30/10W-30 diesel oil (API CF-4/ACEA C2) and monitor consumption over 1,000 km.',
        obdCodes: ['Oil level sensor switch'],
        estimatedUgx: 'UGX 50,000 – 180,000',
        targetModuleId: 'prado-1kd-diesel',
        targetPartId: 'kd-vnt-turbo',
      },
    ],
  },

  // =========================================================================
  // ADDITIONAL SUBARU FORESTER / IMPREZA WARNING LIGHTS (3 MORE -> 4 TOTAL)
  // =========================================================================
  {
    id: 'subaru-coolant-blue-red',
    vehicleId: 'subaru-forester-fb20',
    code: 'TEMP',
    name: 'Boxer Coolant Lamp (Blue Warmup vs. Red Flashing Overheat)',
    color: 'red',
    urgency: 'STOP IMMEDIATELY',
    whatItMeans:
      'BLUE thermometer on morning start = normal Boxer warmup. FLASHING or SOLID RED thermometer = Boxer overheating! Horizontal aluminum cylinder heads warp VERY fast if driven red.',
    canDriveNote:
      'BLUE = normal. RED = PULL OVER AND SHUT OFF IMMEDIATELY! Never pour cold water into a boiling hot Subaru radiator (cracks the aluminum block!).',
    symptoms: [
      'Blue light turns off after 3 mins (normal)',
      'Red light flashes + overflow tank bubbling',
      'Cabin heater blows stone cold at idle',
    ],
    causes: [
      {
        rank: 1,
        title: 'Blown Boxer Horizontal Head Gasket Pushing Exhaust Gas Into Coolant',
        symptomTags: ['Red light flashes + overflow tank bubbling', 'Cabin heater blows stone cold at idle'],
        likelihood: 'Very Common',
        diyTest:
          'With radiator cap off (cold start) or looking into the plastic overflow bottle, continuous bubbles rising with revs + sweet exhaust smell confirm head gasket breach.',
        fix: 'Confirm with block-tester chemical sniff test, skim both horizontal heads, and install genuine multi-layer steel (MLS) Subaru head gaskets.',
        obdCodes: ['Combustion leak sniff test'],
        estimatedUgx: 'UGX 1.2M – 2.4M',
        targetModuleId: 'subaru-boxer-engine',
        targetPartId: 'sub-head-gaskets',
      },
      {
        rank: 2,
        title: 'Weak 1.1-Bar Radiator Cap, Cracked Plastic Top Tank or Stuck Thermostat',
        symptomTags: ['Red light flashes + overflow tank bubbling'],
        likelihood: 'Common',
        diyTest:
          'Inspect the plastic top radiator tank seam for hairline cracks and verify both electric cooling fans run with A/C switched ON.',
        fix: 'Fit genuine Subaru 1.1-bar cap, OEM 78°C thermostat, or aluminum-core radiator and bleed with a spill-free funnel.',
        obdCodes: ['Pressure test 1.1 bar'],
        estimatedUgx: 'UGX 60,000 (cap) – 480,000 (radiator)',
        targetModuleId: 'subaru-boxer-engine',
        targetPartId: 'sub-boxer-block',
      },
    ],
  },
  {
    id: 'subaru-oil-amber-fb20',
    vehicleId: 'subaru-forester-fb20',
    code: 'OIL LVL',
    name: 'Amber Low Engine Oil Level Light (FB20 Classic Warning)',
    color: 'amber',
    urgency: 'DRIVE WITH CARE',
    whatItMeans:
      '2011–2016 FB20 timing-chain Boxers are famous for consuming 0.5–1.0L of oil every 3,000–5,000 km! When the amber oil-can-with-wave lights up, sump oil is ~1 liter low.',
    canDriveNote:
      'Stop at the next fuel station and top up 0W-20 / 5W-30 full synthetic immediately! If it turns RED (pressure), stop the engine at once.',
    symptoms: [
      'Amber wavy oil lamp lights up on highway hills',
      'Dipstick at bottom dot despite no ground leaks',
      'Oil filter sits upright on top front of engine',
    ],
    causes: [
      {
        rank: 1,
        title: 'Normal FB20 Low-Tension Oil Control Ring Consumption + Sticking PCV Valve',
        symptomTags: ['Amber wavy oil lamp lights up on highway hills', 'Dipstick at bottom dot despite no ground leaks'],
        likelihood: 'Very Common',
        diyTest:
          'Pull the yellow dipstick every 2nd fuel fill! Also shake the PCV valve screwed into the rear of the block — if it does not rattle freely, crankcase pressure pushes oil into the intake.',
        fix: 'Top up 5W-30 full synthetic (slightly thicker than 0W-20 cuts Kampala heat consumption), replace clogged PCV valve, and carry 1L spare oil in the boot.',
        obdCodes: ['Oil level float switch'],
        estimatedUgx: 'UGX 45,000 (1L oil) – 85,000 (PCV valve)',
        targetModuleId: 'subaru-boxer-engine',
        targetPartId: 'sub-boxer-block',
      },
      {
        rank: 2,
        title: 'Weeping Horizontal Cam Carrier / Valve Cover Half-Moon Seals',
        symptomTags: ['Oil filter sits upright on top front of engine'],
        likelihood: 'Common',
        diyTest:
          'Smell burnt oil at traffic lights — horizontal valve covers drip directly onto the hot exhaust manifold right underneath!',
        fix: 'Reseal horizontal valve cover gaskets & spark plug tube seals (and fit fresh NGK iridium plugs at the same time).',
        obdCodes: ['Visual oil drip on exhaust'],
        estimatedUgx: 'UGX 220,000 – 420,000',
        targetModuleId: 'subaru-boxer-engine',
        targetPartId: 'sub-head-gaskets',
      },
    ],
  },
  {
    id: 'subaru-cel-cruise',
    vehicleId: 'subaru-forester-fb20',
    code: 'CEL+CRUISE',
    name: 'Check Engine + Flashing CRUISE Light',
    color: 'amber',
    urgency: 'DRIVE WITH CARE',
    whatItMeans:
      'Subaru deliberately flashes the green/amber CRUISE light (and lights Traction/VDC) whenever ANY Check Engine code triggers — Cruise Control itself is NOT broken!',
    canDriveNote:
      'Safe to drive calmly if Check Engine is solid and car runs smoothly. Check your fuel filler cap first before paying for diagnostics!',
    symptoms: [
      'Appeared right after refuelling at a petrol station',
      'P0420 Catalytic Efficiency code on Uganda fuel',
      'Rough cold start + Secondary Air Pump code',
    ],
    causes: [
      {
        rank: 1,
        title: 'Loose Fuel Filler Cap (EVAP Leak P0455 / P0457)',
        symptomTags: ['Appeared right after refuelling at a petrol station'],
        likelihood: 'Very Common',
        diyTest:
          'Check if the fuel cap clicks tightly 3 times and inspect its rubber O-ring for cracks.',
        fix: 'Tighten/replace fuel cap and clear code (or drive 3–4 full warm-up cycles).',
        obdCodes: ['P0455', 'P0457'],
        estimatedUgx: 'UGX 0 – 45,000',
        targetModuleId: 'subaru-boxer-engine',
        targetPartId: 'sub-intake-crossover',
      },
      {
        rank: 2,
        title: 'Lazy Air-Fuel Ratio / Downstream O2 Sensor or P0420 Catalyst',
        symptomTags: ['P0420 Catalytic Efficiency code on Uganda fuel'],
        likelihood: 'Very Common',
        diyTest:
          'Read live upstream A/F sensor and downstream O2 sensor waveforms on OBD scanner — check for exhaust manifold flange leaks first.',
        fix: 'Fix exhaust gasket leaks and replace faulty Denso upstream/downstream O2 sensor.',
        obdCodes: ['P0420', 'P0137', 'P0171'],
        estimatedUgx: 'UGX 240,000 – 420,000',
        targetModuleId: 'subaru-boxer-engine',
        targetPartId: 'sub-intake-crossover',
      },
    ],
  },

  // =========================================================================
  // ADDITIONAL MAZDA CX-5 / DEMIO WARNING LIGHTS (3 MORE -> 4 TOTAL)
  // =========================================================================
  {
    id: 'mazda-red-oil-dpf',
    vehicleId: 'mazda-cx5-skyactiv',
    code: 'OIL / X',
    name: 'Red Oil Pressure Warning & Dipstick X-Mark Dilution (SKYACTIV-D)',
    color: 'red',
    urgency: 'STOP IMMEDIATELY',
    whatItMeans:
      'CRITICAL ON MAZDA 2.2D & 1.5D: Aborted Kampala DPF regens pump unburnt diesel into the oil sump until oil rises to the X mark, thinning oil and clogging the oil pickup strainer with injector-washer carbon!',
    canDriveNote:
      'STOP ENGINE IMMEDIATELY! Driving with diluted oil or low oil pressure spins the twin-turbo bearings and crankshaft within kilometers!',
    symptoms: [
      'Oil level on dipstick is ABOVE Max / near X mark',
      'Red Oil Pressure warning + turbo whine',
      'Heavy white/blue smoke + rough idle',
    ],
    causes: [
      {
        rank: 1,
        title: 'Diesel Oil Dilution (Past Dipstick X-Mark) + Clogged Oil Pickup Strainer',
        symptomTags: ['Oil level on dipstick is ABOVE Max / near X mark', 'Red Oil Pressure warning + turbo whine'],
        likelihood: 'Critical Check',
        diyTest:
          'Pull engine oil dipstick immediately — smell for strong diesel odor and check if the fluid sits near the stamped X mark above FULL!',
        fix: 'Drain diluted oil IMMEDIATELY, drop sump to inspect/clean oil pickup mesh, fit 4× updated copper injector washers, refill low-SAPS ACEA C3 5W-30 oil, and reset oil-dilution counter via FORScan!',
        obdCodes: ['P0524', 'P253F', 'P2458'],
        estimatedUgx: 'UGX 280,000 – 650,000 (Engine-saving service)',
        targetModuleId: 'mazda-skyactiv-engine',
        targetPartId: 'maz-gdi-rail',
      },
      {
        rank: 2,
        title: 'Failed Exhaust Gas Pressure Sensor #1 Causing Endless DPF Regens',
        symptomTags: ['Heavy white/blue smoke + rough idle', 'Oil level on dipstick is ABOVE Max / near X mark'],
        likelihood: 'Very Common',
        diyTest:
          'Check FORScan for P0471 / P0472 — faulty exhaust pressure sensor tricks the ECU into injecting extra diesel continuously.',
        fix: 'Install updated genuine Mazda metal-body Exhaust Pressure Sensor #1 + clean sensor pipe.',
        obdCodes: ['P0471', 'P0472', 'P0473'],
        estimatedUgx: 'UGX 240,000 – 380,000',
        targetModuleId: 'mazda-skyactiv-engine',
        targetPartId: 'maz-421-header',
      },
    ],
  },
  {
    id: 'mazda-epb-brake',
    vehicleId: 'mazda-cx5-skyactiv',
    code: 'EPB / (!)',
    name: 'Electric Parking Brake (EPB) Flashing Warning Light',
    color: 'amber',
    urgency: 'DRIVE WITH CARE',
    whatItMeans:
      'Rear Electric Parking Brake caliper actuator jammed, lost calibration, or was damaged by a mechanic forcing the rear piston back with a G-clamp without activating Mazda EPB Maintenance Mode!',
    canDriveNote:
      'Verify both rear wheels spin freely (not locked hot!) before driving slowly to a workshop.',
    symptoms: [
      'Flashing EPB right after rear brake pad change',
      'One rear wheel hot / dragging after releasing brake',
      'EPB light + low battery warning together',
    ],
    causes: [
      {
        rank: 1,
        title: 'Rear Pads Changed Without Mazda EPB Maintenance Mode',
        symptomTags: ['Flashing EPB right after rear brake pad change', 'One rear wheel hot / dragging after releasing brake'],
        likelihood: 'Very Common',
        diyTest:
          'Ask if the mechanic pressed the rear caliper piston back manually instead of running Maintenance Mode (Ignition ON, press accelerator + push EPB switch down, press Start 3×).',
        fix: 'Exit/re-run EPB Maintenance Mode via switch or FORScan; if the plastic internal actuator gear cracked from a G-clamp, replace the rear EPB caliper motor.',
        obdCodes: ['C2005', 'C2007', 'C2008'],
        estimatedUgx: 'UGX 40,000 (Reset) – 420,000 (Rear EPB motor)',
        targetModuleId: 'mazda-rhd-chassis',
        targetPartId: 'maz-front-suspension',
      },
      {
        rank: 2,
        title: 'Weak Q-85 Battery Dropping Voltage While Applying EPB',
        symptomTags: ['EPB light + low battery warning together'],
        likelihood: 'Common',
        diyTest:
          'Test battery cranking voltage — dual EPB motors pull high current on shutdown.',
        fix: 'Charge/replace Q-85 EFB battery and clear EPB voltage fault codes.',
        obdCodes: ['U3003'],
        estimatedUgx: 'UGX 40,000 – 480,000',
        targetModuleId: 'mazda-rhd-chassis',
        targetPartId: 'maz-ieloop-battery',
      },
    ],
  },
  {
    id: 'mazda-keyless-charging',
    vehicleId: 'mazda-cx5-skyactiv',
    code: 'KEY / CHG',
    name: 'Red Key Light & Charging / i-ELOOP System Malfunction',
    color: 'red',
    urgency: 'DRIVE WITH CARE',
    whatItMeans:
      'Red Key icon = weak key fob battery or push-start antenna glitch. "Charging System Malfunction" = slipping alternator belt, failing variable-voltage alternator, or discharged i-ELOOP capacitor/Q-85 battery.',
    canDriveNote:
      'Red Key alone is safe to drive once running (hold key fob against START button if needed). "Charging System Malfunction" = turn off A/C and check belt/voltage immediately!',
    symptoms: [
      'Red key icon flashes while driving',
      'Charging System Malfunction banner on dash',
      'Amber i-Stop + Battery warning after short trips',
    ],
    causes: [
      {
        rank: 1,
        title: 'Weak Key Fob CR2025 Battery (Red Key Lamp)',
        symptomTags: ['Red key icon flashes while driving'],
        likelihood: 'Very Common',
        diyTest:
          'Hold the Mazda key fob directly against the Push-Start button — if the green light turns on immediately, replace the CR2025 coin battery inside the fob.',
        fix: 'Fit fresh CR2025 lithium coin cell in smart key fob.',
        obdCodes: ['Key Battery Low'],
        estimatedUgx: 'UGX 10,000 – 15,000',
        targetModuleId: 'mazda-rhd-chassis',
        targetPartId: 'maz-ieloop-battery',
      },
      {
        rank: 2,
        title: 'Weak Q-85 EFB Battery, Stretched Belt or i-ELOOP Smart Alternator Fault',
        symptomTags: ['Charging System Malfunction banner on dash', 'Amber i-Stop + Battery warning after short trips'],
        likelihood: 'Common',
        diyTest:
          'Check belt tensioner and measure battery voltage at idle (13.6–14.5V) plus Battery State-of-Charge (BATT_SOC) in FORScan.',
        fix: 'Replace cracked drive belt / tensioner, charge or fit genuine Q-85 EFB battery, and run BMS reset.',
        obdCodes: ['P0A8D', 'P0620', 'U0120'],
        estimatedUgx: 'UGX 120,000 – 520,000',
        targetModuleId: 'mazda-rhd-chassis',
        targetPartId: 'maz-ieloop-battery',
      },
    ],
  },
];

export function getDashLightsByVehicle(vehicleId: string): DashWarningLight[] {
  return DASH_WARNING_LIGHTS.filter((l) => l.vehicleId === vehicleId);
}
