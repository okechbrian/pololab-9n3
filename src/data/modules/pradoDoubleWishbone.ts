import type { PoloModule } from '@/types/polo';

export const pradoDoubleWishboneModule: PoloModule = {
  id: 'prado-double-wishbone',
  title: 'Heavy-Duty Double-Wishbone Suspension & RHD Rack',
  shortTitle: 'Double-Wishbone 4×4',
  subtitle: 'Upper & Lower A-Arms • Coil-Over Shock • 6×139.7 Brakes • RHD',
  phase: 3,
  status: 'ready',
  difficulty: 'Beginner',
  description:
    'Built to survive East African murram tracks and deep washouts. Unlike MacPherson struts on compact cars, the Prado & Hilux use twin Upper and Lower Wishbones to control camber accurately under heavy load.',
  specs: [
    { label: 'Front Geometry', value: 'Independent Double-Wishbone' },
    { label: 'Wheel Hubs', value: '6×139.7 Heavy Ventilated' },
    { label: 'Steering Layout', value: 'RHD Hydraulic Rack' },
    { label: 'UG Safety Check', value: 'Lower Ball Joint Every 10k' },
  ],
  defaultCameraPos: [-1.8, 3.1, 6.2],
  defaultTargetPos: [0, 0.35, 0.15],
  parts: [
    {
      id: 'dw-upper-arm',
      name: 'Upper Control Arm (UCA) & Upper Ball Joint',
      shortLabel: 'Upper wishbone',
      vwCode: '48610-60070',
      category: 'Double-Wishbone',
      cameraPos: [3.8, 2.5, 4.2],
      targetPos: [1.35, 0.85, 0],
      pinPos: [1.45, 1.15, 0.25],
      explodedOffset: [0.6, 0.9, 0],
      summary:
        'Tubular/forged upper A-arm linking the ladder-frame chassis to the top of the tall steering knuckle, keeping front tires upright during heavy cornering and dips.',
      howItWorks:
        'Forms a four-bar parallelogram with the lower arm so wheel camber barely changes even across 200mm of rough upcountry suspension travel.',
      failureSymptoms: [
        'Squeaking over speed humps from dry upper control arm bushes',
        'Top-of-wheel inward lean or loose knock when rocking the raised tire at 12 and 6 o’clock',
      ],
      maintenanceNote:
        'Check upper arm inner bush alignment bolts during wheel alignment; seized cam bolts are common after muddy seasons.',
      obdCodes: [],
    },
    {
      id: 'dw-lower-arm-bj',
      name: 'Lower Control Arm (LCA) & Load-Bearing Lower Ball Joint',
      shortLabel: 'Lower arm & ball joint',
      vwCode: '48068-60030',
      category: 'Critical Safety',
      cameraPos: [3.2, 1.0, 3.8],
      targetPos: [1.25, -0.45, 0.05],
      pinPos: [1.35, -0.58, 0.35],
      explodedOffset: [0.55, -0.85, 0.25],
      summary:
        'Massive forged lower wishbone carrying the full vehicle weight through the coil-over mount and heavy-duty lower ball joint.',
      howItWorks:
        'Supports vertical spring force and lateral braking loads simultaneously; the lower ball joint is in constant tension/compression.',
      failureSymptoms: [
        'Heavy metallic clunk over sharp potholes or steering wandering on highways',
        'CATASTROPHIC COLLAPSE RISK: A neglected, worn lower ball joint can pop out completely, collapsing the front wheel into the fender!',
      ],
      maintenanceNote:
        'UGANDA SAFETY RULE: Use ONLY Genuine Toyota lower ball joints (never cheap unmarked aftermarket joints)—always pry-bar check lower ball joint play every 10,000 km!',
      obdCodes: [],
    },
    {
      id: 'dw-coilover-shock',
      name: 'Heavy-Duty Coil-Over Damper & 6×139.7 Brake Hub',
      shortLabel: 'Coil-over & 6-lug hub',
      vwCode: '48510-69415',
      category: 'Damping & Brakes',
      cameraPos: [4.6, 2.1, 3.8],
      targetPos: [1.85, 0.55, 0],
      pinPos: [1.95, 1.25, -0.15],
      explodedOffset: [0.95, 0.95, 0],
      summary:
        'Coaxial heavy-gauge coil spring over a large-bore hydraulic shock mounted directly onto the lower wishbone, beside a 4-piston ventilated 6×139.7 brake rotor.',
      howItWorks:
        'Absorbs sustained corrugated murram washboard heat without fading while the wishbones—not the shock shaft—handle all steering side loads.',
      failureSymptoms: [
        'Oily shock body, wallowing nose dive under braking, and rapid tire cupping on rough roads',
        'Brake pedal pulsation from warped ventilated rotors after driving hot brakes through deep rainwater puddles',
      ],
      maintenanceNote:
        'Upgrade to heavy-duty twin-tube or foam-cell dampers (KYB / Bilstein / Old Man Emu) if regularly carrying full passengers and cargo upcountry.',
      obdCodes: [],
    },
    {
      id: 'dw-rhd-rack',
      name: 'RHD Heavy-Duty Hydraulic Steering Rack & Column',
      shortLabel: 'RHD 4×4 steering rack',
      vwCode: '44200-60170',
      category: 'RHD Steering',
      cameraPos: [2.2, 2.2, 5.2],
      targetPos: [0.45, 0.45, 0.85],
      pinPos: [0.55, 1.22, 1.15],
      explodedOffset: [0.25, 0.55, 0.95],
      summary:
        'Right-hand-drive hydraulic rack-and-pinion mounted to the ladder frame with heavy inner tie rods and poly/rubber mounting bushes.',
      howItWorks:
        'Engine-driven hydraulic pump supplies high-pressure Dexron III assist to turn heavy all-terrain 265/65R17 tires effortlessly in mud.',
      failureSymptoms: [
        'Vague steering wander on highways when the rack mounting bushings soften from oil leaks',
        'Red power-steering fluid weeping past torn accordion rack boots',
      ],
      maintenanceNote:
        'Inspect rack mounting bushes and inner tie-rod ends whenever front alignment drifts after hitting deep potholes.',
      obdCodes: [],
    },
  ],
};
