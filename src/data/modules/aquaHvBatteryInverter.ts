import type { PoloModule } from '@/types/polo';

export const aquaHvBatteryInverterModule: PoloModule = {
  id: 'aqua-hv-battery-inverter',
  title: 'HV NiMH Battery Pack, Dust Blower & Inverter Cooling',
  shortTitle: 'HV Battery & Cooling',
  subtitle: '144V 20-Module NiMH • Cabin Dust Filter • Separate Inverter Loop',
  phase: 2,
  status: 'ready',
  difficulty: 'Beginner',
  description:
    'The #1 maintenance priority for Toyota Aqua & Fielder Hybrids in Uganda. Red Kampala dust clogs the rear-seat HV battery cooling intake filter, overheating the 20 NiMH modules and triggering P0A80 unless cleaned regularly.',
  specs: [
    { label: 'HV Battery Pack', value: '144V NiMH (20 × 7.2V)' },
    { label: 'Cooling Source', value: 'Cabin Air Blower + Filter' },
    { label: 'Inverter Loop', value: 'Electric Pump + SLLC Pink' },
    { label: 'UG Filter Clean', value: 'Every 10,000 km (Dust)' },
  ],
  defaultCameraPos: [5.2, 2.9, 5.8],
  defaultTargetPos: [0, 0.2, 0],
  parts: [
    {
      id: 'hv-nimh-pack',
      name: '144V 20-Module NiMH High-Voltage Battery Pack',
      shortLabel: '144V HV battery',
      vwCode: 'G9510-52030',
      category: 'Energy Storage',
      cameraPos: [-2.4, 2.4, 4.9],
      targetPos: [-0.95, 0.15, 0],
      pinPos: [-0.95, 0.95, 0.55],
      explodedOffset: [-0.7, 0.6, 0.3],
      summary:
        '20 series-linked 7.2V NiMH battery modules tucked under the rear passenger seat, paired with copper busbars and voltage-sensing harness.',
      howItWorks:
        'Stores regenerative braking energy and supplies instant high-current DC power to the front inverter for silent EV takeoff and hill-climb assist.',
      failureSymptoms: [
        '"Check Hybrid System" warning with P0A80 ("Replace Hybrid Battery Pack") when weak modules drop >0.3V below neighbors under load',
        'Rapid State-of-Charge (SOC) swings from full green bars to 2 purple bars in seconds during Kampala traffic',
        'Corroded green oxide on copper busbar nuts causing false voltage block delta faults',
      ],
      maintenanceNote:
        'UGANDA REALITY: Don’t immediately discard a whole pack—Kampala hybrid specialists can test individual 7.2V modules, clean corroded busbars, replace weak cells, and grid-balance the pack for a fraction of replacement cost.',
      obdCodes: ['P0A80', 'P3011', 'P3012', 'P3020'],
      liveReadouts: [
        {
          label: 'HV Pack Voltage',
          pid: 'Techstream VB',
          unit: 'V',
          nominal: 152.4,
          amplitude: 6.2,
          decimals: 1,
          normalRange: '138 – 168 V DC',
        },
        {
          label: 'Block Delta (ΔV)',
          pid: 'Max - Min Blk',
          unit: 'V',
          nominal: 0.14,
          amplitude: 0.06,
          decimals: 2,
          normalRange: '< 0.30 V healthy',
        },
      ],
    },
    {
      id: 'hv-cooling-blower',
      name: 'Rear-Seat Cooling Blower & Red-Dust Filter',
      shortLabel: 'HV dust fan & filter',
      vwCode: 'G9230-52010',
      category: 'Thermal Protection',
      cameraPos: [-4.4, 1.9, 4.2],
      targetPos: [-2.15, 0.35, 0.35],
      pinPos: [-2.22, 0.85, 0.55],
      explodedOffset: [-1.15, 0.45, 0.5],
      summary:
        '12V squirrel-cage blower fan pulling cool cabin air through a fine mesh screen under the rear seat cushion across all 20 battery modules.',
      howItWorks:
        'Battery ECU ramps blower speed across 6 stages whenever pack temp exceeds 36°C. Blocking the vent with bags or red dust traps heat inside the pack.',
      failureSymptoms: [
        'Loud fan roar from under the rear seat and engine staying on continuously even when stopped',
        'Accelerated HV battery failure in 12–18 months after import into Uganda if the mesh filter is clogged with red dust/lint',
      ],
      maintenanceNote:
        'FREE 5-MINUTE SAVER: Pop off the plastic louver under the rear seat every 10,000 km, wash and dry the mesh filter, and NEVER cover the intake grille with seat covers or luggage.',
      obdCodes: ['P0A82', 'P0A84', 'P3000'],
      liveReadouts: [
        {
          label: 'HV Pack Temp',
          pid: 'TB2 Center',
          unit: '°C',
          nominal: 34.5,
          amplitude: 3.5,
          speedScale: 4.0,
          decimals: 1,
          normalRange: '22 – 42 °C (<50°C)',
        },
      ],
    },
    {
      id: 'hv-service-plug',
      name: 'Orange High-Voltage Service Disconnect Plug',
      shortLabel: 'HV service plug',
      vwCode: 'G3841-47010',
      category: 'High-Voltage Safety',
      cameraPos: [-0.8, 1.6, 4.4],
      targetPos: [-0.25, 0.35, 0.72],
      pinPos: [-0.25, 0.52, 0.92],
      explodedOffset: [0, 0.4, 0.95],
      summary:
        'Manual safety fuse & physical circuit breaker splitting the 144V HV battery in half before any hybrid service.',
      howItWorks:
        'Pulling the orange handle opens both the main HV series circuit and a tiny 12V safety interlock switch so the ECU refuses to close the SMR relays.',
      failureSymptoms: [
        'Car refuses to enter "READY" mode with code P0A0D after battery work if the orange plug lever was not slid downward to click the interlock switch',
      ],
      maintenanceNote:
        'CRITICAL REASSEMBLY STEP: After pushing the orange plug in and folding the handle 90°, you MUST slide the handle DOWN until it clicks—90% of post-service no-READY errors are an unlatched plug.',
      obdCodes: ['P0A0D'],
    },
    {
      id: 'hv-inverter-cooler',
      name: 'Inverter / Boost Converter & Electric Coolant Loop',
      shortLabel: 'Inverter & pump',
      vwCode: 'G9200-52020',
      category: 'Power Electronics',
      cameraPos: [3.8, 2.2, 4.6],
      targetPos: [1.55, 0.35, 0],
      pinPos: [1.62, 1.05, 0.45],
      explodedOffset: [1.05, 0.55, 0.3],
      summary:
        'Front-mounted power electronics box converting 144V DC -> 500V AC for MG1/MG2 and stepping down 14V to charge the 12V auxiliary battery—cooled by its own separate electric water pump.',
      howItWorks:
        'Because IGBT power transistors overheat in seconds without flow, the inverter uses a dedicated pink Toyota SLLC coolant reservoir and silent electric pump independent of the engine radiator.',
      failureSymptoms: [
        'Sudden limp mode / triangle of death in Kampala traffic when the electric inverter pump stalls (check for visible coolant ripple in the small pink reservoir with ignition ON!)',
        '12V auxiliary battery dying repeatedly if the internal DC-DC converter fails',
      ],
      maintenanceNote:
        'QUICK VISUAL CHECK: Turn ignition to READY and look inside the inverter pink coolant tank—you must see steady turbulence/circulation. Still fluid means a dead inverter pump!',
      obdCodes: ['P0A93', 'P0A94'],
    },
  ],
};
