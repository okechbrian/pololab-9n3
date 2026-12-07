'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { sensorMapModule } from '@/data/modules/sensorMap';
import { usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';
import { useStudioTextures } from '../proceduralTextures';

const CYL_X = [-1.5, -0.5, 0.5, 1.5] as const;
const PULSES_PER_HARNESS = 6;
const HARNESS_COUNT = 6;
const TOTAL_PULSES = HARNESS_COUNT * PULSES_PER_HARNESS;

const PARTS_MAP = Object.fromEntries(
  sensorMapModule.parts.map((part) => [part.id, part])
);

function createImpulseWheelGeometry() {
  const shape = new THREE.Shape();
  const teeth = 28;
  const steps = teeth * 2;
  const outerR = 0.44;
  const rootR = 0.39;

  for (let i = 0; i <= steps; i++) {
    const angle = (i / steps) * Math.PI * 2;
    // Create 2-tooth missing gap (60-2 style reference gap)
    const isGap = i >= steps - 4;
    const r = isGap ? rootR : i % 2 === 0 ? outerR : rootR;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const bore = new THREE.Path();
  bore.absarc(0, 0, 0.14, 0, Math.PI * 2, true);
  shape.holes.push(bore);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.06,
    bevelEnabled: false,
  });
  geo.center();
  return geo;
}

export default function SensorMapAssembly() {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const cutawayMode = usePoloStore((s) => s.cutawayMode);
  const theme = usePoloStore((s) => s.theme);
  const textures = useStudioTextures();
  const inkColor = theme === 'light' ? '#1e293b' : '#38bdf8';

  // Visual selection states
  const ecuVis = usePartVisualState('ecu-j220');
  const g28Vis = usePartVisualState('sensor-g28');
  const g40Vis = usePartVisualState('sensor-g40');
  const g62Vis = usePartVisualState('sensor-g62');
  const g71Vis = usePartVisualState('sensor-g71-g42');
  const g39Vis = usePartVisualState('sensor-g39');
  const j338Vis = usePartVisualState('actuator-j338');

  // Animation refs
  const clockRef = useRef(0);
  const impulseWheelRef = useRef<THREE.Group>(null);
  const camShutterRef = useRef<THREE.Group>(null);
  const throttlePlateRef = useRef<THREE.Mesh>(null);
  const ecuLedRef = useRef<THREE.Mesh>(null);
  const g39HeaterRef = useRef<THREE.Mesh>(null);
  const pulseInstancedRef = useRef<THREE.InstancedMesh>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const pt = useMemo(() => new THREE.Vector3(), []);

  const geometries = useMemo(() => {
    const impulseWheel = createImpulseWheelGeometry();

    // Ghost intake & exhaust tubes for spatial orientation
    const ghostIntakeRunners = CYL_X.map((cx) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(cx, 1.32, 0.72),
        new THREE.Vector3(cx, 1.48, 1.15),
        new THREE.Vector3(cx * 0.78, 1.15, 1.58),
      ]);
      return new THREE.TubeGeometry(curve, 16, 0.09, 10, false);
    });

    const ghostExhaustRunners = CYL_X.map((cx) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(cx, 1.26, -0.72),
        new THREE.Vector3(cx * 0.85, 1.16, -1.16),
        new THREE.Vector3(0, 0.56, -1.48),
      ]);
      return new THREE.TubeGeometry(curve, 16, 0.08, 10, false);
    });

    // 6 Sensor-to-ECU signal harness paths leading back to J220 [-2.45, 1.38, 1.35]
    const harnessCurves = [
      // G28 -> J220
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(1.95, -0.58, 0.62),
        new THREE.Vector3(1.65, -0.35, 1.18),
        new THREE.Vector3(-0.35, 0.35, 1.35),
        new THREE.Vector3(-2.15, 1.18, 1.32),
      ]),
      // G40 -> J220
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.35, 2.25, -0.35),
        new THREE.Vector3(-1.95, 2.2, 0.25),
        new THREE.Vector3(-2.35, 1.78, 0.95),
        new THREE.Vector3(-2.4, 1.52, 1.25),
      ]),
      // G62 -> J220
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(1.95, 1.06, 0.48),
        new THREE.Vector3(1.45, 1.95, 0.85),
        new THREE.Vector3(-0.75, 2.02, 1.05),
        new THREE.Vector3(-2.22, 1.54, 1.28),
      ]),
      // G71/G42 -> J220
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.45, 1.46, 1.75),
        new THREE.Vector3(-0.55, 1.62, 1.78),
        new THREE.Vector3(-1.45, 1.56, 1.62),
        new THREE.Vector3(-2.18, 1.4, 1.42),
      ]),
      // G39 -> J220
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.2, 0.62, -1.62),
        new THREE.Vector3(-0.95, 0.95, -1.45),
        new THREE.Vector3(-2.28, 1.25, -0.35),
        new THREE.Vector3(-2.44, 1.35, 1.1),
      ]),
      // J338 -> J220
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.68, 1.26, 1.62),
        new THREE.Vector3(-1.95, 1.34, 1.58),
        new THREE.Vector3(-2.2, 1.36, 1.44),
      ]),
    ];

    const harnessTubes = harnessCurves.map(
      (curve) => new THREE.TubeGeometry(curve, 24, 0.024, 8, false)
    );

    return {
      impulseWheel,
      ghostIntakeRunners,
      ghostExhaustRunners,
      harnessCurves,
      harnessTubes,
    };
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (isPlaying) {
      clockRef.current += dt * speed * 3.2;
    }

    const angle = clockRef.current;

    if (impulseWheelRef.current) {
      impulseWheelRef.current.rotation.x = angle;
    }
    if (camShutterRef.current) {
      camShutterRef.current.rotation.x = angle * 0.5;
    }
    if (throttlePlateRef.current) {
      // Butterfly opens smoothly proportionally to speed + subtle idle jitter
      const openFrac = Math.min(0.85, Math.max(0.06, (speed - 0.1) * 0.42));
      const wobble = Math.sin(angle * 0.9) * 0.03;
      throttlePlateRef.current.rotation.z = openFrac * (Math.PI * 0.45) + wobble;
    }

    if (ecuLedRef.current) {
      const mat = ecuLedRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(angle * 2.4));
    }

    if (g39HeaterRef.current) {
      const mat = g39HeaterRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.4 + 0.45 * (0.5 + 0.5 * Math.sin(angle * 1.1));
    }

    // Stream diagnostic signal packets along all 6 sensor harnesses toward J220
    const pulseMesh = pulseInstancedRef.current;
    if (pulseMesh) {
      const phase = (angle * 0.14) % 1;
      let idx = 0;
      for (let h = 0; h < HARNESS_COUNT; h++) {
        const curve = geometries.harnessCurves[h];
        for (let p = 0; p < PULSES_PER_HARNESS; p++) {
          const u = (p / PULSES_PER_HARNESS + phase + h * 0.11) % 1;
          curve.getPointAt(u, pt);
          dummy.position.copy(pt);
          dummy.scale.setScalar(1);
          dummy.updateMatrix();
          pulseMesh.setMatrixAt(idx++, dummy.matrix);
        }
      }
      pulseMesh.instanceMatrix.needsUpdate = true;
    }
  });

  const ghostOpacity = cutawayMode ? 0.13 : 0.34;

  return (
    <group position={[0, 0, 0]}>
      {/* GHOST ENGINE BAY REFERENCE SILHOUETTE (NON-SELECTABLE CONTEXT) */}
      <group>
        {/* Cylinder Block */}
        <mesh position={[0, 0.25, 0]}>
          <boxGeometry args={[4.1, 1.65, 1.38]} />
          <meshStandardMaterial
            color="#64748b"
            metalness={0.5}
            roughness={0.5}
            transparent
            opacity={ghostOpacity}
            depthWrite={false}
          />
          <Edges color={inkColor} threshold={18} />
        </mesh>
        {/* Cylinder Head + Valve Cover */}
        <mesh position={[0, 1.65, 0]}>
          <boxGeometry args={[4.15, 1.05, 1.4]} />
          <meshStandardMaterial
            color="#94a3b8"
            metalness={0.5}
            roughness={0.45}
            transparent
            opacity={ghostOpacity}
            depthWrite={false}
          />
          <Edges color={inkColor} threshold={18} />
        </mesh>
        {/* Sump */}
        <mesh position={[0, -0.95, 0]}>
          <boxGeometry args={[3.9, 0.58, 1.28]} />
          <meshStandardMaterial
            color="#334155"
            transparent
            opacity={ghostOpacity}
            depthWrite={false}
          />
          <Edges color={inkColor} threshold={18} />
        </mesh>
        {/* Composite Intake Plenum */}
        <mesh position={[0, 1.12, 1.6]} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.25, 2.2, 8, 18]} />
          <meshStandardMaterial
            color="#475569"
            transparent
            opacity={ghostOpacity + 0.06}
            depthWrite={false}
          />
        </mesh>
        {geometries.ghostIntakeRunners.map((geo, i) => (
          <mesh key={`g-in-${i}`} geometry={geo}>
            <meshStandardMaterial
              color="#475569"
              transparent
              opacity={ghostOpacity}
              depthWrite={false}
            />
          </mesh>
        ))}
        {/* Exhaust Collector + Pre-Cat */}
        {geometries.ghostExhaustRunners.map((geo, i) => (
          <mesh key={`g-ex-${i}`} geometry={geo}>
            <meshStandardMaterial
              color="#78716c"
              transparent
              opacity={ghostOpacity + 0.06}
              depthWrite={false}
            />
          </mesh>
        ))}
        <mesh position={[0, 0.02, -1.48]}>
          <cylinderGeometry args={[0.25, 0.22, 0.85, 18]} />
          <meshStandardMaterial
            color="#64748b"
            transparent
            opacity={ghostOpacity + 0.05}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* ANIMATED SIGNAL HARNESSES & DATA PACKETS TO J220 ECU */}
      <group>
        {geometries.harnessTubes.map((geo, idx) => (
          <mesh key={`harness-${idx}`} geometry={geo}>
            <meshStandardMaterial
              color="#1e293b"
              metalness={0.25}
              roughness={0.7}
            />
          </mesh>
        ))}
        <instancedMesh
          ref={pulseInstancedRef}
          args={[undefined, undefined, TOTAL_PULSES]}
        >
          <sphereGeometry args={[0.036, 10, 10]} />
          <meshBasicMaterial color="#38bdf8" />
        </instancedMesh>
      </group>

      {/* 1. ENGINE CONTROL UNIT (J220) */}
      <SelectablePart
        partId="ecu-j220"
        explodedOffset={PARTS_MAP['ecu-j220'].explodedOffset}
      >
        <group position={[-2.45, 1.38, 1.35]}>
          {/* Finned Die-Cast Aluminum ECU Enclosure */}
          <mesh castShadow>
            <boxGeometry args={[0.42, 0.62, 0.52]} />
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.86}
              roughness={0.26}
              emissive={ecuVis.emissive}
              emissiveIntensity={ecuVis.emissiveIntensity}
            />
          </mesh>
          {/* Cooling Fins */}
          {[-0.18, -0.06, 0.06, 0.18].map((fy, idx) => (
            <mesh key={`ecu-fin-${idx}`} position={[-0.22, fy, 0]}>
              <boxGeometry args={[0.04, 0.04, 0.48]} />
              <meshStandardMaterial
                color="#94a3b8"
                metalness={0.85}
                roughness={0.28}
                emissive={ecuVis.emissive}
                emissiveIntensity={ecuVis.emissiveIntensity}
              />
            </mesh>
          ))}
          {/* Dual Multi-Pin Black Harness Headers */}
          {[-0.13, 0.13].map((pz, idx) => (
            <mesh key={`ecu-plug-${idx}`} position={[0.24, -0.04, pz]}>
              <boxGeometry args={[0.12, 0.34, 0.2]} />
              <meshStandardMaterial color="#0f172a" roughness={0.65} />
            </mesh>
          ))}
          {/* Pulsing CAN / K-Line Status LED */}
          <mesh ref={ecuLedRef} position={[0, 0.32, 0.15]}>
            <sphereGeometry args={[0.038, 12, 12]} />
            <meshBasicMaterial color="#10b981" transparent opacity={0.9} />
          </mesh>
        </group>
      </SelectablePart>

      {/* 2. CRANKSHAFT SPEED SENSOR (G28) & 60-2 IMPULSE WHEEL */}
      <SelectablePart
        partId="sensor-g28"
        explodedOffset={PARTS_MAP['sensor-g28'].explodedOffset}
      >
        <group>
          {/* 60-2 Crank Impulse Wheel */}
          <group ref={impulseWheelRef} position={[2.12, -0.65, 0]}>
            <mesh
              geometry={geometries.impulseWheel}
              rotation={[0, Math.PI / 2, 0]}
              castShadow
            >
              <meshStandardMaterial
                color="#94a3b8"
                metalness={0.88}
                roughness={0.24}
                emissive={g28Vis.emissive}
                emissiveIntensity={g28Vis.emissiveIntensity}
              />
            </mesh>
          </group>

          {/* G28 Sensor Probe Bolted Adjacent to Impulse Ring */}
          <group position={[1.95, -0.62, 0.56]} rotation={[Math.PI / 2, 0, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.065, 0.065, 0.28, 16]} />
              <meshStandardMaterial
                color="#0f172a"
                metalness={0.25}
                roughness={0.6}
                emissive={g28Vis.emissive}
                emissiveIntensity={g28Vis.emissiveIntensity}
              />
            </mesh>
            {/* Inductive Probe Tip */}
            <mesh position={[0, -0.17, 0]}>
              <cylinderGeometry args={[0.04, 0.04, 0.08, 12]} />
              <meshStandardMaterial
                color="#38bdf8"
                emissive="#38bdf8"
                emissiveIntensity={0.45}
              />
            </mesh>
            {/* 3-Pin Connector Collar */}
            <mesh position={[0, 0.17, 0]}>
              <boxGeometry args={[0.11, 0.1, 0.12]} />
              <meshStandardMaterial color="#334155" roughness={0.55} />
            </mesh>
          </group>
        </group>
      </SelectablePart>

      {/* 3. CAMSHAFT POSITION HALL SENSOR (G40) */}
      <SelectablePart
        partId="sensor-g40"
        explodedOffset={PARTS_MAP['sensor-g40'].explodedOffset}
      >
        <group position={[-1.35, 2.02, -0.35]}>
          {/* Rotating Cam Half-Moon Shutter Wheel */}
          <group ref={camShutterRef} position={[0, -0.14, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.18, 0.18, 0.05, 20, 1, false, 0, Math.PI]} />
              <meshStandardMaterial
                color="#cbd5e1"
                metalness={0.9}
                roughness={0.2}
                emissive={g40Vis.emissive}
                emissiveIntensity={g40Vis.emissiveIntensity}
              />
            </mesh>
          </group>

          {/* G40 Hall-Effect Sensor Body */}
          <mesh position={[0, 0.14, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.055, 0.26, 16]} />
            <meshStandardMaterial
              color="#0f172a"
              metalness={0.25}
              roughness={0.58}
              emissive={g40Vis.emissive}
              emissiveIntensity={g40Vis.emissiveIntensity}
            />
          </mesh>
          {/* 3-Pin Hall Cap */}
          <mesh position={[0, 0.29, 0]}>
            <boxGeometry args={[0.12, 0.08, 0.12]} />
            <meshStandardMaterial color="#38bdf8" roughness={0.45} />
          </mesh>
        </group>
      </SelectablePart>

      {/* 4. DUAL COOLANT TEMPERATURE SENSOR (G62 / G2) */}
      <SelectablePart
        partId="sensor-g62"
        explodedOffset={PARTS_MAP['sensor-g62'].explodedOffset}
      >
        <group position={[1.95, 0.96, 0.45]}>
          {/* Thermostat / Coolant Housing Neck */}
          <mesh position={[-0.14, -0.06, -0.08]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.14, 0.14, 0.28, 18]} />
            <meshStandardMaterial
              color="#1e293b"
              roughness={0.65}
              emissive={g62Vis.emissive}
              emissiveIntensity={g62Vis.emissiveIntensity}
            />
          </mesh>
          {/* Iconic VW Green 4-Pin G62/G2 Sensor */}
          <mesh position={[0, 0.04, 0]} rotation={[0, 0, -Math.PI / 4]} castShadow>
            <cylinderGeometry args={[0.075, 0.075, 0.22, 16]} />
            <meshStandardMaterial
              color="#16a34a"
              metalness={0.15}
              roughness={0.45}
              emissive={g62Vis.emissive}
              emissiveIntensity={g62Vis.emissiveIntensity}
            />
          </mesh>
          {/* Brass Thermal Probe Tip */}
          <mesh position={[-0.08, -0.04, 0]} rotation={[0, 0, -Math.PI / 4]}>
            <cylinderGeometry args={[0.04, 0.032, 0.14, 12]} />
            <meshStandardMaterial color="#d97706" metalness={0.86} roughness={0.22} />
          </mesh>
        </group>
      </SelectablePart>

      {/* 5. MAP & INTAKE AIR TEMP SENSOR (G71 / G42) */}
      <SelectablePart
        partId="sensor-g71-g42"
        explodedOffset={PARTS_MAP['sensor-g71-g42'].explodedOffset}
      >
        <group position={[0.45, 1.35, 1.72]}>
          <mesh castShadow>
            <boxGeometry args={[0.18, 0.18, 0.22]} />
            <meshStandardMaterial
              color="#0f172a"
              metalness={0.22}
              roughness={0.6}
              emissive={g71Vis.emissive}
              emissiveIntensity={g71Vis.emissiveIntensity}
            />
          </mesh>
          {/* Flange Mounting Ear + Bolt */}
          <mesh position={[0.12, 0, -0.04]}>
            <boxGeometry args={[0.1, 0.12, 0.04]} />
            <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.3} />
          </mesh>
          {/* Amber IAT NTC Thermistor Tip */}
          <mesh position={[0, 0, -0.15]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.038, 0.032, 0.14, 12]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.35} />
          </mesh>
        </group>
      </SelectablePart>

      {/* 6. UPSTREAM LAMBDA / O2 SENSOR (G39) */}
      <SelectablePart
        partId="sensor-g39"
        explodedOffset={PARTS_MAP['sensor-g39'].explodedOffset}
      >
        <group position={[0.2, 0.56, -1.52]} rotation={[-0.55, 0, -0.35]}>
          {/* Stainless Hex Body */}
          <mesh castShadow>
            <cylinderGeometry args={[0.065, 0.065, 0.22, 6]} />
            <meshStandardMaterial
              color="#e2e8f0"
              metalness={0.9}
              roughness={0.2}
              emissive={g39Vis.emissive}
              emissiveIntensity={g39Vis.emissiveIntensity}
            />
          </mesh>
          {/* Ceramic Heater Glow Band */}
          <mesh ref={g39HeaterRef} position={[0, -0.14, 0]}>
            <cylinderGeometry args={[0.042, 0.036, 0.12, 14]} />
            <meshStandardMaterial
              color="#ea580c"
              emissive="#f97316"
              emissiveIntensity={0.6}
            />
          </mesh>
          {/* Weatherproof Sleeve */}
          <mesh position={[0, 0.16, 0]}>
            <cylinderGeometry args={[0.042, 0.042, 0.14, 12]} />
            <meshStandardMaterial color="#38bdf8" roughness={0.45} />
          </mesh>
        </group>
      </SelectablePart>

      {/* 7. ELECTRONIC THROTTLE BODY (J338) */}
      <SelectablePart
        partId="actuator-j338"
        explodedOffset={PARTS_MAP['actuator-j338'].explodedOffset}
      >
        <group position={[-1.65, 1.15, 1.62]}>
          {/* Aluminum Throttle Housing */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.24, 0.24, 0.34, 24, 1, true]} />
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.86}
              roughness={0.26}
              side={THREE.DoubleSide}
              emissive={j338Vis.emissive}
              emissiveIntensity={j338Vis.emissiveIntensity}
            />
          </mesh>

          {/* Animated Brass Butterfly Valve Plate */}
          <mesh
            ref={throttlePlateRef}
            position={[-0.04, 0, 0]}
            rotation={[0, 0, 0.18]}
          >
            <cylinderGeometry args={[0.2, 0.2, 0.025, 20]} />
            <meshStandardMaterial
              color="#d97706"
              metalness={0.88}
              roughness={0.22}
              emissive={j338Vis.emissive}
              emissiveIntensity={j338Vis.emissiveIntensity}
            />
          </mesh>

          {/* Black Servo Motor & Dual Potentiometer Cover (G186/G187/G188) */}
          <mesh position={[0, 0.26, 0.1]} castShadow>
            <boxGeometry args={[0.28, 0.24, 0.22]} />
            <meshStandardMaterial
              color="#0f172a"
              metalness={0.25}
              roughness={0.62}
              emissive={j338Vis.emissive}
              emissiveIntensity={j338Vis.emissiveIntensity}
            />
          </mesh>
        </group>
      </SelectablePart>
    </group>
  );
}
