import type { PoloModule } from '@/types/polo';

export const mazdaSkyactivEngineModule: PoloModule = {
  id: 'mazda-skyactiv-engine',
  title: 'Mazda SKYACTIV-G (14:1 Petrol) vs. SKYACTIV-D (Diesel)',
  shortTitle: 'SKYACTIV Engine',
  subtitle: '4-2-1 Exhaust Header • High-Pressure GDI • UG Diesel Sulfur Guide',
  phase: 1,
  status: 'ready',
  difficulty: 'Intermediate',
  description:
    'Uganda’s stylish modern crossover powerhouse in the Mazda CX-5, Demio, and Axela. Understanding the difference between rock-solid SKYACTIV-G petrol and sulfur-sensitive SKYACTIV-D diesel saves Ugandan buyers millions of shillings.',
  specs: [
    { label: 'Petrol (G)', value: '2.0L / 2.5L 14:1 High-Comp.' },
    { label: 'Diesel (D)', value: '2.2L Twin-Turbo + DPF' },
    { label: 'Exhaust (G)', value: '4-2-1 Long Scavenging Header' },
    { label: 'UG Buyer Pick', value: 'SKYACTIV-G Petrol Safer' },
  ],
  defaultCameraPos: [5.4, 3.0, 6.1],
  defaultTargetPos: [0, 0.5, 0],
  parts: [
    {
      id: 'maz-sky-core',
      name: 'SKYACTIV High-Compression Block & Cavity Pistons',
      shortLabel: 'SKYACTIV core',
      vwCode: 'PE01-02-200',
      category: 'Engine Core',
      cameraPos: [4.9, 2.0, 5.5],
      targetPos: [0, 0.15, 0],
      pinPos: [0.35, -0.28, 0.85],
      explodedOffset: [0, -0.55, 0],
      summary:
        'Ultra-low-friction aluminum inline-4 using bowl-cavity pistons (14:1 on Petrol G; low 14:1 on Diesel D) for clean, rapid combustion.',
      howItWorks:
        'Special domed cavity pistons prevent flame contact with cylinder walls, extracting 15% more torque and fuel economy without needing a turbocharger on SKYACTIV-G.',
      failureSymptoms: [
        'Light pinging/knock under steep hill acceleration if low-octane or adulterated petrol is used in 14:1 SKYACTIV-G',
        'Rising oil level ("oil dilution") on SKYACTIV-D diesel from aborted short-trip DPF regenerations in Kampala traffic',
      ],
      maintenanceNote:
        'UGANDA BUYER RULE: SKYACTIV-G petrol engines are super reliable on Ugandan fuel; if you own a SKYACTIV-D diesel, use ONLY clean low-sulfur diesel and check oil level for diesel dilution weekly.',
      obdCodes: ['P0325', 'P2458', 'P0524'],
      liveReadouts: [
        {
          label: 'Direct Fuel Press.',
          pid: 'OBD FRP',
          unit: 'MPa',
          nominal: 6.8,
          amplitude: 3.4,
          speedScale: 10.0,
          decimals: 1,
          normalRange: '3.5 idle – 20 MPa',
        },
        {
          label: 'Ignition Timing',
          pid: 'PID 0x0E ADV',
          unit: '°',
          nominal: 12.0,
          amplitude: 6.5,
          decimals: 1,
          normalRange: '5 – 32 ° BTDC',
        },
      ],
    },
    {
      id: 'maz-421-header',
      name: '4-2-1 Long-Runner Exhaust Header & DPF/Catalyst',
      shortLabel: '4-2-1 header / DPF',
      vwCode: 'PE01-13-450',
      category: 'Exhaust & DPF',
      cameraPos: [3.8, 2.0, -4.4],
      targetPos: [0.2, 0.85, -0.9],
      pinPos: [0.35, 1.05, -0.95],
      explodedOffset: [0, 0.45, -1.05],
      summary:
        'Signature long-branch 4-2-1 exhaust manifold (SKYACTIV-G) that prevents hot exhaust pulses from rebounding into adjacent cylinders—or Twin-Turbo + DPF trap on SKYACTIV-D.',
      howItWorks:
        'Scavenges hot residual gas out of each cylinder so 14:1 compression petrol runs cleanly on regular pump fuel without knocking.',
      failureSymptoms: [
        'Blinking DPF light and limp mode on SKYACTIV-D diesels driven only in short stop-start Kampala jams without highway regen runs',
      ],
      maintenanceNote:
        'On SKYACTIV-D diesels, take a 20-minute highway drive above 70 km/h once a week to complete DPF soot regeneration cleanly.',
      obdCodes: ['P2463', 'P2459', 'P0420'],
    },
    {
      id: 'maz-gdi-rail',
      name: 'High-Pressure Direct Injection (GDI) & Intake Carbon',
      shortLabel: 'GDI rail & valves',
      vwCode: 'PE01-13-250',
      category: 'Direct Injection',
      cameraPos: [3.0, 3.0, 4.5],
      targetPos: [0, 1.62, 0.3],
      pinPos: [0.1, 1.85, 0.42],
      explodedOffset: [0, 1.1, 0.35],
      summary:
        'Cam-driven high-pressure fuel pump and 6-hole direct injectors spraying atomized fuel straight into the combustion chamber at 200 bar.',
      howItWorks:
        'Evaporative cooling from direct injection cools the cylinder charge to prevent knock—while leaving intake valve backs unwashed by petrol.',
      failureSymptoms: [
        'Rough cold idle and gradual power loss after 100,000 km from carbon deposits on intake valves (both GDI petrol and especially SKYACTIV-D diesel)',
      ],
      maintenanceNote:
        'Never ignore the check-engine light on GDI engines; use Top-Tier petrol stations and clean intake valves/EGR passages at 100,000 km.',
      obdCodes: ['P0171', 'P0300', 'P0401'],
    },
  ],
};
