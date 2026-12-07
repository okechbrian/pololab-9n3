import type { PoloModule } from '@/types/polo';

export const steeringSuspensionModule: PoloModule = {
  id: 'steering-suspension',
  title: 'Electro-Hydraulic Steering & Front Suspension',
  shortTitle: 'Steering & Susp.',
  subtitle: 'MacPherson Strut • TRW/Koyo EHPS • Console Bush',
  phase: 4,
  status: 'ready',
  difficulty: 'Beginner',
  description:
    'Front subframe geometry of the 2006 Polo 9N3 combining MacPherson struts, a TRW or Koyo electro-hydraulic power steering (EHPS) pump tucked beneath the battery tray, and the famous rear lower-arm console bush wear point.',
  specs: [
    { label: 'Front Layout', value: 'MacPherson Strut + Subframe' },
    { label: 'Steering Assist', value: 'TRW / Koyo EHPS' },
    { label: 'PS Fluid', value: 'VW G 004 000 M2 (Green)' },
    { label: 'Known 9N3 Wear', value: 'Console Bush (6Q0 407 183)' },
  ],
  defaultCameraPos: [5.4, 2.8, 5.8],
  defaultTargetPos: [0, 0.25, 0],
  parts: [
    {
      id: 'macpherson-strut',
      name: 'MacPherson Strut, Coil Spring & Top Mount',
      vwCode: '6Q0 413 031',
      category: 'Suspension',
      cameraPos: [4.8, 2.2, 3.8],
      targetPos: [1.85, 0.85, 0.1],
      pinPos: [1.92, 1.48, 0.28],
      explodedOffset: [0.95, 1.15, 0],
      summary:
        'Combined telescopic gas/hydraulic damper and helical coil spring forming both the vertical suspension member and the upper steering pivot axis for each front wheel hub.',
      howItWorks:
        'Compresses and rebounds over road bumps to keep the tire planted while rotating smoothly on an axial ball bearing inside the rubber top mount whenever you turn the steering wheel.',
      failureSymptoms: [
        'Sharp metallic "twang" or spring-bind groan when turning the wheel slowly at parking speeds (seized strut top bearing)',
        'Oily film down the damper body and bouncy, nose-diving braking from blown strut seals',
        'Snapped bottom coil spring tail rattling inside the lower spring perch cup',
      ],
      maintenanceNote:
        'Always replace front struts, top strut mounts, axial bearings, and bump stops in pairs (left + right). Torque the upper shock nut with a pass-through wrench—never use an impact gun on the chrome damper shaft.',
      obdCodes: [],
    },
    {
      id: 'steering-rack',
      name: 'Electro-Hydraulic Steering Rack & Tie Rods',
      vwCode: '6Q2 423 055 / G250',
      category: 'Steering',
      cameraPos: [3.2, 1.9, -4.6],
      targetPos: [0, 0.12, -0.68],
      pinPos: [0, 0.35, -0.78],
      explodedOffset: [0, 0.55, -1.45],
      summary:
        'Aluminum rack-and-pinion steering gear mounted along the subframe rear edge with pressurized hydraulic assist cylinder, inner/outer tie rods, and G250 steering angle sensor.',
      howItWorks:
        'Turning the steering wheel rotates the pinion against the toothed steel rack while a rotary spool valve directs pressurized G 004 000 M2 fluid to assist left or right travel. The G250 sensor reports turning speed to the J500 pump controller.',
      failureSymptoms: [
        'Amber steering wheel warning light on dash with sudden heavy steering when G250 sensor fails or floods',
        'Green power-steering fluid pooling inside split rubber rack gaiter boots (blown inner rack seals)',
        'Vague dead-zone on center or knocking over sharp bumps from worn inner tie-rod axial joints',
      ],
      maintenanceNote:
        'IMPORTANT 9N3 CHECK: Verify whether your car uses a TRW or Koyo steering rack before ordering G250 sensors or tie rods—they are not interchangeable. Re-check front toe alignment whenever tie rods are disturbed.',
      obdCodes: ['00816', '01290', '00566'],
      liveReadouts: [
        {
          label: 'Steering Angle (G250)',
          pid: 'Mod 44 / Grp 002',
          unit: '°',
          nominal: 0.0,
          amplitude: 24.0,
          decimals: 1,
          normalRange: '-540 to +540 °',
        },
        {
          label: 'Rack Assist Current',
          pid: 'Mod 44 / Grp 001',
          unit: 'A',
          nominal: 7.2,
          amplitude: 4.5,
          speedScale: 2.5,
          decimals: 1,
          normalRange: '2 – 65 A peak',
        },
      ],
    },
    {
      id: 'ehps-pump',
      name: 'TRW / Koyo Electro-Hydraulic Pump',
      vwCode: 'J500 / 6Q0 423 156',
      category: 'Steering',
      cameraPos: [-4.6, 1.8, 4.0],
      targetPos: [-1.72, 0.45, 0.78],
      pinPos: [-1.78, 1.05, 0.95],
      explodedOffset: [-1.25, 0.65, 1.15],
      summary:
        'Electric-motor-driven hydraulic vane/gear pump with integrated J500 ECU and green-capped fluid reservoir mounted under the left headlamp/battery tray.',
      howItWorks:
        'Instead of draining engine power via a belt, the J500 controller spins the electric pump on demand—idling quietly straight ahead (~1,500 rpm) and ramping up to ~4,500 rpm when G250 detects rapid parking-lot steering inputs.',
      failureSymptoms: [
        'Intermittent steering loss accompanied by dimming headlights (high 50A+ draw exposes a weak battery or alternator)',
        'Amber steering light + continuous pump whine or dead pump from moisture ingress into the J500 PCB',
        'Foaming fluid and groan on lock from low G 004 000 M2 fluid level or aeration',
      ],
      maintenanceNote:
        'Use ONLY VW G 004 000 M2 (green synthetic mineral/CHF 11S–202 hydraulic fluid)—NEVER red Dexron ATF, which swells 9N3 rack seals. Always check battery resting voltage and alternator 14.2V output before condemning an EHPS pump.',
      obdCodes: ['00566', '01288', '01309', '00816'],
      liveReadouts: [
        {
          label: 'Pump Motor Speed',
          pid: 'Mod 44 / Grp 003',
          unit: 'rpm',
          nominal: 1650,
          amplitude: 380,
          speedScale: 450,
          decimals: 0,
          normalRange: '1,400 – 4,500 rpm',
        },
        {
          label: 'J500 Supply Voltage',
          pid: 'Mod 44 / Grp 001',
          unit: 'V',
          nominal: 14.1,
          amplitude: 0.15,
          decimals: 2,
          normalRange: '13.2 – 14.5 V',
        },
      ],
    },
    {
      id: 'lower-control-arm',
      name: 'Lower Wishbone Control Arm & Ball Joint',
      vwCode: '6Q0 407 151',
      category: 'Suspension',
      cameraPos: [3.8, -0.05, 4.2],
      targetPos: [1.22, -0.45, 0.2],
      pinPos: [1.35, -0.52, 0.56],
      explodedOffset: [0.65, -0.85, 0.65],
      summary:
        'Stamped steel lower wishbone arm locating the bottom of the steering knuckle via a 3-bolt lower ball joint while pivoting on front and rear subframe bushes.',
      howItWorks:
        'Holds front wheel camber and caster geometry rigid during hard braking and cornering while allowing smooth vertical suspension travel.',
      failureSymptoms: [
        'Single sharp "clunk" when transitioning from reverse to forward braking (worn ball joint or loose pivot)',
        'Car pulls left/right under braking or wanders over highway ruts',
        'Uneven inner or outer shoulder tire wear',
      ],
      maintenanceNote:
        'Final-torque the front horizontal control-arm pivot bolt only with the front wheels loaded at normal ride height—tightening it with wheels hanging twists and tears the front rubber bush.',
      obdCodes: [],
    },
    {
      id: 'console-bush',
      name: 'Rear Control Arm Console Bush (9N3 Wear Point)',
      vwCode: '6Q0 407 183 / 6LL Cupra',
      category: 'Known Wear Point',
      cameraPos: [2.8, 0.45, 3.2],
      targetPos: [0.76, -0.45, -0.22],
      pinPos: [0.76, -0.35, -0.22],
      explodedOffset: [0.35, -1.25, -0.85],
      summary:
        'Cast-aluminum rear subframe console housing the famous Polo 9N3 rear wishbone rubber bush, where the hexagonal steel rear arm tang slides straight in.',
      howItWorks:
        'Absorbs longitudinal fore-aft braking and road-impact forces on the lower control arm while allowing vertical swing. Factory 9N3 2-web voided bushes flex heavily under braking.',
      failureSymptoms: [
        'SIGNATURE 9N3 FAULT: Heavy clunk/thud from the front footwell when tapping the brakes or hitting speed bumps',
        'Visibly torn rubber webs when prying the rear wishbone tang inside the aluminum console',
        'Rapid inside-edge front tire wear and imprecise turn-in as toe shifts under braking',
      ],
      maintenanceNote:
        'PRO 9N3 UPGRADE: Do NOT refit the weak factory 2-web voided bush (6Q0 407 183). Press in the solid-rubber Seat Ibiza Cupra / Audi A2 upgrade bush (6LL 407 183) or Meyle HD 4-web bush—transforms front-end feel and lasts 3× longer.',
      obdCodes: [],
    },
    {
      id: 'anti-roll-bar',
      name: 'Anti-Roll Bar, Drop Links & Subframe',
      vwCode: '6Q0 411 305',
      category: 'Chassis & Stability',
      cameraPos: [3.8, 0.6, 4.8],
      targetPos: [0, -0.45, 0],
      pinPos: [-0.45, -0.62, 0.15],
      explodedOffset: [0, -1.15, 0.35],
      summary:
        'Central steel front subframe cradle carrying the torsion-spring anti-roll (sway) bar, twin D-clamp bushes, and vertical ball-jointed drop links connected to both struts.',
      howItWorks:
        'When one front wheel hits a bump or the body rolls in a corner, the torsion bar twists and transfers spring force to the opposite strut, reducing body roll without stiffening straight-line ride.',
      failureSymptoms: [
        'Rapid, hollow knocking or "rattling marbles" sound over cobbles or small potholes at low speed (worn drop link ball joints)',
        'Creaking speed-bump groan in cold/wet weather from dry D-bushes or early-9N plastic sway bar end collars cracking',
        'Subframe creak under steering lock if subframe stretch bolts have loosened',
      ],
      maintenanceNote:
        'Drop links are inexpensive and quick to replace in pairs with an M6 spline/hex counter-hold key. If replacing subframe bolts, always install new VW stretch bolts.',
      obdCodes: [],
    },
  ],
};
