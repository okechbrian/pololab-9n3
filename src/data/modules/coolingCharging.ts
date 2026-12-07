import type { PoloModule } from '@/types/polo';

export const coolingChargingModule: PoloModule = {
  id: 'cooling-charging',
  title: 'Cooling & Charging Circuit',
  shortTitle: 'Cooling & Charging',
  subtitle: 'Water Pump • 87°C Thermostat • Radiator • 110A Alternator',
  phase: 5,
  status: 'ready',
  difficulty: 'Beginner',
  description:
    'Complete thermal and 12V charging loop of the 2006 Polo 9N3 1.6L BTS: 6PK serpentine belt driving both the water pump and alternator, 87°C wax thermostat transition, crossflow radiator with F18 dual-speed fan switch, and G12++ expansion tank.',
  specs: [
    { label: 'Coolant Spec', value: 'G12++ / G13 (50/50 Pink)' },
    { label: 'Thermostat / Fan', value: '87°C Open / 95–102°C Fan' },
    { label: 'Charging Target', value: '13.8 – 14.4 V DC' },
    { label: 'Drive Belt', value: '6PK Multi-Rib Serpentine' },
  ],
  defaultCameraPos: [5.6, 3.0, 6.2],
  defaultTargetPos: [0, 0.55, 0],
  parts: [
    {
      id: 'water-pump',
      name: 'Belt-Driven Water Pump & Impeller',
      shortLabel: 'Water pump',
      vwCode: '03C 121 008',
      category: 'Cooling Circuit',
      cameraPos: [-4.2, 1.4, 4.0],
      targetPos: [-1.35, 0.35, 0.58],
      pinPos: [-1.42, 0.52, 0.88],
      explodedOffset: [-1.15, 0.25, 0.95],
      summary:
        'Centrifugal cast-aluminum water pump bolted to the front/side of the 1.6L BTS block, drawing cooled G12++ coolant from the lower radiator hose and forcing it through the engine water jackets.',
      howItWorks:
        'Unlike belt-driven 1.4L 16V Polo engines where the timing belt spins an internal pump, the chain-driven 1.6L BTS drives its water pump externally via the 6PK serpentine belt—making pump replacement simpler without opening the timing chain cover.',
      failureSymptoms: [
        'Pink crusty coolant residue weeping from the pump weep hole or front bearing shaft',
        'Rhythmic bearing rumble or wobble at idle coming from the auxiliary belt side',
        'Rapid highway overheating if a plastic impeller cracks or slips on its steel shaft',
      ],
      maintenanceNote:
        'Upgrade to a metal/brass-impeller OEM-grade water pump when servicing coolant leaks, and always inspect the serpentine belt and tensioner at the same time.',
      obdCodes: ['P0118', 'P0117', 'P0217'],
      liveReadouts: [
        {
          label: 'Coolant Flow Rate',
          pid: 'Hydraulic Est.',
          unit: 'L/min',
          nominal: 28.4,
          amplitude: 1.2,
          speedScale: 24,
          decimals: 1,
          normalRange: '22 – 85 L/min',
        },
        {
          label: 'Impeller Speed',
          pid: '1.8x Crank',
          unit: 'rpm',
          nominal: 1420,
          amplitude: 25,
          speedScale: 1100,
          decimals: 0,
          normalRange: '1,300 – 7,500 rpm',
        },
      ],
    },
    {
      id: 'thermostat-housing',
      name: 'Thermostat Housing & 87°C Valve',
      shortLabel: 'Thermostat',
      vwCode: '03C 121 111',
      category: 'Cooling Circuit',
      cameraPos: [4.2, 1.8, 3.6],
      targetPos: [1.35, 0.85, 0.25],
      pinPos: [1.45, 1.08, 0.35],
      explodedOffset: [1.15, 0.55, 0.45],
      summary:
        'Composite coolant manifold mounted on the gearbox end of the cylinder head, housing the 87°C wax-pellet thermostat, bypass passage, and G62 sensor port.',
      howItWorks:
        'Below 87°C, the thermostat stays closed so coolant recirculates inside the block for fast warmup. Above 87°C, the wax element expands, pushing open the main valve so hot coolant surges through the upper hose into the radiator.',
      failureSymptoms: [
        'Temperature gauge sits below 70°C on highway cruises and triggers P0128 (stuck-open thermostat)',
        'Upper radiator hose stays cold while engine overheats (stuck-closed thermostat)',
        'Sweet coolant smell and pink puddles on top of the 09G gearbox bellhousing from a hairline crack in the plastic housing',
      ],
      maintenanceNote:
        'Replace the entire thermostat housing + O-ring seal assembly (not just the insert) if the composite neck warps. Bleed trapped air carefully using the heater core / expansion tank cycle after refilling.',
      obdCodes: ['P0128', 'P0116', 'P0118'],
      liveReadouts: [
        {
          label: 'Outlet Temp (G62)',
          pid: 'PID 0x05 / Grp 001',
          unit: '°C',
          nominal: 92.4,
          amplitude: 1.2,
          decimals: 1,
          normalRange: '87 – 98 °C',
        },
        {
          label: '87°C Valve Lift',
          pid: 'Wax Thermal',
          unit: '%',
          nominal: 74,
          amplitude: 8,
          decimals: 0,
          normalRange: '0% cold / 60–100% warm',
        },
      ],
    },
    {
      id: 'radiator-fan',
      name: 'Crossflow Radiator & Dual-Speed Fan',
      shortLabel: 'Radiator & fan',
      vwCode: '6Q0 121 253 / F18',
      category: 'Cooling Circuit',
      cameraPos: [3.6, 2.0, 5.2],
      targetPos: [0, 0.65, 1.65],
      pinPos: [0, 1.22, 1.85],
      explodedOffset: [0, 0.25, 1.45],
      summary:
        'Aluminum brazed crossflow radiator core with black nylon end tanks, F18 dual-stage thermal fan switch, and shrouded electric cooling fan.',
      howItWorks:
        'Hot coolant enters the top-right tank, sheds heat across fine louvered aluminum tubes into ambient airflow (blue-cool at bottom-left exit), and triggers the electric fan via F18 at 95°C (Stage 1) and 102°C (Stage 2) or whenever A/C is switched on.',
      failureSymptoms: [
        'A/C blows warm in traffic or coolant climbs past 105°C while idling (burnt-out Stage-1 fan resistor inside the fan motor)',
        'Fan never runs at all—check the 30A/40A metal strip/blade fuses on the battery-top fuse box first!',
        'Pink crusting at the aluminum-to-plastic tank crimp seam after age/pressure cycling',
      ],
      maintenanceNote:
        'Classic 9N3 check: inspect the battery-top fuse holder (SA fuses) for hairline cracks or heat-melted plastic sockets if the cooling fan or A/C stops working in traffic.',
      obdCodes: ['P0480', 'P0481', 'P0118'],
      liveReadouts: [
        {
          label: 'Core Temp Drop (ΔT)',
          pid: 'Inlet vs Outlet',
          unit: '°C',
          nominal: 14.5,
          amplitude: 1.4,
          decimals: 1,
          normalRange: '10 – 18 °C',
        },
        {
          label: 'Fan Stage Duty',
          pid: 'F18 / J293',
          unit: '%',
          nominal: 45,
          amplitude: 15,
          decimals: 0,
          normalRange: '0 / 50% (Stg 1) / 100%',
        },
      ],
    },
    {
      id: 'expansion-tank',
      name: 'Pressurized Expansion Tank & G32 Sensor',
      shortLabel: 'Expansion tank',
      vwCode: '6Q0 121 407',
      category: 'Cooling Circuit',
      cameraPos: [4.2, 2.9, 3.8],
      targetPos: [1.55, 1.65, -0.78],
      pinPos: [1.65, 1.98, -0.82],
      explodedOffset: [1.25, 0.95, -0.85],
      summary:
        'Spherical translucent coolant reservoir with 1.4-bar blue pressure relief cap, upper steam bleed return line, and twin-prong G32 coolant level sensor.',
      howItWorks:
        'Pressurizes the cooling circuit to raise coolant boiling point above 120°C while absorbing thermal volume expansion. The G32 sensor passes tiny AC current between two stainless prongs submerged in G12++ to warn of low coolant.',
      failureSymptoms: [
        'Three beeps and flashing red coolant light on cold mornings despite full tank (oxidized/scaled G32 metal prongs)',
        'Coolant boiling out of the overflow vent under the bottle from a weak blue pressure cap seal',
        'Brown sludge inside the bottle if incompatible green IAT coolant was accidentally mixed with pink G12++',
      ],
      maintenanceNote:
        'Use ONLY VW G12++ or G13 (pink/violet) mixed 50/50 with distilled water—NEVER mix green universal silicate coolant. If a cold-start low-level warning persists with full coolant, replace the inexpensive tank (built-in G32 prongs).',
      obdCodes: ['00562', 'P0116'],
    },
    {
      id: 'alternator',
      name: '90A/110A Alternator & Voltage Regulator',
      shortLabel: 'Alternator',
      vwCode: '03C 903 023 / C',
      category: 'Charging System',
      cameraPos: [-4.4, 2.4, 4.0],
      targetPos: [-1.35, 1.32, 0.72],
      pinPos: [-1.45, 1.62, 0.98],
      explodedOffset: [-1.25, 1.05, 0.85],
      summary:
        'Belt-driven 3-phase Bosch/Valeo alternator with copper stator windings, internal diode rectifier bridge, integrated voltage regulator, and one-way overrunning clutch pulley.',
      howItWorks:
        'Spun at ~2.1× crankshaft speed by the 6PK belt, the electromagnetic rotor induces 3-phase AC in the copper stator, which is rectified to 13.8–14.4 V DC to recharge the battery and power high-draw loads like the TRW/Koyo EHPS steering pump.',
      failureSymptoms: [
        'Battery warning icon on cluster or voltage dipping below 12.8 V at idle with headlamps + A/C on (worn carbon regulator brushes)',
        'Violent serpentine belt tensioner chatter at idle caused by a seized alternator freewheel clutch pulley',
        'No charging despite a good alternator—check the thin blue DFM/exciter wire under the gearbox starter bracket (famous 9N3 wire break!)',
      ],
      maintenanceNote:
        'Before replacing an alternator, verify two Polo 9N3 classics: (1) intact blue exciter wire connector near the gearbox front mount, and (2) unbroken 110A/150A SA1 metal strip fuse on top of the battery box.',
      obdCodes: ['P0562', 'P0563', '00532', '17911'],
      liveReadouts: [
        {
          label: 'Charging Voltage',
          pid: 'Mod 01 / Grp 004',
          unit: 'V',
          nominal: 14.22,
          amplitude: 0.08,
          decimals: 2,
          normalRange: '13.8 – 14.4 V DC',
        },
        {
          label: 'Alternator Load',
          pid: 'DFM Duty / Load',
          unit: 'A',
          nominal: 26.5,
          amplitude: 4.5,
          speedScale: 10,
          decimals: 1,
          normalRange: '15 – 110 A',
        },
      ],
    },
    {
      id: 'serpentine-belt',
      name: '6PK Serpentine Belt & Auto Tensioner',
      shortLabel: '6PK belt',
      vwCode: '03C 145 933',
      category: 'Charging System',
      cameraPos: [-4.8, 0.9, 4.2],
      targetPos: [-1.55, 0.45, 0.72],
      pinPos: [-1.72, 0.05, 1.18],
      explodedOffset: [-1.55, -0.45, 0.85],
      summary:
        '6-rib EPDM auxiliary poly-V belt driven off the crankshaft harmonic damper, routing power to the water pump, alternator, and A/C compressor via a spring-loaded automatic tensioner.',
      howItWorks:
        'Maintains uniform wrap tension across all accessory pulleys as engine RPM fluctuates, absorbing torsional vibration via the spring-damped idler arm.',
      failureSymptoms: [
        'Sharp chirping or squealing on damp cold mornings from glazed EPDM ribs or weak tensioner spring',
        'Visible lateral belt tracking or frayed edge ribs caused by a cocked tensioner pivot bushing',
        'Total loss of alternator charging, water-pump circulation, and A/C if the belt snaps',
      ],
      maintenanceNote:
        'Inspect the belt underside for cracking/missing rib chunks every 30,000 km and replace every 60,000–90,000 km (e.g., ContiTech 6PK1733 / 6PK1740 depending on A/C spec). Lock the tensioner with a 4 mm pin during belt swaps.',
      obdCodes: [],
    },
  ],
};
