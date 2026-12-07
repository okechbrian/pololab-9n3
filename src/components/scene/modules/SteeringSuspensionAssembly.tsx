'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { steeringSuspensionModule } from '@/data/modules/steeringSuspension';
import { usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';

const FLUID_PARTICLES = 30;
const PARTS_MAP = Object.fromEntries(
  steeringSuspensionModule.parts.map((part) => [part.id, part])
);

function createCoilSpringGeometry() {
  const pts: THREE.Vector3[] = [];
  const turns = 6.5;
  const samples = 84;
  const radius = 0.21;
  const height = 0.78;
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const angle = t * turns * Math.PI * 2;
    pts.push(
      new THREE.Vector3(
        Math.cos(angle) * radius,
        (t - 0.5) * height,
        Math.sin(angle) * radius
      )
    );
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, 90, 0.032, 10, false);
}

export default function SteeringSuspensionAssembly() {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const cutawayMode = usePoloStore((s) => s.cutawayMode);

  // Visual selection states
  const strutVis = usePartVisualState('macpherson-strut');
  const rackVis = usePartVisualState('steering-rack');
  const pumpVis = usePartVisualState('ehps-pump');
  const armVis = usePartVisualState('lower-control-arm');
  const bushVis = usePartVisualState('console-bush');
  const arbVis = usePartVisualState('anti-roll-bar');

  // Animation refs
  const clockRef = useRef(0);
  const strutLeftRef = useRef<THREE.Group>(null);
  const strutRightRef = useRef<THREE.Group>(null);
  const springLeftRef = useRef<THREE.Mesh>(null);
  const springRightRef = useRef<THREE.Mesh>(null);
  const hubLeftRef = useRef<THREE.Group>(null);
  const hubRightRef = useRef<THREE.Group>(null);
  const rackBarRef = useRef<THREE.Group>(null);
  const pinionShaftRef = useRef<THREE.Mesh>(null);
  const armLeftRef = useRef<THREE.Group>(null);
  const armRightRef = useRef<THREE.Group>(null);
  const fluidInstancedRef = useRef<THREE.InstancedMesh>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const pt = useMemo(() => new THREE.Vector3(), []);

  const geometries = useMemo(() => {
    const coilSpring = createCoilSpringGeometry();

    // Anti-roll bar U-shape
    const arbCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.55, -0.15, 0.16),
      new THREE.Vector3(-1.32, -0.52, -0.12),
      new THREE.Vector3(-0.65, -0.56, -0.25),
      new THREE.Vector3(0.65, -0.56, -0.25),
      new THREE.Vector3(1.32, -0.52, -0.12),
      new THREE.Vector3(1.55, -0.15, 0.16),
    ]);
    const arbTube = new THREE.TubeGeometry(arbCurve, 44, 0.045, 12, false);

    // EHPS Pump -> Steering Rack pressure line
    const pressureCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.62, 0.42, 0.58),
      new THREE.Vector3(-1.42, 0.25, 0.15),
      new THREE.Vector3(-0.98, 0.14, -0.45),
      new THREE.Vector3(-0.48, 0.14, -0.68),
    ]);
    const pressureTube = new THREE.TubeGeometry(pressureCurve, 26, 0.028, 8, false);

    // Steering Rack -> EHPS Reservoir return line
    const returnCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.48, 0.04, -0.64),
      new THREE.Vector3(-0.95, 0.06, -0.25),
      new THREE.Vector3(-1.48, 0.28, 0.35),
      new THREE.Vector3(-1.72, 0.56, 0.68),
    ]);
    const returnTube = new THREE.TubeGeometry(returnCurve, 26, 0.026, 8, false);

    return {
      coilSpring,
      arbTube,
      pressureCurve,
      pressureTube,
      returnCurve,
      returnTube,
    };
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (isPlaying) {
      clockRef.current += dt * speed * 1.9;
    }

    const t = clockRef.current;
    const steerAngle = Math.sin(t * 0.72) * 0.26;
    const bumpL = Math.sin(t * 1.45) * 0.075;
    const bumpR = Math.sin(t * 1.45 + Math.PI) * 0.075;

    // Steer both knuckles + compress springs proportionally to bump
    if (strutLeftRef.current) strutLeftRef.current.rotation.y = steerAngle;
    if (strutRightRef.current) strutRightRef.current.rotation.y = steerAngle;

    if (springLeftRef.current) springLeftRef.current.scale.y = 1 - bumpL * 1.15;
    if (springRightRef.current) springRightRef.current.scale.y = 1 - bumpR * 1.15;

    if (hubLeftRef.current) hubLeftRef.current.position.y = -0.22 + bumpL;
    if (hubRightRef.current) hubRightRef.current.position.y = -0.22 + bumpR;

    // Slide steel rack bar laterally & rotate steering pinion
    if (rackBarRef.current) rackBarRef.current.position.x = -steerAngle * 0.45;
    if (pinionShaftRef.current) pinionShaftRef.current.rotation.y = steerAngle * 4.5;

    // Articulate lower control arms vertically around inner subframe pivot
    if (armLeftRef.current) armLeftRef.current.rotation.z = -bumpL * 0.38;
    if (armRightRef.current) armRightRef.current.rotation.z = bumpR * 0.38;

    // Animate VW G 004 000 M2 green hydraulic fluid particles
    const fluidMesh = fluidInstancedRef.current;
    if (fluidMesh) {
      const flowPhase = (t * 0.22) % 1;
      const half = FLUID_PARTICLES / 2;
      for (let i = 0; i < half; i++) {
        const u = (i / half + flowPhase) % 1;
        geometries.pressureCurve.getPointAt(u, pt);
        dummy.position.copy(pt);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        fluidMesh.setMatrixAt(i, dummy.matrix);

        geometries.returnCurve.getPointAt(u, pt);
        dummy.position.copy(pt);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        fluidMesh.setMatrixAt(i + half, dummy.matrix);
      }
      fluidMesh.instanceMatrix.needsUpdate = true;
    }
  });

  const housingOpacity = cutawayMode ? 0.2 : 0.92;
  const housingTransparent = cutawayMode;

  return (
    <group position={[0, 0, 0]}>
      {/* 1. MACPHERSON STRUTS, COIL SPRINGS & KNUCKLES */}
      <SelectablePart
        partId="macpherson-strut"
        explodedOffset={PARTS_MAP['macpherson-strut'].explodedOffset}
      >
        <group>
          {[
            { side: -1, strutRef: strutLeftRef, springRef: springLeftRef, hubRef: hubLeftRef },
            { side: 1, strutRef: strutRightRef, springRef: springRightRef, hubRef: hubRightRef },
          ].map(({ side, strutRef, springRef, hubRef }) => (
            <group
              key={`strut-${side}`}
              ref={strutRef}
              position={[side * 1.85, 0.32, 0]}
            >
              {/* Aluminum Top Mount + Axial Strut Bearing */}
              <mesh position={[0, 1.18, 0]} castShadow>
                <cylinderGeometry args={[0.24, 0.28, 0.1, 24]} />
                <meshStandardMaterial
                  color="#94a3b8"
                  metalness={0.82}
                  roughness={0.3}
                  emissive={strutVis.emissive}
                  emissiveIntensity={strutVis.emissiveIntensity}
                />
              </mesh>

              {/* Inner Chrome Damper Piston Rod */}
              <mesh position={[0, 0.55, 0]}>
                <cylinderGeometry args={[0.042, 0.042, 1.25, 16]} />
                <meshStandardMaterial
                  color="#f1f5f9"
                  metalness={0.94}
                  roughness={0.14}
                  emissive={strutVis.emissive}
                  emissiveIntensity={strutVis.emissiveIntensity}
                />
              </mesh>

              {/* Helical Coil Spring */}
              <mesh
                ref={springRef}
                geometry={geometries.coilSpring}
                position={[0, 0.65, 0]}
                castShadow
              >
                <meshStandardMaterial
                  color="#38bdf8"
                  metalness={0.55}
                  roughness={0.32}
                  emissive={strutVis.emissive}
                  emissiveIntensity={strutVis.emissiveIntensity}
                />
              </mesh>

              {/* Lower Damper Body + Brake Rotor / Wheel Hub */}
              <group ref={hubRef} position={[0, -0.22, 0]}>
                <mesh position={[0, 0.25, 0]} castShadow>
                  <cylinderGeometry args={[0.095, 0.095, 0.85, 18]} />
                  <meshStandardMaterial
                    color="#1e293b"
                    metalness={0.4}
                    roughness={0.5}
                    emissive={strutVis.emissive}
                    emissiveIntensity={strutVis.emissiveIntensity}
                  />
                </mesh>

                {/* Cast Steering Knuckle */}
                <mesh position={[side * 0.1, -0.28, 0]} castShadow>
                  <boxGeometry args={[0.22, 0.42, 0.28]} />
                  <meshStandardMaterial
                    color="#64748b"
                    metalness={0.78}
                    roughness={0.36}
                    emissive={strutVis.emissive}
                    emissiveIntensity={strutVis.emissiveIntensity}
                  />
                </mesh>

                {/* Ventilated Front Brake Disc */}
                <mesh
                  position={[side * 0.26, -0.28, 0]}
                  rotation={[0, 0, Math.PI / 2]}
                  castShadow
                >
                  <cylinderGeometry args={[0.42, 0.42, 0.06, 28]} />
                  <meshStandardMaterial
                    color="#cbd5e1"
                    metalness={0.88}
                    roughness={0.26}
                    emissive={strutVis.emissive}
                    emissiveIntensity={strutVis.emissiveIntensity}
                  />
                </mesh>
              </group>
            </group>
          ))}
        </group>
      </SelectablePart>

      {/* 2. ELECTRO-HYDRAULIC STEERING RACK & TIE RODS */}
      <SelectablePart
        partId="steering-rack"
        explodedOffset={PARTS_MAP['steering-rack'].explodedOffset}
      >
        <group position={[0, 0.08, -0.68]}>
          {/* Translucent Aluminum Rack Tube Housing */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.13, 0.13, 2.25, 24, 1, true]} />
            <meshStandardMaterial
              color="#94a3b8"
              metalness={0.78}
              roughness={0.32}
              side={THREE.DoubleSide}
              transparent={housingTransparent}
              opacity={cutawayMode ? (rackVis.isSelected ? 0.34 : 0.2) : 0.94}
              depthWrite={!cutawayMode}
              emissive={rackVis.emissive}
              emissiveIntensity={rackVis.emissiveIntensity}
            />
          </mesh>

          {/* Animated Inner Steel Rack & Tie Rods */}
          <group ref={rackBarRef}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.055, 0.055, 3.45, 16]} />
              <meshStandardMaterial
                color="#e2e8f0"
                metalness={0.92}
                roughness={0.18}
                emissive={rackVis.emissive}
                emissiveIntensity={rackVis.emissiveIntensity}
              />
            </mesh>
            {/* Ribbed Rubber Rack Gaiter Boots */}
            {[-1.18, 1.18].map((bx, idx) => (
              <mesh
                key={`gaiter-${idx}`}
                position={[bx, 0, 0]}
                rotation={[0, 0, Math.PI / 2]}
              >
                <cylinderGeometry args={[0.085, 0.115, 0.36, 16]} />
                <meshStandardMaterial color="#0f172a" roughness={0.75} />
              </mesh>
            ))}
          </group>

          {/* Pinion Valve Housing + G250 Sensor Collar */}
          <group position={[-0.48, 0.14, 0]} rotation={[0.35, 0, 0.25]}>
            <mesh ref={pinionShaftRef} castShadow>
              <cylinderGeometry args={[0.09, 0.09, 0.48, 18]} />
              <meshStandardMaterial
                color="#cbd5e1"
                metalness={0.86}
                roughness={0.25}
                emissive={rackVis.emissive}
                emissiveIntensity={rackVis.emissiveIntensity}
              />
            </mesh>
            {/* G250 Steering Angle Sensor Ring */}
            <mesh position={[0, 0.16, 0]}>
              <cylinderGeometry args={[0.12, 0.12, 0.1, 16]} />
              <meshStandardMaterial color="#38bdf8" roughness={0.4} />
            </mesh>
          </group>
        </group>
      </SelectablePart>

      {/* 3. TRW / KOYO ELECTRO-HYDRAULIC PUMP (EHPS) & GREEN FLUID CIRCUIT */}
      <SelectablePart
        partId="ehps-pump"
        explodedOffset={PARTS_MAP['ehps-pump'].explodedOffset}
      >
        <group>
          <group position={[-1.72, 0.45, 0.78]}>
            {/* Electric Brushless Motor Base + J500 Aluminum Heatsink */}
            <mesh position={[0, -0.18, 0]} castShadow>
              <cylinderGeometry args={[0.24, 0.24, 0.34, 24]} />
              <meshStandardMaterial
                color="#0f172a"
                metalness={0.35}
                roughness={0.55}
                emissive={pumpVis.emissive}
                emissiveIntensity={pumpVis.emissiveIntensity}
              />
            </mesh>
            <mesh position={[0, -0.02, 0]}>
              <boxGeometry args={[0.52, 0.1, 0.48]} />
              <meshStandardMaterial
                color="#cbd5e1"
                metalness={0.86}
                roughness={0.28}
                emissive={pumpVis.emissive}
                emissiveIntensity={pumpVis.emissiveIntensity}
              />
            </mesh>

            {/* Translucent Reservoir Holding Green VW G 004 000 M2 Fluid */}
            <mesh position={[0, 0.22, 0]} castShadow>
              <cylinderGeometry args={[0.21, 0.22, 0.36, 22]} />
              <meshStandardMaterial
                color="#e2e8f0"
                transparent
                opacity={0.36}
                depthWrite={false}
                emissive={pumpVis.emissive}
                emissiveIntensity={pumpVis.emissiveIntensity}
              />
            </mesh>
            <mesh position={[0, 0.18, 0]}>
              <cylinderGeometry args={[0.18, 0.19, 0.24, 20]} />
              <meshStandardMaterial
                color="#22c55e"
                emissive="#16a34a"
                emissiveIntensity={0.35}
                roughness={0.25}
              />
            </mesh>

            {/* Green Filler Cap */}
            <mesh position={[0, 0.42, 0]}>
              <cylinderGeometry args={[0.12, 0.12, 0.06, 16]} />
              <meshStandardMaterial color="#16a34a" roughness={0.45} />
            </mesh>
          </group>

          {/* Translucent Pressure & Return Lines + Flowing Fluid Particles */}
          <mesh geometry={geometries.pressureTube}>
            <meshStandardMaterial
              color="#22c55e"
              transparent
              opacity={0.35}
              depthWrite={false}
              emissive={pumpVis.emissive}
              emissiveIntensity={pumpVis.emissiveIntensity}
            />
          </mesh>
          <mesh geometry={geometries.returnTube}>
            <meshStandardMaterial
              color="#38bdf8"
              transparent
              opacity={0.3}
              depthWrite={false}
              emissive={pumpVis.emissive}
              emissiveIntensity={pumpVis.emissiveIntensity}
            />
          </mesh>

          <instancedMesh
            ref={fluidInstancedRef}
            args={[undefined, undefined, FLUID_PARTICLES]}
          >
            <sphereGeometry args={[0.028, 10, 10]} />
            <meshBasicMaterial color="#4ade80" />
          </instancedMesh>
        </group>
      </SelectablePart>

      {/* 4. LOWER WISHBONE CONTROL ARMS & BALL JOINTS */}
      <SelectablePart
        partId="lower-control-arm"
        explodedOffset={PARTS_MAP['lower-control-arm'].explodedOffset}
      >
        <group>
          {[
            { side: -1, ref: armLeftRef },
            { side: 1, ref: armRightRef },
          ].map(({ side, ref }) => (
            <group
              key={`arm-${side}`}
              ref={ref}
              position={[side * 0.76, -0.45, 0.1]}
            >
              {/* Front Wishbone Leg */}
              <mesh
                position={[side * 0.45, 0, 0.16]}
                rotation={[0, side * 0.25, 0]}
                castShadow
              >
                <boxGeometry args={[0.98, 0.08, 0.16]} />
                <meshStandardMaterial
                  color="#334155"
                  metalness={0.75}
                  roughness={0.38}
                  emissive={armVis.emissive}
                  emissiveIntensity={armVis.emissiveIntensity}
                />
              </mesh>
              {/* Rear Hex Tang Leg -> Console Bush */}
              <mesh
                position={[side * 0.26, 0, -0.18]}
                rotation={[0, -side * 0.55, 0]}
                castShadow
              >
                <boxGeometry args={[0.68, 0.08, 0.14]} />
                <meshStandardMaterial
                  color="#475569"
                  metalness={0.75}
                  roughness={0.38}
                  emissive={armVis.emissive}
                  emissiveIntensity={armVis.emissiveIntensity}
                />
              </mesh>
              {/* Outer 3-Bolt Lower Ball Joint */}
              <mesh position={[side * 0.96, 0.04, 0.04]}>
                <cylinderGeometry args={[0.08, 0.08, 0.14, 16]} />
                <meshStandardMaterial
                  color="#cbd5e1"
                  metalness={0.88}
                  roughness={0.24}
                  emissive={armVis.emissive}
                  emissiveIntensity={armVis.emissiveIntensity}
                />
              </mesh>
            </group>
          ))}
        </group>
      </SelectablePart>

      {/* 5. REAR CONTROL ARM CONSOLE BUSHES (9N3 WEAR POINT) */}
      <SelectablePart
        partId="console-bush"
        explodedOffset={PARTS_MAP['console-bush'].explodedOffset}
      >
        <group>
          {[-1, 1].map((side) => (
            <group key={`console-${side}`} position={[side * 0.76, -0.45, -0.22]}>
              {/* Cast Aluminum Rear Subframe Console Bracket */}
              <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.21, 0.21, 0.26, 20]} />
                <meshStandardMaterial
                  color="#94a3b8"
                  metalness={0.75}
                  roughness={0.34}
                  transparent={housingTransparent}
                  opacity={cutawayMode ? (bushVis.isSelected ? 0.36 : 0.24) : 0.94}
                  depthWrite={!cutawayMode}
                  emissive={bushVis.emissive}
                  emissiveIntensity={bushVis.emissiveIntensity}
                />
              </mesh>

              {/* Highlighted Diagnostic Amber Rubber Console Bush */}
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.16, 0.16, 0.28, 20]} />
                <meshStandardMaterial
                  color="#f59e0b"
                  roughness={0.58}
                  emissive={bushVis.isSelected ? '#38bdf8' : '#d97706'}
                  emissiveIntensity={bushVis.isSelected ? 0.5 : 0.25}
                />
              </mesh>

              {/* Inner Hexagonal Steel Sleeve */}
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.065, 0.065, 0.31, 6]} />
                <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.2} />
              </mesh>
            </group>
          ))}
        </group>
      </SelectablePart>

      {/* 6. ANTI-ROLL BAR, DROP LINKS & CENTRAL SUBFRAME */}
      <SelectablePart
        partId="anti-roll-bar"
        explodedOffset={PARTS_MAP['anti-roll-bar'].explodedOffset}
      >
        <group>
          {/* Pressed Dark-Steel Central Subframe Cradle */}
          <mesh position={[0, -0.52, -0.05]} castShadow receiveShadow>
            <boxGeometry args={[1.45, 0.14, 0.85]} />
            <meshStandardMaterial
              color="#1e293b"
              metalness={0.62}
              roughness={0.45}
              transparent={housingTransparent}
              opacity={housingOpacity + 0.12}
              emissive={arbVis.emissive}
              emissiveIntensity={arbVis.emissiveIntensity}
            />
          </mesh>

          {/* U-Shaped Anti-Roll (Sway) Bar */}
          <mesh geometry={geometries.arbTube} castShadow>
            <meshStandardMaterial
              color="#64748b"
              metalness={0.85}
              roughness={0.28}
              emissive={arbVis.emissive}
              emissiveIntensity={arbVis.emissiveIntensity}
            />
          </mesh>

          {/* Twin Subframe D-Clamp Bushes */}
          {[-0.48, 0.48].map((dx, idx) => (
            <mesh
              key={`arb-clamp-${idx}`}
              position={[dx, -0.56, -0.25]}
              rotation={[0, 0, Math.PI / 2]}
            >
              <cylinderGeometry args={[0.075, 0.075, 0.12, 14]} />
              <meshStandardMaterial color="#0f172a" roughness={0.7} />
            </mesh>
          ))}

          {/* Vertical Ball-Jointed Drop Links */}
          {[-1, 1].map((side) => (
            <group key={`droplink-${side}`} position={[side * 1.62, 0.05, 0.16]}>
              <mesh rotation={[0, 0, side * 0.25]} castShadow>
                <cylinderGeometry args={[0.028, 0.028, 0.56, 12]} />
                <meshStandardMaterial
                  color="#cbd5e1"
                  metalness={0.88}
                  roughness={0.24}
                  emissive={arbVis.emissive}
                  emissiveIntensity={arbVis.emissiveIntensity}
                />
              </mesh>
            </group>
          ))}
        </group>
      </SelectablePart>
    </group>
  );
}
