import type { ModuleId, QuizQuestion } from '@/types/polo';

export const MODULE_QUIZZES: Record<ModuleId, QuizQuestion[]> = {
  'bts-engine': [
    {
      id: 'bts-q1',
      uvtabUnit: 'UVTAB NCAM-01 · 4-Stroke Engine Mechanical',
      scenario:
        'A Kampala VW Polo 9N3 1.6 BTS rattles loudly for 3 seconds on cold morning start-up and logs P0016 (Cam/Crank Correlation). What is the primary mechanical cause?',
      options: [
        'Stretched timing chain and weak hydraulic chain tensioner',
        'Worn alternator drive belt slipping on the A/C pulley',
        'Clogged cabin pollen filter restricting intake airflow',
        'Low green power steering fluid in the TRW reservoir',
      ],
      correctIndex: 0,
      explanation:
        'The EA111 BTS uses a simplex timing chain tensioned by engine oil pressure. Elongated links or a tired tensioner cause cold-start rattle and cam/crank phase lag (P0016).',
      obdHint: 'P0016 · Check timing marks before valves bend',
    },
    {
      id: 'bts-q2',
      uvtabUnit: 'DIT Worker’s PAS · Ignition Diagnostics',
      scenario:
        'The Polo misfires sharply under load climbing Makerere Hill and VCDS shows P0303 (Cylinder 3 Misfire). Which 5-minute Kisekka-proof test confirms a dead coil-on-plug (COP)?',
      options: [
        'Drain the gearbox ATF and inspect for metal shavings',
        'Swap Cylinder 3 ignition coil with Cylinder 1 and see if the code moves to P0301',
        'Disconnect the battery while the engine is idling',
        'Spray water onto the oxygen sensor wiring loom',
      ],
      correctIndex: 1,
      explanation:
        'Swapping the pencil coil from Cyl 3 to Cyl 1 isolates ignition vs. fuel/compression immediately. If P0303 becomes P0301, replace the coil pack.',
      obdHint: 'P0303 → P0301 coil swap test',
    },
    {
      id: 'bts-q3',
      uvtabUnit: 'UVTAB NCAM-02 · Lubrication & Fuel',
      scenario:
        'What is the firing order of the 1.6L 16V BTS inline-four engine, and which oil specification protects its hydraulic lifters in Kampala traffic?',
      options: [
        '1-2-3-4 using SAE 40 mono-grade oil',
        '1-3-4-2 using VW 502.00 / 5W-40 full synthetic oil',
        '1-4-3-2 using Dexron III transmission fluid',
        '1-2-4-3 using 20W-50 mineral heavy-duty diesel oil',
      ],
      correctIndex: 1,
      explanation:
        'All VW EA111 4-cylinder engines fire 1-3-4-2 and require VW 502.00 (5W-40 synthetic) so the hydraulic lash adjusters and chain tensioner prime cleanly.',
    },
  ],
  'gearbox-09g': [
    {
      id: '09g-q1',
      uvtabUnit: 'UVTAB NCAM-03 · Automatic Transmission',
      scenario:
        'A VW Polo 9N3 09G 6-speed automatic shifts smoothly when cold, but flares and bangs harshly on the 2→3 and 3→4 upshifts after 25 minutes in Kampala jam. What is the textbook root cause?',
      options: [
        'Heat-soaked N92/N93 linear pressure solenoids in the valve body & degraded JWS 3309 ATF',
        'Worn rear drum brake shoes dragging on the hub',
        'Faulty windshield washer pump relay',
        'Air trapped in the power steering rack boots',
      ],
      correctIndex: 0,
      explanation:
        'The Aisin TF-60SN (VW 09G) valve body suffers solenoid bore wear and sticking linear solenoids once ATF exceeds 90°C. Fresh JWS 3309 fluid and valve body/solenoid overhaul cure hot flare.',
      obdHint: '00264 / P0741 · Check ATF temp 35–45°C',
    },
    {
      id: '09g-q2',
      uvtabUnit: 'DIT Worker’s PAS · Fluid Servicing',
      scenario:
        'At what ATF temperature must you open the 09G standpipe overflow plug (with engine idling in Park) to set the exact fluid level?',
      options: [
        'Engine off and stone cold (20°C)',
        '35°C – 45°C verified via VCDS Measuring Block 006',
        '110°C immediately after highway driving',
        'Level does not depend on temperature',
      ],
      correctIndex: 1,
      explanation:
        'Thermal expansion changes ATF volume significantly. Setting the 09G level at 35–45°C with the engine running in P prevents both underfill slipping and overfill foaming.',
    },
    {
      id: '09g-q3',
      uvtabUnit: 'UVTAB NCAM-03 · Transmission Fluids',
      scenario:
        'Which ATF specification is mandatory for the Polo 9N3 Aisin 09G automatic gearbox?',
      options: [
        'VW G 055 025 A2 / Toyota T-IV (JWS 3309)',
        'Standard cheap Dexron II red hydraulic oil',
        '80W-90 hypoid manual gear oil',
        'DOT 4 brake fluid',
      ],
      correctIndex: 0,
      explanation:
        'Using Dexron II/III destroys the 09G clutch friction modifiers. Always use genuine JWS 3309 / G 055 025 A2 fluid.',
    },
  ],
  'sensor-map': [
    {
      id: 'sen-q1',
      uvtabUnit: 'UVTAB NCAM-04 · Automotive Electronics',
      scenario:
        'The Polo cranks strongly but refuses to fire, and the tachometer needle stays completely dead at 0 RPM while cranking. Which sensor is most likely open-circuit?',
      options: [
        'G28 Engine Speed (Crankshaft Position) Sensor',
        'Outside ambient air temperature sensor',
        'Rear left ABS wheel speed sensor',
        'Brake light switch under the pedal',
      ],
      correctIndex: 0,
      explanation:
        'Without a valid G28 crankshaft RPM signal, the Magneti Marelli ECU cuts both spark and injector pulse for safety.',
      obdHint: 'P0322 · G28 No Signal',
    },
    {
      id: 'sen-q2',
      uvtabUnit: 'DIT Worker’s PAS · Fuel Trim Diagnosis',
      scenario:
        'A Polo 1.6 BTS has high idle hunting (800–1,400 RPM) after a mechanic cleaned the J338 electronic throttle body without disconnecting the battery or running VCDS. What step was missed?',
      options: [
        'Throttle Body Alignment (TBA) Basic Setting in VCDS Group 060',
        'Replacing the catalytic converter immediately',
        'Draining the engine coolant',
        'Tightening the wheel lug bolts',
      ],
      correctIndex: 0,
      explanation:
        'Cleaning carbon off the butterfly plate changes its minimum airflow angle. Running Basic Setting 060 re-teaches the ECU the closed-stop potentiometers.',
    },
    {
      id: 'sen-q3',
      uvtabUnit: 'UVTAB NCAM-04 · Emissions & Fuel Quality',
      scenario:
        'What does a slow-switching upstream G39 Lambda (O2) sensor cause in Ugandan stop-and-go driving?',
      options: [
        'Rich fuel mixture, black exhaust soot, and heavy fuel consumption',
        'Steering wheel locking while turning left',
        'Automatic gearbox stuck in Reverse only',
        'Headlights dimming when braking',
      ],
      correctIndex: 0,
      explanation:
        'A lazy upstream O2 sensor prevents accurate closed-loop stoichiometric control, driving Long-Term Fuel Trim rich and wasting fuel.',
      obdHint: 'P0133 · O2 Sensor Slow Response',
    },
  ],
  'steering-suspension': [
    {
      id: 'str-q1',
      uvtabUnit: 'UVTAB NCAM-05 · Steering & Suspension',
      scenario:
        'A Right-Hand Drive Polo 9N3 clunks loudly over Kampala humps and wanders under braking. On the lift, the rear bush of the front lower control arm has torn void rubber. What is the best Uganda upgrade?',
      options: [
        'Press in solid rubber Seat Ibiza Cupra (6LL 407 183) console bushes',
        'Weld the control arm directly to the aluminum console',
        'Remove the anti-roll bar drop links permanently',
        'Fill the torn bush with wheel bearing grease',
      ],
      correctIndex: 0,
      explanation:
        'Standard 2-web Polo console bushes tear quickly on murram and speed humps. Solid 6LL Cupra bushes bolt straight in and last 3–4× longer.',
    },
    {
      id: 'str-q2',
      uvtabUnit: 'DIT Worker’s PAS · Electro-Hydraulic Steering',
      scenario:
        'The amber steering wheel warning light comes on and steering turns heavy on a Polo 9N3 with TRW EHPS. You find red ATF poured into the power steering reservoir. What happened?',
      options: [
        'Wrong fluid — red ATF swells TRW seals and overheats the electric pump; flush with green VW G 004 000 M2',
        'Normal condition — TRW pumps use red ATF Dexron III',
        'The car needs rear brake pads replaced',
        'The radiator fan fuse has blown',
      ],
      correctIndex: 0,
      explanation:
        'VW 9N3 TRW/Koyo EHPS systems strictly require green pentosin/CHF fluid (G 004 000 M2), never red ATF.',
      obdHint: '00566 / 01288 · Check battery voltage & G250 angle sensor',
    },
    {
      id: 'str-q3',
      uvtabUnit: 'UVTAB NCAM-05 · RHD Layout',
      scenario:
        'On a Right-Hand Drive (RHD) Ugandan Polo 9N3, which side of the steering rack houses the input pinion shaft and G250 steering angle sensor?',
      options: [
        'Right (offside / driver) side of the vehicle',
        'Left (nearside / passenger) side of the vehicle',
        'Dead center behind the exhaust manifold',
        'Mounted on the rear torsion beam axle',
      ],
      correctIndex: 0,
      explanation:
        'RHD vehicles place the steering column, intermediate U-joint shaft, and rack input pinion on the right-hand driver side.',
    },
  ],
  'cooling-charging': [
    {
      id: 'col-q1',
      uvtabUnit: 'UVTAB NCAM-06 · Cooling & Electrical',
      scenario:
        'A Polo 9N3 overheats in Kampala traffic with the radiator fans dead, yet the battery light is off. Where is the #1 hidden fault on 9N3 electricals?',
      options: [
        'Hairline crack in the 40A/50A strip fuses mounted on top of the battery fuse box',
        'Low windshield washer fluid level',
        'Worn front wiper blades',
        'Missing spare wheel jack',
      ],
      correctIndex: 0,
      explanation:
        'The 9N3 battery-top strip fuses develop invisible hairline cracks from heat/vibration, cutting power to the J293 fan control module and ABS pump.',
    },
    {
      id: 'col-q2',
      uvtabUnit: 'DIT Worker’s PAS · Coolant Chemistry',
      scenario:
        'Why should you never mix plain borehole water or green silicate coolant into a VW Polo 9N3 cooling system?',
      options: [
        'It gels with pink G12/G13 OAT coolant, corrodes the aluminum cylinder head, and clogs the heater core',
        'It makes the tyres wear unevenly',
        'It causes the horn to stop working',
        'It increases engine horsepower excessively',
      ],
      correctIndex: 0,
      explanation:
        'Mixing incompatible coolants forms brown sludge that blocks the radiator and eats aluminum water pump impellers. Always use 50/50 pink G12+/G13 with distilled water.',
    },
    {
      id: 'col-q3',
      uvtabUnit: 'UVTAB NCAM-06 · Charging System',
      scenario:
        'What is the healthy charging voltage measured across the battery terminals at idle with headlights and A/C switched ON?',
      options: [
        '11.2 V – 11.8 V',
        '13.8 V – 14.4 V',
        '16.5 V – 18.0 V',
        '9.0 V – 10.5 V',
      ],
      correctIndex: 1,
      explanation:
        'A healthy Bosch/Valeo alternator regulator maintains 13.8–14.4V under load. Below 13.2V indicates worn brushes, diode failure, or corroded battery-top alternator cable.',
    },
  ],
  'fielder-1nz-engine': [
    {
      id: 'f1nz-q1',
      uvtabUnit: 'UVTAB NCAM-02 · VVT-i Engine Systems',
      scenario:
        'A Kampala Toyota Corolla Fielder (1NZ-FE) idles roughly, loses power above 3,000 RPM, and triggers P0011 (VVT-i System Over-Advanced). What cheap maintenance item should be inspected first?',
      options: [
        'Oil Control Valve (OCV) spool and tiny mesh strainer filter clogged with sludge',
        'Rear tail-light bulbs',
        'Fuel tank filler cap tether',
        'Front passenger seat belt pretensioner',
      ],
      correctIndex: 0,
      explanation:
        'Missed oil changes clog the tiny VVT-i mesh screen beneath the alternator, starving the OCV and jamming cam timing.',
      obdHint: 'P0011 / P1349 · Clean OCV mesh filter & use 5W-30',
    },
    {
      id: 'f1nz-q2',
      uvtabUnit: 'DIT Worker’s PAS · Fuel Injection',
      scenario:
        'A Toyota Probox / Fielder 1NZ-FE drinks excess fuel and logs P0171 (System Too Lean Bank 1) after driving dusty murram roads. What is the first 2-minute check?',
      options: [
        'Dust-coated Mass Air Flow (MAF) hot-wire sensor and cracked intake boot',
        'Replacing all four shock absorbers',
        'Flushing the brake master cylinder',
        'Adjusting the handbrake cable',
      ],
      correctIndex: 0,
      explanation:
        'Uganda red dust bypasses cheap paper air filters and coats the MAF hot wire, causing under-reported airflow and P0171 lean trims.',
      obdHint: 'P0171 · Clean MAF with dedicated MAF spray only',
    },
    {
      id: 'f1nz-q3',
      uvtabUnit: 'UVTAB NCAM-02 · Ignition Maintenance',
      scenario:
        'What is the recommended engine oil viscosity for a healthy 1NZ-FE engine with VVT-i in Uganda’s warm climate?',
      options: [
        '5W-30 API SN/SP full synthetic (or 10W-30 on high-mileage units)',
        'SAE 50 thick mono-grade oil',
        'CVT-FE transmission fluid',
        '85W-140 differential oil',
      ],
      correctIndex: 0,
      explanation:
        'Thick 20W-50/SAE 50 oil starves the narrow VVT-i oil galleries and timing chain tensioner, causing chain stretch and P1349 faults.',
    },
  ],
  'fielder-super-cvti': [
    {
      id: 'fcvt-q1',
      uvtabUnit: 'UVTAB NCAM-03 · CVT Drivetrain',
      scenario:
        'A Kampala Fielder (K311/K313 Super CVT-i) starts shuddering violently at 25–40 km/h one week after a cheap roadside service. What fatal fluid mistake was most likely made?',
      options: [
        'Regular red ATF (Type T-IV / Dexron) was poured in instead of Toyota Genuine CVT Fluid TC/FE',
        'Too much windshield washer fluid was added',
        'The tyre pressures were set to 32 PSI',
        'The cabin air filter was installed upside down',
      ],
      correctIndex: 0,
      explanation:
        'CVTs rely on high metal-to-metal traction friction between the steel push-belt and conical pulleys. Red ATF makes the belt slip and score the sheaves!',
      obdHint: 'P0841 / P2757 · Immediate double drain-and-fill with Toyota CVT-FE',
    },
    {
      id: 'fcvt-q2',
      uvtabUnit: 'DIT Worker’s PAS · CVT Mechanics',
      scenario:
        'How does the Toyota Super CVT-i steel push-belt actually transmit torque from the primary pulley to the secondary pulley?',
      options: [
        'By compression (pushing) of ~400 stacked steel elements held by tension bands',
        'By stretching a rubber V-belt like an alternator belt',
        'By meshing cast-iron spur gears directly',
        'By magnetic induction with no physical contact',
      ],
      correctIndex: 0,
      explanation:
        'Unlike a rubber belt that pulls, a Bosch/Toyota van Doorne steel belt pushes torque through stacked V-shaped steel elements under high hydraulic clamping pressure.',
    },
    {
      id: 'fcvt-q3',
      uvtabUnit: 'UVTAB NCAM-03 · Preventive Maintenance',
      scenario:
        'What is the recommended Toyota CVT-FE drain-and-fill service interval for Kampala stop-and-go driving (despite "lifetime fluid" labels)?',
      options: [
        'Every 40,000 – 50,000 km',
        'Never change it until the car reaches 500,000 km',
        'Every 2,000 km',
        'Only when the car fails to reverse',
      ],
      correctIndex: 0,
      explanation:
        'Kampala heat and traffic shear CVT fluid additives rapidly. A 40,000–50,000 km drain-and-fill with genuine CVT-FE keeps pulley surfaces pristine.',
    },
  ],
  'fielder-rhd-eps': [
    {
      id: 'feps-q1',
      uvtabUnit: 'UVTAB NCAM-05 · Electric Power Steering',
      scenario:
        'A Toyota Fielder / Vitz rattles like loose marbles under the steering wheel over corrugated murram roads, yet the tie-rod ends are tight. What is the classic Kisekka fix?',
      options: [
        'Replace the worn polyurethane EPS motor damper coupling star inside the steering column',
        'Top up the power steering hydraulic fluid',
        'Replace the rear exhaust silencer',
        'Bleed the clutch slave cylinder',
      ],
      correctIndex: 0,
      explanation:
        'Fielder/Vitz uses dry Electric Power Steering (no fluid!). The small rubber/polyurethane damper star between the EPS motor and worm gear disintegrates, causing steering column rattle.',
      obdHint: 'No fluid reservoir — dry column-assist EPS',
    },
    {
      id: 'feps-q2',
      uvtabUnit: 'DIT Worker’s PAS · Alignment & Diagnostics',
      scenario:
        'After replacing a Fielder rack end and doing wheel alignment, the steering pulls slightly right and the EPS warning light stays on. What calibration step is required?',
      options: [
        'Torque Sensor Zero-Point Calibration via Techstream / OBD scanner',
        'Draining the engine oil',
        'Replacing the alternator pulley',
        'Disconnecting the fuel pump fuse',
      ],
      correctIndex: 0,
      explanation:
        'The EPS ECU must learn the new straight-ahead center via Torque Sensor Zero-Point Calibration so assist is equal left and right.',
      obdHint: 'C1515 / C1525 · Torque Sensor Zero-Point Calibration',
    },
    {
      id: 'feps-q3',
      uvtabUnit: 'UVTAB NCAM-05 · Suspension Wear',
      scenario:
        'A Fielder produces a rhythmic metallic clicking noise only when accelerating sharply in full-lock left or right turns. Which component has failed?',
      options: [
        'Outer Constant Velocity (CV) joint due to a split rubber boot letting in murram grit',
        'Engine timing chain',
        'Radiator pressure cap',
        'Rear coil spring insulator',
      ],
      correctIndex: 0,
      explanation:
        'Once a CV boot splits on Ugandan roads, water and red grit destroy the outer CV ball races within weeks, causing full-lock clicking.',
    },
  ],
  'aqua-ecvt-powersplit': [
    {
      id: 'aqecvt-q1',
      uvtabUnit: 'UVTAB Hybrid Module · Planetary Power-Split',
      scenario:
        'How does a Toyota Aqua / Fielder Hybrid (P510 e-CVT) achieve Reverse gear without any reverse gear train or friction clutch?',
      options: [
        'By spinning electric traction motor MG2 backwards using power from the HV battery',
        'By engaging a hydraulic torque converter lock-up clutch',
        'By reversing the rotation direction of the petrol engine',
        'By flipping a steel push-belt inside out',
      ],
      correctIndex: 0,
      explanation:
        'The P510 e-CVT has zero belts, zero clutches, and zero reverse gears — MG2 simply reverses polarity to drive the wheels backward silently.',
    },
    {
      id: 'aqecvt-q2',
      uvtabUnit: 'DIT Worker’s PAS · Hybrid Transaxle Service',
      scenario:
        'Which fluid MUST be used in a Toyota Aqua e-CVT transaxle to protect the high-voltage copper stator windings of MG1 and MG2?',
      options: [
        'Toyota Genuine ATF WS (non-conductive dielectric spec) — NEVER CVT-FE',
        'Standard 80W-90 gear oil',
        'Toyota CVT-FE fluid',
        'Engine 5W-30 motor oil',
      ],
      correctIndex: 0,
      explanation:
        'MG1 and MG2 windings are bathed directly in transaxle fluid. Only Toyota ATF WS has the required electrical insulation properties; wrong fluid causes HV isolation faults (P0AA6).',
      obdHint: 'P0AA6 · HV Isolation Fault if wrong fluid used',
    },
    {
      id: 'aqecvt-q3',
      uvtabUnit: 'UVTAB Hybrid Module · Planetary Architecture',
      scenario:
        'In Toyota’s Hybrid Synergy Drive planetary gearset, which component is mechanically bolted to the Planet Carrier?',
      options: [
        'The 1NZ-FXE petrol engine (via torsional damper)',
        'The 12V auxiliary battery',
        'The air conditioning condenser fan',
        'The parking brake cable',
      ],
      correctIndex: 0,
      explanation:
        'Engine → Planet Carrier, MG1 (starter/generator) → Sun Gear, and MG2 + Wheels → Ring Gear. This 3-way split lets the engine run at peak efficiency.',
    },
  ],
  'aqua-hv-battery-inverter': [
    {
      id: 'aqhv-q1',
      uvtabUnit: 'UVTAB Hybrid Safety · HV Battery Diagnostics',
      scenario:
        'A Toyota Aqua in Kampala flashes "Check Hybrid System" and logs P0A80 (Replace Hybrid Battery Pack), while the battery fan screams loudly under the rear seat. What Uganda-specific neglect kills these packs?',
      options: [
        'Red Kampala dust & lint clogging the under-seat HV battery cooling intake mesh and blower fan',
        'Using unleaded petrol instead of diesel',
        'Parking the car in reverse',
        'Having dark window tint installed',
      ],
      correctIndex: 0,
      explanation:
        'Blocked rear-seat cooling vents bake the center NiMH modules above 55°C, causing premature voltage imbalance (>0.3V delta) and P0A80.',
      obdHint: 'P0A80 · Check 10 block voltage deltas + clean rear-seat fan every 20,000 km',
    },
    {
      id: 'aqhv-q2',
      uvtabUnit: 'DIT Worker’s PAS · High-Voltage Safety',
      scenario:
        'Before touching ANY orange high-voltage cable on a Toyota Aqua, what is the mandatory life-saving procedure?',
      options: [
        'Wear Class 0 (1,000V) insulated gloves, pull the orange Service Plug Grip, wait 10 minutes for inverter capacitors to discharge, and verify 0V with a CAT III multimeter',
        'Simply turn off the ignition key and start unbolting immediately',
        'Disconnect only the windscreen wipers',
        'Pour water over the inverter to cool it down',
      ],
      correctIndex: 0,
      explanation:
        'The Aqua HV pack operates at 144V DC (boosted to 520V DC inside the inverter). Class 0 gloves, service plug removal, 10-minute wait, and multimeter verification are non-negotiable.',
    },
    {
      id: 'aqhv-q3',
      uvtabUnit: 'UVTAB Hybrid Safety · Inverter Cooling',
      scenario:
        'You open the Aqua bonnet with the car in READY mode and look inside the pink inverter coolant reservoir, but the surface is completely still (no turbulence). What has failed?',
      options: [
        'The electric Inverter Water Pump (risking P0A93 inverter IGBT meltdown)',
        'The windscreen washer pump',
        'The rear differential lock',
        'The starter motor solenoid',
      ],
      correctIndex: 0,
      explanation:
        'Healthy inverter coolant circulates visibly in READY mode. Zero flow means a dead inverter pump or airlock, which quickly triggers P0A93 and overheats the expensive inverter.',
      obdHint: 'P0A93 · Inverter Cooling System Performance',
    },
  ],
  'aqua-1nz-fxe-atkinson': [
    {
      id: 'aqeng-q1',
      uvtabUnit: 'UVTAB Hybrid Engine · Atkinson Cycle',
      scenario:
        'Why does the Toyota Aqua 1NZ-FXE engine have NO alternator, NO starter motor, and NO rubber serpentine drive belt?',
      options: [
        'MG1 cranks the engine & charges the HV pack, while the water pump and A/C compressor are 100% electric',
        'The mechanic removed them to save weight',
        'It uses a chain to drive the A/C compressor from the rear axle',
        'It does not have a cooling system or A/C',
      ],
      correctIndex: 0,
      explanation:
        'Electrifying the water pump and A/C compressor eliminates parasitic belt drag and lets A/C keep cooling in Kampala jam even when the petrol engine shuts off.',
    },
    {
      id: 'aqeng-q2',
      uvtabUnit: 'DIT Worker’s PAS · Hybrid A/C Warning',
      scenario:
        'A roadside A/C technician tops up a Toyota Aqua electric A/C compressor using standard PAG oil instead of ND-11 POE oil. What disaster follows?',
      options: [
        'PAG oil conducts electricity, shorting the 144V compressor windings and shutting down the whole hybrid system with P0AA6',
        'The A/C blows slightly colder',
        'The tyres lose air pressure',
        'Nothing — PAG and ND-11 are identical',
      ],
      correctIndex: 0,
      explanation:
        'Hybrid high-voltage compressors require strictly dielectric ND-11 POE oil. Even small traces of PAG oil from shared charging hoses cause HV isolation faults (P0AA6).',
      obdHint: 'P0AA6 · Use dedicated ND-11 POE manifold gauges only',
    },
    {
      id: 'aqeng-q3',
      uvtabUnit: 'UVTAB Hybrid Engine · EGR & Misfire',
      scenario:
        'An Aqua rattles violently on engine start-up in the morning and logs P0301/P0401. What should be cleaned before condemning the head gasket?',
      options: [
        'The carbon-clogged EGR valve, EGR cooler, and intake manifold EGR passages',
        'The spare wheel well',
        'The brake booster vacuum hose',
        'The horn relay',
      ],
      correctIndex: 0,
      explanation:
        'Clogged EGR ports force uneven exhaust gas distribution into cylinders, causing harsh startup knock and misfires that mimic damper or head gasket failure.',
    },
  ],
  'prado-1kd-diesel': [
    {
      id: 'pr1kd-q1',
      uvtabUnit: 'UVTAB Diesel Tech · Common Rail Injection',
      scenario:
        'A Toyota Land Cruiser Prado 1KD-FTV knocks loudly when cold, blows white-grey smoke, and Techstream shows Injector Feedback values beyond ±3.0 mm³/st. What critical engine-saving part MUST be replaced alongside the injectors?',
      options: [
        'Updated copper injector seating washers AND inspect the sump oil pickup strainer for black carbon sludge',
        'Only the air conditioning belt',
        'Only the windshield wiper motor',
        'The rear tailgate latch',
      ],
      correctIndex: 0,
      explanation:
        'Leaking copper injector seals blow combustion soot into the rocker cover, turning oil into hard carbon that clogs the sump pickup strainer and starves the big-end bearings!',
      obdHint: 'Check Injector Feedback ±3.0 mm³/st + Sump Strainer',
    },
    {
      id: 'pr1kd-q2',
      uvtabUnit: 'DIT Worker’s PAS · Upcountry Diesel Fuel',
      scenario:
        'A Prado 1KD-FTV loses power climbing hills after refuelling upcountry and logs P0087 (Fuel Rail Pressure Too Low) / P1229. What is the safest first check?',
      options: [
        'Inspect & replace the primary diesel fuel filter, drain water sedimenter, and test the Suction Control Valve (SCV)',
        'Remove the turbocharger immediately',
        'Swap the 12V battery for a smaller one',
        'Deflate all four tyres',
      ],
      correctIndex: 0,
      explanation:
        'Dirty or water-contaminated diesel clogs the micron filter and scores the HP3 pump Suction Control Valve (SCV), starving the 1,600-bar common rail.',
      obdHint: 'P0087 · Filter + Water Separator + SCV check',
    },
    {
      id: 'pr1kd-q3',
      uvtabUnit: 'UVTAB Diesel Tech · Turbocharger Control',
      scenario:
        'What causes a Prado 1KD-FTV to enter limp mode at 100 km/h with P0046 (Turbocharger Boost Control Solenoid / VNT Stepper)?',
      options: [
        'Soot-seized Variable Nozzle Turbo (VNT) vanes or failing VN turbo stepper actuator',
        'A blown interior dome light bulb',
        'Low windscreen washer fluid',
        'Worn rear mudflaps',
      ],
      correctIndex: 0,
      explanation:
        'High-sulfur diesel soot gums up the VNT vane ring inside the exhaust housing, causing the actuator to jam and over-boost or under-boost.',
      obdHint: 'P0046 / P0299 · Check VNT linkage movement',
    },
  ],
  'prado-4wd-transfer': [
    {
      id: 'pr4wd-q1',
      uvtabUnit: 'UVTAB Heavy Drivetrain · 4WD Transfer Case',
      scenario:
        'A Prado driver engages the Center Differential Lock (H4L / L4L) on dry Kampala tarmac to "test it" and hears loud tyre scrubbing and driveline binding on turns. Why?',
      options: [
        'Locking the center Torsen diff forces front and rear propshafts to turn at identical speed, causing wind-up on high-grip tarmac',
        'The front brake calipers are seized',
        'The engine oil is overfilled',
        'The steering rack is installed backwards',
      ],
      correctIndex: 0,
      explanation:
        'Center diff lock is strictly for mud, wet murram, sand, or steep loose climbs. On dry tarmac, wheel speed differences wind up and can crack the transfer case chain or gears.',
    },
    {
      id: 'pr4wd-q2',
      uvtabUnit: 'DIT Worker’s PAS · Upcountry 4WD Maintenance',
      scenario:
        'A Prado 120/150 makes a loud "clunk" when releasing the brake pedal at traffic lights in Kampala. What 10-minute maintenance job fixes 80% of Prado driveline clunks?',
      options: [
        'Grease the rear and front propshaft slip yokes and spider U-joints with Moly EP2 grease',
        'Replace the automatic transmission immediately',
        'Flush the radiator coolant',
        'Change the spark plugs',
      ],
      correctIndex: 0,
      explanation:
        'Dry splined slip yokes stick under braking and release suddenly when moving off. Regular greasing every 5,000–10,000 km eliminates the clunk.',
    },
    {
      id: 'pr4wd-q3',
      uvtabUnit: 'UVTAB Heavy Drivetrain · Low-Range Gear Reduction',
      scenario:
        'What is the correct procedure before shifting the Prado transfer case into L4L (2.566:1 Low Range)?',
      options: [
        'Bring the vehicle to a complete stop and shift the main transmission into Neutral (N)',
        'Shift directly while cruising at 80 km/h in Drive (D)',
        'Turn the engine completely off first',
        'Engage the parking brake while reversing',
      ],
      correctIndex: 0,
      explanation:
        'Low-range planetary reduction requires the vehicle to be stationary with the main gearbox in Neutral so the shift collar engages smoothly without grinding.',
    },
  ],
  'prado-double-wishbone': [
    {
      id: 'prdw-q1',
      uvtabUnit: 'UVTAB Chassis Safety · Front Suspension',
      scenario:
        'Why is inspecting the Front Lower Ball Joint (LBJ) on a Toyota Prado / Hilux / Surf considered a life-critical upcountry safety check?',
      options: [
        'Because the LBJ carries the full vehicle weight in tension — if it separates on a highway pothole, the front wheel folds completely out of the arch',
        'Because it controls the air conditioning temperature',
        'Because it powers the fuel gauge',
        'Because it holds the battery tray in place',
      ],
      correctIndex: 0,
      explanation:
        'Always replace Prado/Hilux lower ball joints with genuine OEM Toyota units when play exceeds spec; counterfeit Kisekka joints shear catastrophically.',
    },
    {
      id: 'prdw-q2',
      uvtabUnit: 'DIT Worker’s PAS · Alignment & Tyres',
      scenario:
        'After lifting a Prado or driving heavy murram, the front tyres scrub on the inner shoulders and the alignment shop says the camber bolts won’t turn. What seized?',
      options: [
        'The eccentric LCA cam adjuster sleeves rusted inside the lower control arm bushes',
        'The steering wheel airbag clockspring',
        'The rear tailgate struts',
        'The fuel injectors',
      ],
      correctIndex: 0,
      explanation:
        'Mud and water seize the steel cam sleeves inside the LCA bushes. Always coat new cam bolts with anti-seize during suspension overhauls.',
    },
    {
      id: 'prdw-q3',
      uvtabUnit: 'UVTAB Chassis Safety · Heavy Braking',
      scenario:
        'A Prado 120/150 pulls hard to one side under heavy braking and one front wheel hub is scorching hot. What is the common fault on 4-piston Toyota front calipers?',
      options: [
        'One or more brake caliper pistons rusted and seized inside the bore due to old moisture-laden DOT 3/4 brake fluid',
        'Low engine coolant level',
        'Worn timing belt',
        'Loose battery terminal',
      ],
      correctIndex: 0,
      explanation:
        'Flushing hygroscopic brake fluid every 2 years prevents internal corrosion of the 4-piston opposed front calipers.',
    },
  ],
  'subaru-boxer-engine': [
    {
      id: 'subeng-q1',
      uvtabUnit: 'UVTAB Boxer Engine · Cooling & Head Gaskets',
      scenario:
        'A Subaru Forester (EJ20) pushes coolant out into the overflow tank after highway driving and the cabin heater blows cold at idle. What classic Boxer fault must be pressure-tested?',
      options: [
        'Blown horizontal cylinder head gasket pushing exhaust combustion gas into the water jacket',
        'Low rear differential oil',
        'Worn front wiper blades',
        'Flat spare tyre',
      ],
      correctIndex: 0,
      explanation:
        'Horizontally opposed Boxer heads sit bathed in pooled coolant when shut off. A block-tester (combustion leak test) confirms exhaust gas in the coolant before overheating warps the heads.',
      obdHint: 'Perform combustion gas sniff test + always use genuine MLS head gaskets',
    },
    {
      id: 'subeng-q2',
      uvtabUnit: 'DIT Worker’s PAS · FB20 vs EJ20',
      scenario:
        'How can a Ugandan mechanic instantly tell an FB20 timing-chain Forester engine from an older EJ20 timing-belt engine just by opening the bonnet?',
      options: [
        'The FB20 has its blue oil filter mounted upright right on top of the front of the engine, whereas EJ20 hides it underneath by the exhaust header',
        'The FB20 has only 2 cylinders',
        'The EJ20 is air-cooled with no radiator',
        'The FB20 is mounted in the rear boot',
      ],
      correctIndex: 0,
      explanation:
        'Subaru’s FB20 moved the oil filter to the top front tray for spill-free changes and switched from the EJ20 rubber timing belt to dual timing chains.',
    },
    {
      id: 'subeng-q3',
      uvtabUnit: 'UVTAB Boxer Engine · Ignition Service',
      scenario:
        'Why do Subaru Boxer spark plugs take longer to replace than an inline-4 Toyota Fielder?',
      options: [
        'The spark plugs point horizontally straight into the left and right chassis frame rails, requiring low-profile swivel sockets',
        'Boxer engines have 12 spark plugs',
        'The gearbox must be removed to access cylinder 1',
        'Boxer petrol engines use glow plugs instead of spark plugs',
      ],
      correctIndex: 0,
      explanation:
        'Always fit long-life iridium plugs (NGK) so you do not have to fight the tight frame-rail clearance every 20,000 km.',
    },
  ],
  'subaru-symmetrical-awd': [
    {
      id: 'subawd-q1',
      uvtabUnit: 'UVTAB AWD Drivetrain · Tyre Matching Rule',
      scenario:
        'A Subaru Forester owner punctures one tyre on Masaka Road and fits a brand-new tyre on the front-left while keeping three worn tyres (5 mm tread difference). What expensive AWD component is now at risk?',
      options: [
        'The Center AWD Transfer Clutch pack / viscous coupling overheating from constant wheel-speed mismatch',
        'The car radio antenna',
        'The windscreen washer reservoir',
        'The passenger door window motor',
      ],
      correctIndex: 0,
      explanation:
        'Full-time Symmetrical AWD requires all 4 tyres to match within ~2 mm tread depth (same size & circumference) to avoid binding and burning the center transfer clutch.',
    },
    {
      id: 'subawd-q2',
      uvtabUnit: 'DIT Worker’s PAS · Lineartronic CVT',
      scenario:
        'A 2013+ Subaru Forester Lineartronic (TR580) flashes AT OIL TEMP + ABS + Check Engine and logs P0971 / P2764. What common Lineartronic part has failed?',
      options: [
        'The Lock-Up Duty Solenoid inside the top-mounted CVT valve body',
        'The front fog lamp bulb',
        'The alternator voltage regulator',
        'The cabin heater resistor',
      ],
      correctIndex: 0,
      explanation:
        'P2764/P0971 points to an open-circuit lock-up solenoid on the TR580 valve body. Always refill with Subaru CVTF-II (never red ATF!).',
      obdHint: 'P2764 / P0971 · Valve body lock-up solenoid + Subaru CVTF-II',
    },
    {
      id: 'subawd-q3',
      uvtabUnit: 'UVTAB AWD Drivetrain · Fluid Separation',
      scenario:
        'Why must a mechanic be extra careful when draining a Subaru Lineartronic / 4EAT transmission in Kampala?',
      options: [
        'The Front Differential (75W-90 gear oil) and CVT/ATF sump (CVTF-II) have separate drain plugs right next to each other — draining the wrong one destroys the diff!',
        'Subaru transmissions do not use any oil',
        'The drain plug is inside the glovebox',
        'Both compartments share brake fluid',
      ],
      correctIndex: 0,
      explanation:
        'Countless Ugandan Subarus have been ruined when a technician accidentally drained the 75W-90 front diff (Torx T70) and poured CVT fluid into the wrong dipstick tube.',
    },
  ],
  'subaru-rhd-chassis': [
    {
      id: 'subch-q1',
      uvtabUnit: 'UVTAB Chassis · Subaru Suspension',
      scenario:
        'A Subaru Forester shudders through the steering wheel at 80–100 km/h and clunks when braking over Entebbe Road joints, even after wheel balancing. What is the #1 Forester suspension wear point?',
      options: [
        'Torn vertical "hockey-puck" rear compliance bushes on the front lower control arms',
        'Missing fuel filler cap',
        'Dirty cabin air filter',
        'Low battery electrolyte',
      ],
      correctIndex: 0,
      explanation:
        'The large vertical rear LCA compliance bushes absorb braking fore-aft impact and tear routinely on Ugandan roads. Inspect them on every service.',
    },
    {
      id: 'subch-q2',
      uvtabUnit: 'DIT Worker’s PAS · Wheel Bearings',
      scenario:
        'A Forester produces a loud droning hum that rises with road speed (60–100 km/h) and gets louder when steering slightly left. Which component is failing?',
      options: [
        'Right-hand bolt-in AWD wheel hub bearing unit (loaded heavier on left turns)',
        'The engine starter motor',
        'The A/C evaporator',
        'The horn',
      ],
      correctIndex: 0,
      explanation:
        'Steering left shifts weight onto the right-hand wheels, increasing noise from a worn right-hand bolt-in hub bearing.',
    },
    {
      id: 'subch-q3',
      uvtabUnit: 'UVTAB Chassis · RHD Alignment',
      scenario:
        'When checking a RHD Subaru Forester front steering rack for play, where should you inspect for fluid leaks on hydraulic-assist models (SH/SG)?',
      options: [
        'Inside the corrugated rubber inner tie-rod rack boots and at the power steering pump O-ring suction line',
        'Inside the air filter box',
        'On the rear hatch hinges',
        'Around the spark plug boots',
      ],
      correctIndex: 0,
      explanation:
        'Squeezing the rubber rack boots reveals leaking inner rack seals, while a hard suction O-ring on top of the PS pump sucks air and causes foaming/whining.',
    },
  ],
  'mazda-skyactiv-engine': [
    {
      id: 'mazeng-q1',
      uvtabUnit: 'UVTAB Modern Engines · SKYACTIV-D vs SKYACTIV-G',
      scenario:
        'A Kampala Mazda CX-5 2.2 SKYACTIV-D (Diesel) flashes "DPF Inspection Required" and the engine oil dipstick level is RISING above the X mark! What is happening?',
      options: [
        'Aborted DPF regenerations in short Kampala trips are dumping unburnt diesel fuel into the oil sump (oil dilution) — stop driving and change oil immediately!',
        'The engine is generating extra free motor oil',
        'The radiator is leaking petrol into the gearbox',
        'The tyres are over-inflated',
      ],
      correctIndex: 0,
      explanation:
        'Short stop-start trips interrupt DPF regens, diluting engine oil with diesel until bearings spin or the engine runs away. Use low-SAPS C3 oil and check intake carbon + DPF pressure sensor.',
      obdHint: 'P2458 / P0471 · Check dipstick X mark & exhaust pressure sensor',
    },
    {
      id: 'mazeng-q2',
      uvtabUnit: 'DIT Worker’s PAS · SKYACTIV-G Fuel & Timing',
      scenario:
        'Why does the Mazda CX-5 2.0 SKYACTIV-G petrol engine achieve 14:1 high compression without knocking on regular 95 RON Ugandan petrol?',
      options: [
        'A long 4-2-1 exhaust header scavenges hot residual gases, paired with cavity-top pistons and 200-bar Direct Injection cooling',
        'It runs on diesel fuel only',
        'It has no exhaust manifold',
        'It turns off two cylinders permanently',
      ],
      correctIndex: 0,
      explanation:
        'The 4-2-1 exhaust layout prevents hot exhaust blowback into neighboring cylinders, cutting knock risk while delivering strong fuel economy.',
    },
    {
      id: 'mazeng-q3',
      uvtabUnit: 'UVTAB Modern Engines · Diesel Carbon Buildup',
      scenario:
        'A Mazda Demio 1.5D or CX-5 2.2D feels sluggish with poor fuel economy at 100,000 km. Which Uganda maintenance service restores lost power?',
      options: [
        'Physical intake manifold & EGR carbon decoke (walnut blasting / scraping) plus MAP sensor cleaning',
        'Pouring petrol into the diesel tank',
        'Disconnecting the turbocharger hose',
        'Removing the thermostat',
      ],
      correctIndex: 0,
      explanation:
        'SKYACTIV-D EGR soot mixes with oil mist to choke the intake ports to half their diameter. Decoking restores airflow and prevents DPF clogging.',
    },
  ],
  'mazda-skyactiv-drive': [
    {
      id: 'mazdrv-q1',
      uvtabUnit: 'UVTAB Automatic Transmissions · SKYACTIV-Drive',
      scenario:
        'What makes the Mazda FW6A-EL SKYACTIV-Drive 6-speed automatic feel crisp and direct like a manual gearbox?',
      options: [
        'A multi-plate torque converter clutch that locks up across ~89% of the driving range (from ~10 km/h upward)',
        'It has a rubber CVT belt',
        'It has no gears inside',
        'It only operates in 1st and 2nd gear',
      ],
      correctIndex: 0,
      explanation:
        'Full-range lock-up eliminates torque converter slip and heat, improving fuel economy and throttle response.',
    },
    {
      id: 'mazdrv-q2',
      uvtabUnit: 'DIT Worker’s PAS · Mazda ATF Spec',
      scenario:
        'What color and specification is the mandatory automatic transmission fluid for Mazda SKYACTIV-Drive 6-speed gearboxes?',
      options: [
        'Blue-green Mazda Genuine ATF FZ (never red M-V or Dexron!)',
        'Standard red Dexron III',
        'Clear DOT 4 brake fluid',
        '80W-90 axle gear oil',
      ],
      correctIndex: 0,
      explanation:
        'Mazda ATF FZ is a low-viscosity synthetic fluid formulated specifically for the internal mechatronic TCM and multi-plate lock-up clutch.',
    },
    {
      id: 'mazdrv-q3',
      uvtabUnit: 'UVTAB Automatic Transmissions · Mechatronic TCM',
      scenario:
        'Where is the Transmission Control Module (TCM) physically located on a Mazda SKYACTIV-Drive transmission?',
      options: [
        'Integrated directly on top of the hydraulic valve body submerged inside the transmission sump',
        'Mounted inside the spare wheel',
        'Bolted to the front bumper',
        'Hidden inside the steering wheel horn pad',
      ],
      correctIndex: 0,
      explanation:
        'Because the TCM sits submerged in ATF FZ, keeping clean fluid (60,000 km drain-and-fill) protects both solenoids and TCM electronics from heat.',
    },
  ],
  'mazda-rhd-chassis': [
    {
      id: 'mazch-q1',
      uvtabUnit: 'UVTAB Electrical · i-Stop & Battery Service',
      scenario:
        'A Kampala Mazda CX-5 / Demio flashes an amber "i-Stop" warning light immediately after a roadside shop installed a cheap standard flooded 12V battery. Why?',
      options: [
        'Mazda i-Stop requires a Q-85 Enhanced Flooded Battery (EFB) plus a Battery Management System (BMS) reset procedure',
        'The rear tyres need rotating',
        'The engine air filter is too clean',
        'The windscreen wipers are switched off',
      ],
      correctIndex: 0,
      explanation:
        'Standard batteries cannot handle repeated i-Stop cranking cycles and trigger voltage-drop faults. Fit a genuine Q-85 EFB battery and reset BMS/i-Stop.',
      obdHint: 'P0A8D / B13D3 · Fit Q-85 EFB + BMS Reset',
    },
    {
      id: 'mazch-q2',
      uvtabUnit: 'DIT Worker’s PAS · Electric Parking Brake (EPB)',
      scenario:
        'Before pushing back the rear brake caliper pistons on a Mazda CX-5 equipped with Electric Parking Brake (EPB), what MUST you do?',
      options: [
        'Put the EPB into Maintenance Mode (pedal/switch sequence or OBD scanner) so the electric motor retracts safely without stripping the gear',
        'Force the piston back with a large G-clamp while the ignition is off',
        'Cut the EPB wiring harness',
        'Remove the rear axle beam',
      ],
      correctIndex: 0,
      explanation:
        'Forcing an EPB piston without Maintenance Mode cracks the internal motor actuator housing, turning a cheap pad change into an expensive caliper replacement.',
    },
    {
      id: 'mazch-q3',
      uvtabUnit: 'UVTAB Chassis · RHD Steering & Alignment',
      scenario:
        'A Mazda CX-5 has uneven front tyre wear and a dull knock over Kampala speed humps. Which front suspension parts should be checked with a pry bar?',
      options: [
        'Lower control arm rear compliance bushes, sway bar drop links, and top strut mount bearings',
        'The exhaust tailpipe trim',
        'The fuel filler flap hinge',
        'The sun visor clips',
      ],
      correctIndex: 0,
      explanation:
        'Mazda’s stiff-handling front MacPherson struts put high load on stabilizer links and LCA compliance bushes on rough city roads.',
    },
  ],
};
