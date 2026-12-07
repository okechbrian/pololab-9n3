import type { PoloModule } from '@/types/polo';

export const steeringSuspensionModule: PoloModule = {
  id: 'steering-suspension',
  title: 'Electro-Hydraulic Steering & Front Suspension',
  shortTitle: 'Steering RHD',
  subtitle: 'RHD (6Q2) • MacPherson Strut • TRW/Koyo EHPS • Console Bush',
  phase: 4,
  status: 'ready',
  difficulty: 'Beginner',
  description:
    'Right-hand-drive (RHD) front subframe geometry of the 2006 Polo 9N3: right-side steering column and rack pinion, TRW/Koyo EHPS pump on the left rail, MacPherson struts with 5×100 ventilated brakes, and the rear console bush wear point.',
  specs: [
    { label: 'Steering Spec', value: 'Right-Hand Drive (6Q2)' },
    { label: 'Front Layout', value: 'MacPherson + H-Subframe' },
    { label: 'PS Fluid', value: 'VW G 004 000 M2 (Green)' },
    { label: 'Known 9N3 Wear', value: 'Console Bush (6Q0 407 183)' },
  ],
  defaultCameraPos: [-1.8, 3.1, 6.2],
  defaultTargetPos: [0, 0.35, 0.15],
  parts: [
    {
      id: 'macpherson-strut',
      name: 'MacPherson Strut, Coil Spring & 5×100 Brake',
      shortLabel: 'MacPherson strut',
      vwCode: '6Q0 413 031',
      category: 'Suspension',
      cameraPos: [4.8, 2.2, 3.6],
      targetPos: [1.85, 0.75, 0],
      pinPos: [1.95, 1.48, -0.15],
      explodedOffset: [0.95, 1.1, 0],
      summary:
        'Combined telescopic damper and coil spring forming the vertical suspension and upper steering pivot for each 5×100 ventilated brake hub.',
      howItWorks:
        'Compresses over bumps to keep the tire planted while rotating smoothly on an axial ball bearing inside the rubber top mount whenever you turn the steering wheel.',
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
      name: 'RHD Steering Rack, Column & Tie Rods',
      shortLabel: 'Steering rack (RHD)',
      vwCode: '6Q2 423 055 / G250',
      category: 'Steering',
      cameraPos: [3.2, 2.2, 4.8],
      targetPos: [0.35, 0.45, 0.72],
      pinPos: [0.52, 1.25, 1.25],
      explodedOffset: [0, 0.5, 1.35],
      summary:
        'Right-hand-drive rack-and-pinion gear (pinion tower on the right side) with hydraulic assist cylinder, corrugated gaiters, tie rods, and G250 angle sensor.',
      howItWorks:
        'Turning the RHD wheel rotates the right-hand pinion against the steel rack while a spool valve directs pressurized G 004 000 M2 fluid to assist travel. The G250 sensor reports turning speed to the J500 pump controller.',
      failureSymptoms: [
        'Amber steering wheel warning light on dash with sudden heavy steering when G250 sensor fails or floods',
        'Green power-steering fluid pooling inside split rubber rack gaiter boots (blown inner rack seals)',
        'Vague dead-zone on center or knocking over sharp bumps from worn inner tie-rod axial joints',
      ],
      maintenanceNote:
        'IMPORTANT 9N3 CHECK: Verify whether your car uses a TRW or Koyo steering rack before ordering RHD (6Q2) G250 sensors or tie rods—they are not interchangeable. Re-check front toe alignment whenever tie rods are disturbed.',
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
      shortLabel: 'EHPS pump',
      vwCode: 'J500 / 6Q0 423 156',
      category: 'Steering',
      cameraPos: [-4.6, 2.0, -3.6],
      targetPos: [-1.72, 0.45, -0.68],
      pinPos: [-1.75, 1.02, -0.68],
      explodedOffset: [-1.25, 0.65, -1.1],
      summary:
        'Electric-motor-driven hydraulic pump with integrated J500 ECU and green-capped fluid reservoir mounted forward on the left chassis rail beneath the battery/headlamp.',
      howItWorks:
        'Spins on demand via the J500 controller—idling quietly straight ahead (~1,500 rpm) and ramping up to ~4,500 rpm when G250 detects rapid steering inputs, feeding pressure lines back to the RHD rack pinion.',
      failureSymptoms: [
        'Intermittent steering loss accompanied by dimming headlights (high 50A+ draw exposes a weak battery or alternator)',
        'Amber steering light + continuous pump whine or dead pump from moisture ingress into the J500 PCB',
        'Foaming fluid and groan on lock from low G 004 000 M2 fluid level or aeration',
      ],
      maintenanceNote:
        'Use ONLY VW G 004 000 M2 (green synthetic CHF 11S–202 hydraulic fluid)—NEVER red Dexron ATF, which swells 9N3 rack seals. Always check battery resting voltage and alternator 14.2V output before condemning an EHPS pump.',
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
      shortLabel: 'Control arm',
      vwCode: '6Q0 407 151',
      category: 'Suspension',
      cameraPos: [3.9, 0.25, 3.8],
      targetPos: [1.22, -0.45, 0],
      pinPos: [1.35, -0.45, -0.25],
      explodedOffset: [0.65, -0.85, -0.45],
      summary:
        'Stamped steel lower wishbone arm locating the steering knuckle via a 3-bolt lower ball joint while pivoting on the front bush and rear console tang.',
      howItWorks:
        'Holds front camber and caster geometry rigid during braking and cornering while allowing smooth vertical wheel travel.',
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
      shortLabel: 'Console bush',
      vwCode: '6Q0 407 183 / 6LL Cupra',
      category: 'Known Wear Point',
      cameraPos: [2.8, 0.55, 3.1],
      targetPos: [0.76, -0.45, 0.22],
      pinPos: [0.76, -0.32, 0.26],
      explodedOffset: [0.35, -1.2, 0.85],
      summary:
        'Cast-aluminum rear subframe console housing the Polo 9N3 2-web voided rubber bush, where the hexagonal rear wishbone tang slides in.',
      howItWorks:
        'Absorbs fore-aft braking and pothole impacts on the lower arm. Factory 2-web voided bushes flex and tear early across the thin horizontal rubber webs.',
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
      shortLabel: 'Anti-roll bar',
      vwCode: '6Q0 411 305',
      category: 'Chassis & Stability',
      cameraPos: [3.6, 0.8, 4.6],
      targetPos: [0, -0.48, 0.05],
      pinPos: [-0.45, -0.58, 0.22],
      explodedOffset: [0, -1.1, -0.35],
      summary:
        'Pressed steel H-frame front subframe carrying the torsion anti-roll bar, D-clamp bushes, and vertical drop links connected to both struts.',
      howItWorks:
        'Transfers roll force from one strut to the opposite side during cornering, reducing body roll without stiffening straight-line bump absorption.',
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
