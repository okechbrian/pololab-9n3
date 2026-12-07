'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { coolingChargingModule } from '@/data/modules/coolingCharging';
import { usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';
import { useStudioTextures } from '../proceduralTextures';

const COOLANT_COUNT = 20;
const BELT_TICKS = 34;

const PARTS_MAP = Object.fromEntries(
  coolingChargingModule.parts.map((part) => [part.id, part])
);

export default function CoolingChargingAssembly() {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const cutawayMode = usePoloStore((s) => s.cutawayMode);
  const theme = usePoloStore((s) => s.theme);
  const textures = useStudioTextures();
  const inkColor = theme === 'light' ? '#1e293b' : '#38bdf8';

  // Visual selection states
  const pumpVis = usePartVisualState('water-pump');
  const thermoVis = usePartVisualState('thermostat-housing');
  const radVis = usePartVisualState('radiator-fan');
  const tankVis = usePartVisualState('expansion-tank');
  const altVis = usePartVisualState('alternator');
  const beltVis = usePartVisualState('serpentine-belt');

  // Animation refs
  const clockRef = useRef(0);
  const impellerRef = useRef<THREE.Group>(null);
  const pumpPulleyRef = useRef<THREE.Mesh>(null);
  const fanGroupRef = useRef<THREE.Group>(null);
  const altRotorRef = useRef<THREE.Group>(null);
  const altPulleyRef = useRef<THREE.Mesh>(null);
  const crankPulleyRef = useRef<THREE.Mesh>(null);
  const tensionerPulleyRef = useRef<THREE.Mesh>(null);

  const coldParticlesRef = useRef<THREE.InstancedMesh>(null);
  const jacketParticlesRef = useRef<THREE.InstancedMesh>(null);
  const hotParticlesRef = useRef<THREE.InstancedMesh>(null);
  const tankParticlesRef = useRef<THREE.InstancedMesh>(null);
  const beltTicksRef = useRef<THREE.InstancedMesh>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const pt = useMemo(() => new THREE.Vector3(), []);

  const geometries = useMemo(() => {
    // 1. Cold lower hose: Radiator lower-left -> Water Pump
    const coldCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.05, 0.14, 1.62),
      new THREE.Vector3(-1.28, 0.12, 1.25),
      new THREE.Vector3(-1.35, 0.25, 0.65),
    ]);
    const coldTube = new THREE.TubeGeometry(coldCurve, 22, 0.068, 12, false);

    // 2. Engine block water jacket: Water Pump -> Block -> Thermostat
    const jacketCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.22, 0.35, 0.42),
      new THREE.Vector3(-0.65, 0.48, -0.25),
      new THREE.Vector3(0.45, 0.66, -0.25),
      new THREE.Vector3(1.32, 0.85, 0.22),
    ]);
    const jacketTube = new THREE.TubeGeometry(jacketCurve, 26, 0.065, 12, false);

    // 3. Hot upper hose: Thermostat -> Radiator upper-right
    const hotCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.35, 0.92, 0.42),
      new THREE.Vector3(1.25, 1.12, 1.05),
      new THREE.Vector3(1.05, 1.12, 1.62),
    ]);
    const hotTube = new THREE.TubeGeometry(hotCurve, 22, 0.068, 12, false);

    // 4. G12++ Expansion Tank bleed & suction loop
    const tankCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.08, 1.22, 1.48),
      new THREE.Vector3(1.38, 1.55, 0.45),
      new THREE.Vector3(1.55, 1.56, -0.78),
      new THREE.Vector3(1.35, 0.85, -0.15),
    ]);
    const tankTube = new THREE.TubeGeometry(tankCurve, 28, 0.032, 10, false);

    // 5. 6PK Serpentine Belt closed loop in YZ plane at x = -1.65
    const beltCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-1.65, -0.52, 0.12), // bottom of crank pulley
        new THREE.Vector3(-1.65, -0.22, 0.4),
        new THREE.Vector3(-1.65, 0.35, 0.78), // outer water pump
        new THREE.Vector3(-1.65, 1.32, 0.9), // outer alternator
        new THREE.Vector3(-1.65, 1.52, 0.72), // top alternator
        new THREE.Vector3(-1.65, 1.18, 0.5),
        new THREE.Vector3(-1.65, 0.62, -0.02), // auto tensioner idler
        new THREE.Vector3(-1.65, -0.25, -0.14), // back of crank pulley
      ],
      true,
      'catmullrom',
      0.28
    );
    const beltTube = new THREE.TubeGeometry(beltCurve, 64, 0.036, 8, true);

    return {
      coldCurve,
      coldTube,
      jacketCurve,
      jacketTube,
      hotCurve,
      hotTube,
      tankCurve,
      tankTube,
      beltCurve,
      beltTube,
    };
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (isPlaying) {
      clockRef.current += dt * speed * 3.6;
    }

    const angle = clockRef.current;

    if (crankPulleyRef.current) crankPulleyRef.current.rotation.x = angle;
    if (pumpPulleyRef.current) pumpPulleyRef.current.rotation.x = angle * 1.8;
    if (impellerRef.current) impellerRef.current.rotation.x = angle * 1.8;
    if (altPulleyRef.current) altPulleyRef.current.rotation.x = angle * 2.1;
    if (altRotorRef.current) altRotorRef.current.rotation.x = angle * 2.1;
    if (tensionerPulleyRef.current)
      tensionerPulleyRef.current.rotation.x = -angle * 2.2;
    if (fanGroupRef.current) fanGroupRef.current.rotation.z = angle * 1.45;

    // Animate 4 coolant thermal streams
    const flowPhase = (angle * 0.065) % 1;
    const streams: [
      THREE.InstancedMesh | null,
      THREE.CatmullRomCurve3,
    ][] = [
      [coldParticlesRef.current, geometries.coldCurve],
      [jacketParticlesRef.current, geometries.jacketCurve],
      [hotParticlesRef.current, geometries.hotCurve],
      [tankParticlesRef.current, geometries.tankCurve],
    ];

    for (let s = 0; s < streams.length; s++) {
      const [mesh, curve] = streams[s];
      if (!mesh) continue;
      for (let i = 0; i < COOLANT_COUNT; i++) {
        const u = (i / COOLANT_COUNT + flowPhase) % 1;
        curve.getPointAt(u, pt);
        dummy.position.copy(pt);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }

    // Animate belt motion rib markers
    const beltMesh = beltTicksRef.current;
    if (beltMesh) {
      const beltPhase = (angle * 0.055) % 1;
      for (let i = 0; i < BELT_TICKS; i++) {
        const u = (i / BELT_TICKS + beltPhase) % 1;
        geometries.beltCurve.getPointAt(u, pt);
        dummy.position.copy(pt);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        beltMesh.setMatrixAt(i, dummy.matrix);
      }
      beltMesh.instanceMatrix.needsUpdate = true;
    }
  });

  const ghostOpacity = cutawayMode ? 0.14 : 0.34;
  const housingOpacity = cutawayMode ? 0.24 : 0.92;

  return (
    <group position={[0, 0, 0]}>
      {/* GHOST ENGINE BLOCK CONTEXT + THERMAL COOLANT LINES */}
      <group>
        <mesh position={[0, 0.45, -0.35]}>
          <boxGeometry args={[2.55, 1.65, 1.15]} />
          <meshStandardMaterial
            color="#64748b"
            metalness={0.5}
            roughness={0.45}
            transparent
            opacity={ghostOpacity}
            depthWrite={false}
          />
          <Edges color={inkColor} threshold={18} />
        </mesh>

        {/* Translucent Coolant Tubes */}
        <mesh geometry={geometries.coldTube}>
          <meshStandardMaterial
            color="#38bdf8"
            transparent
            opacity={0.28}
            depthWrite={false}
          />
        </mesh>
        <mesh geometry={geometries.jacketTube}>
          <meshStandardMaterial
            color="#f59e0b"
            transparent
            opacity={0.26}
            depthWrite={false}
          />
        </mesh>
        <mesh geometry={geometries.hotTube}>
          <meshStandardMaterial
            color="#ef4444"
            transparent
            opacity={0.3}
            depthWrite={false}
          />
        </mesh>
        <mesh geometry={geometries.tankTube}>
          <meshStandardMaterial
            color="#f472b6"
            transparent
            opacity={0.32}
            depthWrite={false}
          />
        </mesh>

        {/* Animated Coolant Thermal Particles */}
        <instancedMesh
          ref={coldParticlesRef}
          args={[undefined, undefined, COOLANT_COUNT]}
        >
          <sphereGeometry args={[0.036, 10, 10]} />
          <meshBasicMaterial color="#38bdf8" />
        </instancedMesh>
        <instancedMesh
          ref={jacketParticlesRef}
          args={[undefined, undefined, COOLANT_COUNT]}
        >
          <sphereGeometry args={[0.036, 10, 10]} />
          <meshBasicMaterial color="#fb923c" />
        </instancedMesh>
        <instancedMesh
          ref={hotParticlesRef}
          args={[undefined, undefined, COOLANT_COUNT]}
        >
          <sphereGeometry args={[0.038, 10, 10]} />
          <meshBasicMaterial color="#ef4444" />
        </instancedMesh>
        <instancedMesh
          ref={tankParticlesRef}
          args={[undefined, undefined, COOLANT_COUNT]}
        >
          <sphereGeometry args={[0.024, 8, 8]} />
          <meshBasicMaterial color="#f472b6" />
        </instancedMesh>
      </group>

      {/* 1. BELT-DRIVEN WATER PUMP & IMPELLER */}
      <SelectablePart
        partId="water-pump"
        explodedOffset={PARTS_MAP['water-pump'].explodedOffset}
      >
        <group position={[-1.35, 0.35, 0.58]}>
          {/* Cutaway Cast Aluminum Volute Housing */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.28, 0.28, 0.32, 24]} />
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.8}
              roughness={0.3}
              bumpMap={textures?.castAluminum}
              bumpScale={0.012}
              transparent={cutawayMode}
              opacity={cutawayMode ? (pumpVis.isSelected ? 0.36 : 0.24) : 0.94}
              depthWrite={!cutawayMode}
              emissive={pumpVis.emissive}
              emissiveIntensity={pumpVis.emissiveIntensity}
            />
            <Edges color={inkColor} threshold={22} />
          </mesh>

          {/* Spinning 6-Blade Pump Impeller */}
          <group ref={impellerRef} position={[0.05, 0, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.07, 0.07, 0.14, 14]} />
              <meshStandardMaterial color="#d97706" metalness={0.85} roughness={0.24} />
            </mesh>
            {Array.from({ length: 6 }).map((_, i) => {
              const a = (i / 6) * Math.PI * 2;
              return (
                <mesh
                  key={`imp-${i}`}
                  position={[0, Math.cos(a) * 0.12, Math.sin(a) * 0.12]}
                  rotation={[a, 0, 0]}
                >
                  <boxGeometry args={[0.1, 0.14, 0.025]} />
                  <meshStandardMaterial
                    color="#d97706"
                    metalness={0.85}
                    roughness={0.26}
                    emissive={pumpVis.emissive}
                    emissiveIntensity={pumpVis.emissiveIntensity}
                  />
                </mesh>
              );
            })}
          </group>

          {/* Pump Pulley */}
          <mesh
            ref={pumpPulleyRef}
            position={[-0.3, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
          >
            <cylinderGeometry args={[0.2, 0.2, 0.1, 24]} />
            <meshStandardMaterial
              color="#334155"
              metalness={0.8}
              roughness={0.32}
              emissive={pumpVis.emissive}
              emissiveIntensity={pumpVis.emissiveIntensity}
            />
          </mesh>
        </group>
      </SelectablePart>

      {/* 2. THERMOSTAT HOUSING & 87°C WAX VALVE */}
      <SelectablePart
        partId="thermostat-housing"
        explodedOffset={PARTS_MAP['thermostat-housing'].explodedOffset}
      >
        <group position={[1.35, 0.85, 0.25]}>
          {/* Composite Thermostat Housing */}
          <mesh castShadow>
            <boxGeometry args={[0.42, 0.42, 0.44]} />
            <meshStandardMaterial
              color="#1e293b"
              metalness={0.28}
              roughness={0.58}
              transparent={cutawayMode}
              opacity={cutawayMode ? (thermoVis.isSelected ? 0.42 : 0.28) : 0.95}
              depthWrite={!cutawayMode}
              emissive={thermoVis.emissive}
              emissiveIntensity={thermoVis.emissiveIntensity}
            />
          </mesh>

          {/* Internal Brass 87°C Wax Thermostat + Spring */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.14, 0.14, 0.04, 20]} />
            <meshStandardMaterial
              color="#f59e0b"
              metalness={0.86}
              roughness={0.24}
              emissive={thermoVis.emissive}
              emissiveIntensity={thermoVis.emissiveIntensity}
            />
          </mesh>
          <mesh position={[0, 0, -0.09]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.075, 0.075, 0.18, 14]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.88} roughness={0.22} />
          </mesh>

          {/* G62 Sensor Port Top */}
          <mesh position={[0, 0.26, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.12, 14]} />
            <meshStandardMaterial color="#16a34a" roughness={0.45} />
          </mesh>
        </group>
      </SelectablePart>

      {/* 3. CROSSFLOW RADIATOR & DUAL-SPEED ELECTRIC FAN */}
      <SelectablePart
        partId="radiator-fan"
        explodedOffset={PARTS_MAP['radiator-fan'].explodedOffset}
      >
        <group position={[0, 0.65, 1.68]}>
          {/* Aluminum Core Frame */}
          <mesh castShadow>
            <boxGeometry args={[2.15, 1.18, 0.12]} />
            <meshStandardMaterial
              color="#94a3b8"
              metalness={0.84}
              roughness={0.32}
              transparent={cutawayMode}
              opacity={cutawayMode ? 0.45 : 0.92}
              emissive={radVis.emissive}
              emissiveIntensity={radVis.emissiveIntensity}
            />
          </mesh>

          {/* Crossflow Thermal Gradient Tubes (Hot Top Red -> Cool Bottom Blue) */}
          {[
            { y: 0.42, color: '#ef4444' },
            { y: 0.21, color: '#f97316' },
            { y: 0.0, color: '#f59e0b' },
            { y: -0.21, color: '#38bdf8' },
            { y: -0.42, color: '#0284c7' },
          ].map((row, idx) => (
            <mesh key={`rad-row-${idx}`} position={[0, row.y, 0]}>
              <boxGeometry args={[2.08, 0.1, 0.135]} />
              <meshStandardMaterial
                color={row.color}
                metalness={0.4}
                roughness={0.4}
                emissive={radVis.emissive}
                emissiveIntensity={radVis.emissiveIntensity}
              />
            </mesh>
          ))}

          {/* Left & Right Nylon End Tanks */}
          {[-1.14, 1.14].map((tx, idx) => (
            <mesh key={`tank-${idx}`} position={[tx, 0, 0]} castShadow>
              <boxGeometry args={[0.16, 1.24, 0.2]} />
              <meshStandardMaterial
                color="#0f172a"
                roughness={0.62}
                emissive={radVis.emissive}
                emissiveIntensity={radVis.emissiveIntensity}
              />
            </mesh>
          ))}

          {/* Brass F18 Dual-Speed Fan Thermoswitch */}
          <mesh position={[-1.24, -0.35, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.055, 0.055, 0.14, 6]} />
            <meshStandardMaterial color="#d97706" metalness={0.88} roughness={0.22} />
          </mesh>

          {/* Fan Shroud Ring + Spinning 7-Blade Fan */}
          <group position={[0, 0, -0.14]}>
            <mesh>
              <torusGeometry args={[0.48, 0.04, 10, 32]} />
              <meshStandardMaterial color="#1e293b" roughness={0.6} />
            </mesh>
            <group ref={fanGroupRef}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.12, 0.12, 0.08, 18]} />
                <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.35} />
              </mesh>
              {Array.from({ length: 7 }).map((_, i) => {
                const a = (i / 7) * Math.PI * 2;
                return (
                  <mesh
                    key={`fan-blade-${i}`}
                    position={[Math.cos(a) * 0.28, Math.sin(a) * 0.28, 0]}
                    rotation={[0.35, 0, a]}
                  >
                    <boxGeometry args={[0.34, 0.085, 0.018]} />
                    <meshStandardMaterial
                      color="#475569"
                      roughness={0.45}
                      emissive={radVis.emissive}
                      emissiveIntensity={radVis.emissiveIntensity}
                    />
                  </mesh>
                );
              })}
            </group>
          </group>
        </group>
      </SelectablePart>

      {/* 4. PRESSURIZED EXPANSION TANK & G32 SENSOR */}
      <SelectablePart
        partId="expansion-tank"
        explodedOffset={PARTS_MAP['expansion-tank'].explodedOffset}
      >
        <group position={[1.55, 1.65, -0.78]}>
          {/* Translucent Spherical Reservoir */}
          <mesh castShadow>
            <sphereGeometry args={[0.34, 24, 24]} />
            <meshStandardMaterial
              color="#e2e8f0"
              transparent
              opacity={0.34}
              depthWrite={false}
              emissive={tankVis.emissive}
              emissiveIntensity={tankVis.emissiveIntensity}
            />
          </mesh>
          {/* Glowing Pink G12++ Coolant Fill */}
          <mesh position={[0, -0.04, 0]}>
            <sphereGeometry args={[0.29, 20, 20, 0, Math.PI * 2, Math.PI * 0.38, Math.PI * 0.62]} />
            <meshStandardMaterial
              color="#ec4899"
              emissive="#db2777"
              emissiveIntensity={0.42}
              roughness={0.2}
            />
          </mesh>
          {/* Iconic VW Blue 1.4 Bar Pressure Cap */}
          <mesh position={[0, 0.33, 0]}>
            <cylinderGeometry args={[0.13, 0.13, 0.09, 18]} />
            <meshStandardMaterial color="#0284c7" roughness={0.45} />
          </mesh>
          {/* Twin Silver G32 Level Sensor Prongs */}
          {[-0.035, 0.035].map((px, idx) => (
            <mesh key={`g32-prong-${idx}`} position={[px, 0.08, 0.08]}>
              <cylinderGeometry args={[0.01, 0.01, 0.24, 8]} />
              <meshStandardMaterial color="#f1f5f9" metalness={0.92} roughness={0.18} />
            </mesh>
          ))}
        </group>
      </SelectablePart>

      {/* 5. 90A/110A ALTERNATOR & VOLTAGE REGULATOR */}
      <SelectablePart
        partId="alternator"
        explodedOffset={PARTS_MAP['alternator'].explodedOffset}
      >
        <group position={[-1.35, 1.32, 0.72]}>
          {/* Cutaway Cast Aluminum Alternator Case */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.32, 0.32, 0.44, 24]} />
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.82}
              roughness={0.28}
              transparent={cutawayMode}
              opacity={cutawayMode ? (altVis.isSelected ? 0.36 : housingOpacity) : 0.94}
              depthWrite={!cutawayMode}
              emissive={altVis.emissive}
              emissiveIntensity={altVis.emissiveIntensity}
            />
          </mesh>

          {/* Exposed Copper Stator Windings */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.26, 0.26, 0.26, 20]} />
            <meshStandardMaterial
              color="#d97706"
              metalness={0.88}
              roughness={0.24}
              emissive={altVis.emissive}
              emissiveIntensity={altVis.emissiveIntensity}
            />
          </mesh>

          {/* Spinning Rotor + Cooling Fan */}
          <group ref={altRotorRef}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.14, 0.14, 0.36, 16]} />
              <meshStandardMaterial color="#475569" metalness={0.88} roughness={0.25} />
            </mesh>
          </group>

          {/* Rear Black Voltage Regulator Cap + B+ Stud */}
          <mesh position={[0.25, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.26, 0.26, 0.08, 20]} />
            <meshStandardMaterial color="#0f172a" roughness={0.62} />
          </mesh>

          {/* Front Overrunning Clutch Pulley */}
          <mesh
            ref={altPulleyRef}
            position={[-0.3, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
          >
            <cylinderGeometry args={[0.18, 0.18, 0.1, 20]} />
            <meshStandardMaterial
              color="#334155"
              metalness={0.85}
              roughness={0.28}
              emissive={altVis.emissive}
              emissiveIntensity={altVis.emissiveIntensity}
            />
          </mesh>
        </group>
      </SelectablePart>

      {/* 6. 6PK SERPENTINE BELT & AUTO TENSIONER */}
      <SelectablePart
        partId="serpentine-belt"
        explodedOffset={PARTS_MAP['serpentine-belt'].explodedOffset}
      >
        <group>
          {/* Crankshaft Harmonic Damper Pulley */}
          <mesh
            ref={crankPulleyRef}
            position={[-1.65, -0.25, 0.12]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
          >
            <cylinderGeometry args={[0.27, 0.27, 0.11, 26]} />
            <meshStandardMaterial
              color="#475569"
              metalness={0.86}
              roughness={0.28}
              emissive={beltVis.emissive}
              emissiveIntensity={beltVis.emissiveIntensity}
            />
          </mesh>

          {/* Spring-Loaded Auto Tensioner Idler + Arm */}
          <mesh
            ref={tensionerPulleyRef}
            position={[-1.65, 0.62, 0.12]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
          >
            <cylinderGeometry args={[0.14, 0.14, 0.1, 20]} />
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.88}
              roughness={0.24}
              emissive={beltVis.emissive}
              emissiveIntensity={beltVis.emissiveIntensity}
            />
          </mesh>
          <mesh position={[-1.52, 0.56, 0.0]} rotation={[0.45, 0, 0]}>
            <boxGeometry args={[0.08, 0.28, 0.12]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.32} />
          </mesh>

          {/* Closed 6PK EPDM Serpentine Belt */}
          <mesh geometry={geometries.beltTube} castShadow>
            <meshStandardMaterial
              color="#0f172a"
              metalness={0.15}
              roughness={0.82}
              emissive={beltVis.emissive}
              emissiveIntensity={beltVis.emissiveIntensity}
            />
          </mesh>

          {/* Belt Motion Rib Ticks */}
          <instancedMesh
            ref={beltTicksRef}
            args={[undefined, undefined, BELT_TICKS]}
          >
            <sphereGeometry args={[0.022, 8, 8]} />
            <meshBasicMaterial color="#38bdf8" />
          </instancedMesh>
        </group>
      </SelectablePart>
    </group>
  );
}
