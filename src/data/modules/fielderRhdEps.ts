import type { PoloModule } from '@/types/polo';

export const fielderRhdEpsModule: PoloModule = {
  id: 'fielder-rhd-eps',
  title: 'RHD Electric Power Steering (EPS) & Front Suspension',
  shortTitle: 'RHD EPS & Chassis',
  subtitle: 'Right-Hand Drive • Column EPS Motor • Murram-Duty Suspension',
  phase: 3,
  status: 'ready',
  difficulty: 'Beginner',
  description:
    'Unlike the VW Polo’s hydraulic EHPS pump, the 2012+ Toyota Fielder & Vitz use dry column-mounted Electric Power Steering (EPS) on the driver’s right side—zero power-steering fluid leaks, paired with simple MacPherson struts.',
  specs: [
    { label: 'Steering Layout', value: 'Right-Hand Drive Dry EPS' },
    { label: 'PS Fluid Required', value: 'None (100% Electric Motor)' },
    { label: 'Front Brakes', value: '4×100 Ventilated Disc' },
    { label: 'UG Top Wear', value: 'Rack Bushes, Links & Struts' },
  ],
  defaultCameraPos: [-1.8, 3.1, 6.2],
  defaultTargetPos: [0, 0.35, 0.15],
  parts: [
    {
      id: 'eps-column-motor',
      name: 'RHD Column-Mounted EPS Motor & Torque Sensor',
      shortLabel: 'RHD EPS motor',
      vwCode: '45250-12450',
      category: 'Electric Steering',
      cameraPos: [2.4, 2.4, 5.2],
      targetPos: [0.55, 0.95, 0.95],
      pinPos: [0.55, 1.38, 1.15],
      explodedOffset: [0.25, 0.7, 0.95],
      summary:
        'Brushless DC assist motor and optical torque sensor mounted directly onto the right-hand steering column inside the cabin.',
      howItWorks:
        'Measures how hard the driver twists the right-hand steering wheel and delivers instant electric torque assist via a worm gear—zero hydraulic hoses, pump, or fluid.',
      failureSymptoms: [
        'Red "P/S" warning light and sudden heavy steering when battery/alternator voltage drops or EPS ECU faults',
        'Light plastic rattle under the dashboard over corrugated murram roads from a worn rubber EPS damper star coupler',
      ],
      maintenanceNote:
        'UGANDA TIP: That irritating dashboard knock over rough Kampala roads on Fielders/Premios is often just a cheap UGX 30,000 rubber EPS steering damper star inside the column motor—not a whole steering rack!',
      obdCodes: ['C1515', 'C1552', 'C1554'],
      liveReadouts: [
        {
          label: 'EPS Motor Current',
          pid: 'EMPS Current',
          unit: 'A',
          nominal: 6.4,
          amplitude: 8.5,
          speedScale: 4.0,
          decimals: 1,
          normalRange: '0 – 65 A peak',
        },
        {
          label: 'Steering Torque',
          pid: 'Torque Sensor',
          unit: 'Nm',
          nominal: 1.8,
          amplitude: 2.2,
          decimals: 1,
          normalRange: '-8 to +8 Nm',
        },
      ],
    },
    {
      id: 'eps-dry-rack',
      name: 'Dry RHD Rack-and-Pinion & Inner Tie Rods',
      shortLabel: 'Dry RHD rack',
      vwCode: '45510-12460',
      category: 'Electric Steering',
      cameraPos: [0.2, 2.0, 4.9],
      targetPos: [0, 0.05, 0.62],
      pinPos: [-0.25, 0.25, 0.68],
      explodedOffset: [0, 0.35, 1.05],
      summary:
        'Dry mechanical rack-and-pinion with right-side pinion input, corrugated rubber dust boots, and inner/outer tie rod ends.',
      howItWorks:
        'Converts rotational input from the right-hand EPS column into linear side-to-side motion at both front steering knuckles.',
      failureSymptoms: [
        'Rapid metallic rattle over cobblestones or murram washboard when the plastic rack end bush wears oval',
        'Loose steering play and uneven front tire feathering from worn inner rack ends',
      ],
      maintenanceNote:
        'Inspect torn rubber rack bellows immediately after rainy-season puddles—red mud grit destroys dry rack teeth quickly once a boot splits.',
      obdCodes: [],
    },
    {
      id: 'eps-struts',
      name: 'MacPherson Struts, Coil Springs & 4×100 Brakes',
      shortLabel: 'MacPherson strut',
      vwCode: '48510-80495',
      category: 'Suspension',
      cameraPos: [4.6, 2.2, 3.8],
      targetPos: [1.85, 0.75, 0],
      pinPos: [1.95, 1.48, -0.15],
      explodedOffset: [0.95, 1.05, 0],
      summary:
        'Heavy-duty telescopic gas struts and coil springs supporting the front corners with 4×100 ventilated brake rotors.',
      howItWorks:
        'Damps vertical wheel impacts on potholes while pivoting smoothly on the upper strut mount bearing during steering.',
      failureSymptoms: [
        'Oil streaks down the black strut body and nose-diving over speed humps (blown seals)',
        'Creaking or popping when turning at parking speed from seized top mount bearings',
      ],
      maintenanceNote:
        'Avoid counterfeit shocks sold in unmarked boxes—genuine KYB or Toyota struts last 3–4× longer on Ugandan murram roads.',
      obdCodes: [],
    },
    {
      id: 'eps-control-arm',
      name: 'Lower Control Arm, Bushings & Ball Joint',
      shortLabel: 'Control arm & bush',
      vwCode: '48068-12300',
      category: 'Suspension',
      cameraPos: [2.8, 0.9, 3.4],
      targetPos: [1.1, -0.45, 0.05],
      pinPos: [1.18, -0.58, 0.28],
      explodedOffset: [0.45, -0.85, 0.3],
      summary:
        'Stamped steel lower A-arm connecting the front crossmember to the wheel knuckle via a compliance bushing and press-in lower ball joint.',
      howItWorks:
        'Holds front wheel camber and caster geometry steady under braking while articulating vertically over uneven terrain.',
      failureSymptoms: [
        'Heavy clunk when braking or pulling away from torn rear rubber compliance bushes',
        'Dangerous wheel wobble or squeaking over dips from a dry, worn lower ball joint',
      ],
      maintenanceNote:
        'Inspect lower ball joint rubber boots at every oil change—a failed ball joint can detach the front wheel suddenly on a pothole.',
      obdCodes: [],
    },
    {
      id: 'eps-stabilizer',
      name: 'Front Stabilizer Bar & Vertical Drop Links',
      shortLabel: 'Stabilizer links',
      vwCode: '48820-47010',
      category: 'Suspension',
      cameraPos: [-2.8, 0.8, 3.8],
      targetPos: [-0.85, -0.5, 0.25],
      pinPos: [-0.92, -0.52, 0.45],
      explodedOffset: [0, -0.85, 0.85],
      summary:
        'Torsion anti-roll bar linked to both MacPherson struts by vertical ball-jointed drop links.',
      howItWorks:
        'Twists to resist body roll during cornering while allowing both front wheels to move together over speed humps.',
      failureSymptoms: [
        'Sharp rapid "tok-tok-tok" knocking over small cracks and uneven tarmac (the single most common Kampala suspension noise)',
        'Rubber D-bush creaking over speed humps',
      ],
      maintenanceNote:
        'Always replace stabilizer drop links and D-bushes in pairs; they are inexpensive and immediately restore tight, quiet ride quality.',
      obdCodes: [],
    },
  ],
};
