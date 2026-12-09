import type { LessonStep, ModuleId } from '@/types/polo';

export const MODULE_STEPS: Record<ModuleId, LessonStep[]> = {
  'bts-engine': [
    {
      step: 1,
      title: 'Intake: draw air & fuel',
      subtitle: '0° – 180° Crank',
      description:
        'The intake camshaft opens both intake valves while the piston moves down, pulling filtered air through the manifold as the injector sprays fuel.',
      highlightPartId: 'intake-manifold',
    },
    {
      step: 2,
      title: 'Compression: squeeze mixture',
      subtitle: '180° – 360° Crank',
      description:
        'All four valves seal shut and the rising piston compresses the air-fuel charge tightly against the cylinder head chamber.',
      highlightPartId: 'pistons-rods',
    },
    {
      step: 3,
      title: 'Power: spark & push',
      subtitle: '360° – 540° Crank',
      description:
        'The pencil ignition coil fires the spark plug near TDC; expanding combustion gas drives the piston down to spin the crankshaft in 1-3-4-2 order.',
      highlightPartId: 'ignition-coils',
    },
    {
      step: 4,
      title: 'Exhaust: clear & chain sync',
      subtitle: '540° – 720° Crank',
      description:
        'The exhaust cam opens the exhaust valves to expel burnt gas while the oil-lubricated roller timing chain keeps both cams locked at exact 2:1 speed.',
      highlightPartId: 'timing-chain',
    },
  ],
  'gearbox-09g': [
    {
      step: 1,
      title: 'Hydraulic coupling launch',
      subtitle: 'Torque Converter',
      description:
        'The engine-driven impeller slings JWS 3309 ATF across the stator into the turbine, multiplying torque smoothly from a standstill without a dry clutch.',
      highlightPartId: 'torque-converter',
    },
    {
      step: 2,
      title: 'Valve body hydraulic routing',
      subtitle: '8 Solenoids + G93',
      description:
        'The TCM pulses solenoids N88–N93 and N282–N283 to route pressurized ATF to specific clutch packs while G93 tracks fluid temperature.',
      highlightPartId: 'valve-body',
    },
    {
      step: 3,
      title: 'Lepelletier 6-speed ratios',
      subtitle: 'Planetary Gearset',
      description:
        'Holding or driving the sun, planet carrier, and ring gear in combination produces 6 forward gears and reverse inside one compact housing.',
      highlightPartId: 'planetary-gearset',
    },
    {
      step: 4,
      title: 'Heat-exchanger cooling',
      subtitle: '35°C – 45°C Level',
      description:
        'Hot ATF circulates through the coolant heat exchanger to survive Kampala gridlock; fluid level must be set strictly between 35°C and 45°C.',
      highlightPartId: 'atf-cooler-loop',
    },
  ],
  'sensor-map': [
    {
      step: 1,
      title: 'Crank & cam sync',
      subtitle: 'G28 + G40',
      description:
        'The G28 60-2 trigger wheel tells J220 exact RPM and TDC while G40 identifies which cylinder is on its compression stroke.',
      highlightPartId: 'sensor-g28',
    },
    {
      step: 2,
      title: 'Speed-density air metering',
      subtitle: 'G71 MAP + G42 IAT',
      description:
        'Instead of a MAF sensor, the BTS calculates air mass from intake manifold vacuum (G71) and air temperature (G42).',
      highlightPartId: 'sensor-g71-g42',
    },
    {
      step: 3,
      title: 'Drive-by-wire throttle',
      subtitle: 'J338 Butterfly',
      description:
        'J220 commands the motorized J338 throttle butterfly smoothly for idle control and load while reading dual position tracks.',
      highlightPartId: 'actuator-j338',
    },
    {
      step: 4,
      title: 'Closed-loop fuel trim',
      subtitle: 'G62 Temp + G39 Lambda',
      description:
        'Once coolant (G62) reaches operating temp, the G39 oxygen sensor trims injector pulse width continuously to protect fuel economy and catalyst health.',
      highlightPartId: 'sensor-g39',
    },
  ],
  'steering-suspension': [
    {
      step: 1,
      title: 'RHD driver input',
      subtitle: 'Right Column + G250',
      description:
        'Turning the right-hand steering wheel rotates the right-side rack pinion while the G250 sensor measures steering speed for the J500 controller.',
      highlightPartId: 'steering-rack',
    },
    {
      step: 2,
      title: 'On-demand EHPS boost',
      subtitle: 'Front-Left Pump',
      description:
        'The electric TRW/Koyo pump on the front-left rail ramps up RPM only when steering, sending green VW G 004 000 M2 fluid across to assist the rack.',
      highlightPartId: 'ehps-pump',
    },
    {
      step: 3,
      title: 'Strut & wishbone geometry',
      subtitle: 'MacPherson + 5×100',
      description:
        'Each MacPherson strut absorbs vertical pothole impacts while the lower wishbone locates the wheel hub laterally under braking and cornering.',
      highlightPartId: 'macpherson-strut',
    },
    {
      step: 4,
      title: 'Console bush load path',
      subtitle: '6Q0 -> 6LL Upgrade',
      description:
        'Braking forces push directly into the rear console bush; upgrading torn 2-web stock bushes (6Q0 407 183) to solid Cupra bushes (6LL) eliminates clunking.',
      highlightPartId: 'console-bush',
    },
  ],
  'cooling-charging': [
    {
      step: 1,
      title: 'Belt-driven circulation',
      subtitle: '6PK Belt + Water Pump',
      description:
        'The serpentine belt spins the water pump continuously, pushing G12++ coolant into the aluminum BTS cylinder block and head jackets.',
      highlightPartId: 'water-pump',
    },
    {
      step: 2,
      title: '87°C thermostat regulation',
      subtitle: 'Bypass -> Full Loop',
      description:
        'Below 87°C the thermostat stays closed for fast warm-up; above 87°C it opens to route hot coolant out to the crossflow radiator.',
      highlightPartId: 'thermostat-housing',
    },
    {
      step: 3,
      title: 'Radiator & F18 fan cooling',
      subtitle: 'Traffic Airflow',
      description:
        'In slow equatorial traffic, the F18 thermo-switch triggers low and high fan speeds to pull air through the radiator fins and shed heat.',
      highlightPartId: 'radiator-fan',
    },
    {
      step: 4,
      title: '110A charging support',
      subtitle: 'Alternator + G12++ Tank',
      description:
        'The 110A alternator keeps system voltage near 14.2V so high-draw loads like the F18 fan and EHPS steering pump never sag.',
      highlightPartId: 'alternator',
    },
  ],
  'fielder-1nz-engine': [
    {
      step: 1,
      title: 'MAF air metering',
      subtitle: 'Hot-Wire Sensor',
      description:
        'Filtered air passes across the heated MAF wire so the Toyota ECM measures exact incoming air mass before opening the electronic throttle.',
      highlightPartId: 'nz-intake-maf',
    },
    {
      step: 2,
      title: 'VVT-i hydraulic phasing',
      subtitle: 'OCV Oil Pressure',
      description:
        'The Oil Control Valve routes clean 5W-30 oil into the intake cam phaser drum to shift intake valve opening timing for torque or economy.',
      highlightPartId: 'nz-vvti-phaser',
    },
    {
      step: 3,
      title: 'Sequential 1-3-4-2 fire',
      subtitle: 'Denso Coils + Injectors',
      description:
        'Four individual Denso coils ignite the compressed mixture while the offset crankshaft reduces piston side-load friction.',
      highlightPartId: 'nz-coils-injectors',
    },
    {
      step: 4,
      title: 'Oil-bathed chain drive',
      subtitle: '2:1 Timing Chain',
      description:
        'A maintenance-free roller chain and hydraulic tensioner synchronize both camshafts to the crankshaft for 250,000+ km with clean oil.',
      highlightPartId: 'nz-timing-chain',
    },
  ],
  'fielder-super-cvti': [
    {
      step: 1,
      title: 'Smooth converter launch',
      subtitle: 'Flex-Lockup',
      description:
        'The torque converter cushions takeoffs on steep Kampala hills and engages its lock-up clutch early above ~20 km/h for fuel economy.',
      highlightPartId: 'cvt-torque-converter',
    },
    {
      step: 2,
      title: 'Primary pulley squeeze',
      subtitle: 'Hydraulic Sheave',
      description:
        'As you accelerate, hydraulic pressure closes the movable primary cone, pushing the steel belt outward to a wider effective diameter.',
      highlightPartId: 'cvt-primary-pulley',
    },
    {
      step: 3,
      title: 'Steel push-belt transfer',
      subtitle: '400+ Steel Blocks',
      description:
        'Instead of pulling like a rubber belt, stacked steel V-elements push torque around the cones under high clamping force.',
      highlightPartId: 'cvt-steel-belt',
    },
    {
      step: 4,
      title: 'CVTF-FE cooling & clamping',
      subtitle: '35°C – 45°C Check',
      description:
        'The valve body clamps the secondary pulley and circulates Toyota CVTF-FE through the heat exchanger—never substitute red Dexron ATF.',
      highlightPartId: 'cvt-valve-body',
    },
  ],
  'fielder-rhd-eps': [
    {
      step: 1,
      title: 'RHD column torque sense',
      subtitle: 'Dry Electric EPS',
      description:
        'Turning the right-hand steering wheel twists an internal torsion bar; the torque sensor signals the column EPS motor immediately.',
      highlightPartId: 'eps-column-motor',
    },
    {
      step: 2,
      title: 'Zero-fluid rack drive',
      subtitle: 'Dry RHD Rack',
      description:
        'Electric assist multiplies your steering input straight into the dry rack-and-pinion—eliminating hydraulic pumps, hoses, and fluid leaks.',
      highlightPartId: 'eps-dry-rack',
    },
    {
      step: 3,
      title: 'Murram impact damping',
      subtitle: 'MacPherson + 4×100',
      description:
        'Front gas struts and coil springs absorb deep pothole hits while the lower control arm locates the wheel knuckle under braking.',
      highlightPartId: 'eps-struts',
    },
    {
      step: 4,
      title: 'Anti-roll link stability',
      subtitle: 'Drop Links & Bushes',
      description:
        'Vertical stabilizer links connect the torsion bar to the struts—worn link joints are the #1 source of light knocking on Kampala roads.',
      highlightPartId: 'eps-stabilizer',
    },
  ],
};
