import type { PoloModule } from '@/types/polo';

export const subaruRhdChassisModule: PoloModule = {
  id: 'subaru-rhd-chassis',
  title: 'Subaru RHD Steering, Compliance Bushes & AWD Hubs',
  shortTitle: 'Subaru RHD Chassis',
  subtitle: 'Right-Hand Drive • Vertical Compliance Bush • 5×100 AWD Hubs',
  phase: 3,
  status: 'ready',
  difficulty: 'Beginner',
  description:
    'Built for high-speed stability on rough East African roads. Highlights Subaru’s signature vertical lower control arm compliance bush—the #1 cause of front-end wobble and clunking on Ugandan Foresters.',
  specs: [
    { label: 'Steering Layout', value: 'Right-Hand Drive EPS / HPS' },
    { label: 'Front Struts', value: 'High-Travel MacPherson' },
    { label: 'Wheel Hubs', value: '5×100 Bolt-In AWD Bearing' },
    { label: 'UG Top Wear', value: 'Vertical LCA Rear Bush' },
  ],
  defaultCameraPos: [-1.8, 3.1, 6.2],
  defaultTargetPos: [0, 0.35, 0.15],
  parts: [
    {
      id: 'sub-rhd-rack',
      name: 'RHD Quick-Ratio Steering Rack & Column',
      shortLabel: 'RHD Subaru rack',
      vwCode: '34110-SG020',
      category: 'RHD Steering',
      cameraPos: [2.2, 2.3, 5.1],
      targetPos: [0.5, 0.5, 0.9],
      pinPos: [0.55, 1.25, 1.15],
      explodedOffset: [0.2, 0.55, 0.95],
      summary:
        'Right-hand-drive steering rack and column delivering crisp road feedback through quick 2.8-turn lock-to-lock gearing.',
      howItWorks:
        'Connects the driver’s right-hand steering wheel directly to the front knuckles; newer SJ Foresters use dry electric rack assist while SH models use hydraulic assist.',
      failureSymptoms: [
        'Steering shimmy at 90 km/h when inner tie rods or rack mounting bushes loosen',
      ],
      maintenanceNote:
        'Always perform a 4-wheel alignment (front + rear toe) on Subarus after suspension work to protect AWD tires.',
      obdCodes: [],
    },
    {
      id: 'sub-lca-bush',
      name: 'Lower Control Arm & Vertical Hockey-Puck Rear Bush',
      shortLabel: 'LCA compliance bush',
      vwCode: '20204-AG011',
      category: 'UG Top Wear',
      cameraPos: [3.0, 0.9, 3.6],
      targetPos: [1.15, -0.45, 0.15],
      pinPos: [1.22, -0.58, 0.42],
      explodedOffset: [0.5, -0.85, 0.35],
      summary:
        'Large vertical rubber compliance bushing at the rear of each front lower control arm—absorbs fore-aft pothole hits.',
      howItWorks:
        'Flexes slightly over sharp tarmac edges for comfort, but Ugandan potholes tear the rubber webs rapidly.',
      failureSymptoms: [
        'Violent steering-wheel vibration when braking from 80 km/h and heavy clunking over Kampala speed humps',
      ],
      maintenanceNote:
        'UGANDA TIP: Pressing in genuine Subaru (or heavy-duty STI/polyurethane) rear LCA bushes restores tight highway tracking immediately.',
      obdCodes: [],
    },
    {
      id: 'sub-awd-hubs',
      name: 'High-Travel Struts & Bolt-In 5×100 AWD Wheel Bearings',
      shortLabel: 'Struts & AWD hubs',
      vwCode: '28373-FG000',
      category: 'Suspension & Hubs',
      cameraPos: [4.6, 2.1, 3.8],
      targetPos: [1.85, 0.65, 0],
      pinPos: [1.95, 1.38, -0.15],
      explodedOffset: [0.95, 1.0, 0],
      summary:
        'Long-travel MacPherson struts paired with 4-bolt sealed AWD hub bearing units designed for 220mm Forester ground clearance.',
      howItWorks:
        'Allows upcountry dirt road clearance while keeping hub bearing replacement simple (bolt-on assembly instead of hydraulic press).',
      failureSymptoms: [
        'Deep airplane-like roaring hum rising with road speed (classic Subaru sealed wheel bearing wear)',
      ],
      maintenanceNote:
        'Use genuine NTN/Koyo/NSK hub assemblies—cheap unbranded bearings often fail within 10,000 km on rough roads.',
      obdCodes: [],
    },
  ],
};
