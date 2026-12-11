import type { PoloModule } from '@/types/polo';

export const mazdaRhdChassisModule: PoloModule = {
  id: 'mazda-rhd-chassis',
  title: 'Mazda RHD Electric Steering, i-Activ AWD & i-ELOOP',
  shortTitle: 'Mazda RHD & i-ELOOP',
  subtitle: 'Right-Hand Drive EPS • 5×114.3 Brakes • Q-85 Start-Stop Battery',
  phase: 3,
  status: 'ready',
  difficulty: 'Beginner',
  description:
    'Modern CX-5 & Demio RHD chassis electronics: dry electric power steering, predictive i-Activ AWD rear coupling, and Q-85 EFB / i-ELOOP battery care—one of the most misunderstood maintenance items in Kampala.',
  specs: [
    { label: 'Steering Layout', value: 'Right-Hand Drive Dry EPS' },
    { label: 'Wheel Hubs', value: '5×114.3 Ventilated Disc' },
    { label: 'Battery Spec', value: 'Q-85 EFB (i-STOP Ready)' },
    { label: 'UG Alert', value: 'Don’t Fit Standard Battery!' },
  ],
  defaultCameraPos: [-1.8, 3.1, 6.2],
  defaultTargetPos: [0, 0.35, 0.15],
  parts: [
    {
      id: 'maz-rhd-eps',
      name: 'RHD Rack-Assisted Electric Power Steering (EPS)',
      shortLabel: 'RHD Mazda EPS',
      vwCode: 'KD45-32-110',
      category: 'RHD Steering',
      cameraPos: [2.2, 2.3, 5.1],
      targetPos: [0.5, 0.5, 0.9],
      pinPos: [0.55, 1.25, 1.15],
      explodedOffset: [0.2, 0.55, 0.95],
      summary:
        'Right-hand-drive dry electric steering system paired with Mazda G-Vectoring Control for precise urban handling.',
      howItWorks:
        'Uses an electric assist motor with zero hydraulic fluid leaks, modulating torque cleanly at highway speeds.',
      failureSymptoms: [
        'Amber steering icon if Q-85 battery voltage sags during cranking',
      ],
      maintenanceNote:
        'Check lower control arm bushes and front strut mounts after muddy upcountry trips.',
      obdCodes: ['U3003'],
    },
    {
      id: 'maz-ieloop-battery',
      name: 'i-STOP Q-85 EFB Battery & i-ELOOP Capacitor',
      shortLabel: 'Q-85 / i-ELOOP',
      vwCode: 'PE1T-18-520',
      category: 'UG Electronics Alert',
      cameraPos: [-3.8, 2.0, 4.2],
      targetPos: [-1.45, 0.65, -0.55],
      pinPos: [-1.52, 1.05, -0.45],
      explodedOffset: [-1.0, 0.65, -0.6],
      summary:
        'Enhanced Flooded Battery (Q-85 EFB) and regenerative braking capacitor powering frequent traffic-light engine restarts.',
      howItWorks:
        'Captures braking energy in seconds to run AC blowers and audio while i-STOP pauses the engine at Kampala traffic lights.',
      failureSymptoms: [
        'Blinking amber "i-STOP" warning light and dead battery in 4 months when a standard cheap lead-acid battery is installed instead of a Q-85 EFB battery!',
      ],
      maintenanceNote:
        'UGANDA MAZDA RULE: Always replace with a genuine Q-85 EFB start-stop battery and run the Battery Management System (BMS) reset sequence so i-STOP stops flashing.',
      obdCodes: ['P0A8D', 'B13D3'],
      liveReadouts: [
        {
          label: 'Q-85 State of Charge',
          pid: 'BMS SOC',
          unit: '%',
          nominal: 84,
          amplitude: 4,
          decimals: 0,
          normalRange: '> 75 % for i-STOP',
        },
      ],
    },
    {
      id: 'maz-front-suspension',
      name: 'MacPherson Struts, Control Arms & 5×114.3 Brakes',
      shortLabel: 'Struts & 5×114.3 hub',
      vwCode: 'KD35-34-700',
      category: 'Suspension',
      cameraPos: [4.6, 2.1, 3.8],
      targetPos: [1.85, 0.65, 0],
      pinPos: [1.95, 1.38, -0.15],
      explodedOffset: [0.95, 1.0, 0],
      summary:
        'High-caster MacPherson front struts and wide-base stamped lower arms tuned for crisp CX-5 crossover stability.',
      howItWorks:
        'Balances SUV ground clearance with car-like cornering response; rear stabilizer links and lower arm bushes take the brunt of pothole hits.',
      failureSymptoms: [
        'Light clunking over small speed bumps from worn front sway-bar end links or torn lower arm bushes',
      ],
      maintenanceNote:
        'Inspect front brake pads and slide pins every 15,000 km—Kampala dust can dry out caliper slide pins.',
      obdCodes: [],
    },
  ],
};
