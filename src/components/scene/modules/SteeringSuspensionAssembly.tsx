'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { steeringSuspensionModule } from '@/data/modules/steeringSuspension';
import { usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';
import { useStudioTextures } from '../proceduralTextures';

const FLUID_PARTICLES = 30;
const PARTS_MAP = Object.fromEntries(
  steeringSuspensionModule.parts.map((part) => [part.id, part])
);

function createCoilSpringGeometry() {
  const pts: THREE.Vector3[] = [];
  const turns = 7.0;
  const samples = 96;
  const radius = 0.21;
  const height = 0.82;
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
  return new THREE.TubeGeometry(curve, 100, 0.032, 12, false);
}

function createSpringPerchGeometry() {
  const pts = [
    new THREE.Vector2(0.095, 0.0),
    new THREE.Vector2(0.14, 0.02),
    new THREE.Vector2(0.24, 0.045),
    new THREE.Vector2(0.255, 0.075),
    new THREE.Vector2(0.23, 0.075),
    new THREE.Vector2(0.12, 0.03),
    new THREE.Vector2(0.095, 0.015),
  ];
  return new THREE.LatheGeometry(pts, 28);
}

function createBellowsGeometry() {
  const pts: THREE.Vector2[] = [];
  const ridges = 7;
  const steps = ridges * 4;
  const length = 0.42;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const wave = Math.sin(t * ridges * Math.PI * 2);
    const taper = 1 - t * 0.22;
    const r = (0.092 + wave * 0.024) * taper;
    pts.push(new THREE.Vector2(r, (t - 0.5) * length));
  }
  return new THREE.LatheGeometry(pts, 24);
}

function createRackBarrelGeometry() {
  const pts = [
    new THREE.Vector2(0.11, -1.08),
    new THREE.Vector2(0.135, -1.04),
    new THREE.Vector2(0.135, -0.78),
    new THREE.Vector2(0.115, -0.74),
    new THREE.Vector2(0.115, 0.74),
    new THREE.Vector2(0.135, 0.78),
    new THREE.Vector2(0.135, 1.04),
    new THREE.Vector2(0.11, 1.08),
  ];
  return new THREE.LatheGeometry(pts, 28);
}

function createCaliperGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-0.09, -0.17);
  shape.lineTo(0.09, -0.17);
  shape.quadraticCurveTo(0.13, 0, 0.09, 0.17);
  shape.lineTo(-0.09, 0.17);
  shape.quadraticCurveTo(-0.12, 0.08, -0.05, 0.05);
  shape.lineTo(0.01, 0.05);
  shape.lineTo(0.01, -0.05);
  shape.lineTo(-0.05, -0.05);
  shape.quadraticCurveTo(-0.12, -0.08, -0.09, -0.17);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

function createKnuckleGeometry(side: 1 | -1) {
  // Steering arm extends rearward (+Z) to connect to RHD steering rack at z = +0.62
  const rawPts: [number, number][] = [
    [0.0, -0.2],
    [0.14, -0.2],
    [0.18, -0.06],
    [0.15, 0.16],
    [0.02, 0.22],
    [-0.1, 0.14],
    [-0.25, -0.02],
    [-0.25, -0.1],
    [-0.08, -0.12],
  ];
  const pts = side === 1 ? rawPts : [...rawPts].reverse();
  const shape = new THREE.Shape();
  pts.forEach(([x, y], idx) => {
    const px = side * x;
    if (idx === 0) shape.moveTo(px, y);
    else shape.lineTo(px, y);
  });
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

function createWishboneGeometry(side: 1 | -1) {
  // Drawn in XY, rotated +90° around X so -Y -> -Z (front pivot) and +Y -> +Z (rear console tang)
  const outerPts: [number, number][] = [
    [-0.06, -0.22], // front inner pivot (z = -0.22)
    [0.18, -0.23],
    [0.98, -0.09],
    [1.1, -0.03], // outer ball joint
    [1.1, 0.05],
    [0.96, 0.1],
    [0.16, 0.26], // rear console shoulder (z = +0.22)
    [-0.04, 0.24],
    [0.14, 0.02],
  ];
  const ordered = side === 1 ? outerPts : [...outerPts].reverse();
  const shape = new THREE.Shape();
  ordered.forEach(([x, y], idx) => {
    const px = side * x;
    if (idx === 0) shape.moveTo(px, y);
    else shape.lineTo(px, y);
  });
  shape.closePath();

  const holePts: [number, number][] = [
    [0.32, -0.1],
    [0.32, 0.11],
    [0.68, 0.02],
  ];
  const holeOrdered = side === 1 ? holePts : [...holePts].reverse();
  const hole = new THREE.Path();
  holeOrdered.forEach(([x, y], idx) => {
    const px = side * x;
    if (idx === 0) hole.moveTo(px, y);
    else hole.lineTo(px, y);
  });
  hole.closePath();
  shape.holes.push(hole);

  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.065,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 2,
  });
}

function createConsoleBracketGeometry() {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, 0.23, 0, Math.PI * 2, false);
  const inner = new THREE.Path();
  inner.absarc(0, 0, 0.165, 0, Math.PI * 2, true);
  shape.holes.push(inner);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

function createTwoWebBushGeometry() {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, 0.162, 0, Math.PI * 2, false);

  const upperVoid = new THREE.Path();
  upperVoid.absarc(0, 0.095, 0.042, 0, Math.PI * 2, true);
  shape.holes.push(upperVoid);

  const lowerVoid = new THREE.Path();
  lowerVoid.absarc(0, -0.095, 0.042, 0, Math.PI * 2, true);
  shape.holes.push(lowerVoid);

  const centerBore = new THREE.Path();
  centerBore.absarc(0, 0, 0.064, 0, Math.PI * 2, true);
  shape.holes.push(centerBore);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.25,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.006,
    bevelSegments: 1,
  });
  geo.center();
  return geo;
}

function createSubframeGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-0.84, -0.42);
  shape.lineTo(-0.62, -0.44);
  shape.lineTo(-0.46, -0.26);
  shape.lineTo(0.46, -0.26);
  shape.lineTo(0.62, -0.44);
  shape.lineTo(0.84, -0.42);
  shape.lineTo(0.86, 0.36);
  shape.lineTo(0.62, 0.42);
  shape.lineTo(0.44, 0.22);
  shape.lineTo(-0.44, 0.22);
  shape.lineTo(-0.62, 0.42);
  shape.lineTo(-0.86, 0.36);
  shape.closePath();

  const hole = new THREE.Path();
  hole.moveTo(-0.34, -0.12);
  hole.lineTo(-0.34, 0.1);
  hole.lineTo(0.34, 0.1);
  hole.lineTo(0.34, -0.12);
  hole.closePath();
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.095,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

export default function SteeringSuspensionAssembly() {
  // RHD Coordinate Convention:
  // -Z = Front bumper | +Z = Cabin/Firewall | +X = Driver RIGHT | -X = Passenger LEFT
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const cutawayMode = usePoloStore((s) => s.cutawayMode);
  const theme = usePoloStore((s) => s.theme);
  const textures = useStudioTextures();

  const inkColor = theme === 'light' ? '#1e293b' : '#38bdf8';

  const strutVis = usePartVisualState('macpherson-strut');
  const rackVis = usePartVisualState('steering-rack');
  const pumpVis = usePartVisualState('ehps-pump');
  const armVis = usePartVisualState('lower-control-arm');
  const bushVis = usePartVisualState('console-bush');
  const arbVis = usePartVisualState('anti-roll-bar');

  const clockRef = useRef(0);
  const strutLeftRef = useRef<THREE.Group>(null);
  const strutRightRef = useRef<THREE.Group>(null);
  const springLeftRef = useRef<THREE.Mesh>(null);
  const springRightRef = useRef<THREE.Mesh>(null);
  const hubLeftRef = useRef<THREE.Group>(null);
  const hubRightRef = useRef<THREE.Group>(null);
  const rackBarRef = useRef<THREE.Group>(null);
  const bellowsLeftRef = useRef<THREE.Mesh>(null);
  const bellowsRightRef = useRef<THREE.Mesh>(null);
  const pinionShaftRef = useRef<THREE.Group>(null);
  const steeringWheelRef = useRef<THREE.Group>(null);
  const armLeftRef = useRef<THREE.Group>(null);
  const armRightRef = useRef<THREE.Group>(null);
  const fluidInstancedRef = useRef<THREE.InstancedMesh>(null);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const pt = useMemo(() => new THREE.Vector3(), []);

  const geometries = useMemo(() => {
    const coilSpring = createCoilSpringGeometry();
    const springPerch = createSpringPerchGeometry();
    const bellows = createBellowsGeometry();
    const rackBarrel = createRackBarrelGeometry();
    const caliper = createCaliperGeometry();
    const knuckleLeft = createKnuckleGeometry(-1);
    const knuckleRight = createKnuckleGeometry(1);
    const wishboneLeft = createWishboneGeometry(-1);
    const wishboneRight = createWishboneGeometry(1);
    const consoleBracket = createConsoleBracketGeometry();
    const twoWebBush = createTwoWebBushGeometry();
    const subframe = createSubframeGeometry();

    // Anti-roll bar trailing behind axle (z = +0.26) with forward arms to drop links (z = -0.16)
    const arbCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.55, -0.15, -0.16),
      new THREE.Vector3(-1.32, -0.52, 0.12),
      new THREE.Vector3(-0.65, -0.56, 0.26),
      new THREE.Vector3(0.65, -0.56, 0.26),
      new THREE.Vector3(1.32, -0.52, 0.12),
      new THREE.Vector3(1.55, -0.15, -0.16),
    ]);
    const arbTube = new THREE.TubeGeometry(arbCurve, 48, 0.044, 12, false);

    // Hydraulic Pressure Line: Front-Left EHPS Pump -> RHD Pinion Valve (+X, +Z)
    const pressureCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.62, 0.42, -0.48),
      new THREE.Vector3(-1.15, 0.22, -0.12),
      new THREE.Vector3(-0.25, 0.14, 0.42),
      new THREE.Vector3(0.52, 0.14, 0.62),
    ]);
    const pressureTube = new THREE.TubeGeometry(pressureCurve, 30, 0.028, 10, false);

    // Hydraulic Return Line: RHD Pinion Valve -> Front-Left EHPS Reservoir
    const returnCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.52, 0.04, 0.58),
      new THREE.Vector3(-0.2, 0.06, 0.22),
      new THREE.Vector3(-1.18, 0.26, -0.25),
      new THREE.Vector3(-1.72, 0.56, -0.58),
    ]);
    const returnTube = new THREE.TubeGeometry(returnCurve, 30, 0.026, 10, false);

    return {
      coilSpring,
      springPerch,
      bellows,
      rackBarrel,
      caliper,
      knuckleLeft,
      knuckleRight,
      wishboneLeft,
      wishboneRight,
      consoleBracket,
      twoWebBush,
      subframe,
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
    const bumpL = Math.sin(t * 1.45) * 0.072;
    const bumpR = Math.sin(t * 1.45 + Math.PI) * 0.072;

    if (strutLeftRef.current) strutLeftRef.current.rotation.y = steerAngle;
    if (strutRightRef.current) strutRightRef.current.rotation.y = steerAngle;

    if (springLeftRef.current) springLeftRef.current.scale.y = 1 - bumpL * 1.15;
    if (springRightRef.current) springRightRef.current.scale.y = 1 - bumpR * 1.15;

    if (hubLeftRef.current) hubLeftRef.current.position.y = -0.22 + bumpL;
    if (hubRightRef.current) hubRightRef.current.position.y = -0.22 + bumpR;

    if (rackBarRef.current) rackBarRef.current.position.x = -steerAngle * 0.45;
    if (bellowsLeftRef.current)
      bellowsLeftRef.current.scale.y = 1 - steerAngle * 0.42;
    if (bellowsRightRef.current)
      bellowsRightRef.current.scale.y = 1 + steerAngle * 0.42;
    if (pinionShaftRef.current)
      pinionShaftRef.current.rotation.y = steerAngle * 4.2;
    if (steeringWheelRef.current)
      steeringWheelRef.current.rotation.y = steerAngle * 4.2;

    if (armLeftRef.current) armLeftRef.current.rotation.z = -bumpL * 0.36;
    if (armRightRef.current) armRightRef.current.rotation.z = bumpR * 0.36;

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

  const housingTransparent = cutawayMode;

  return (
    <group position={[0, 0, 0]}>
      {/* 1. MACPHERSON STRUTS, 5x100 VENTILATED ROTORS & CALIPERS */}
      <SelectablePart
        partId="macpherson-strut"
        explodedOffset={PARTS_MAP['macpherson-strut'].explodedOffset}
      >
        <group>
          {[
            {
              side: -1 as const,
              strutRef: strutLeftRef,
              springRef: springLeftRef,
              hubRef: hubLeftRef,
              knuckleGeo: geometries.knuckleLeft,
            },
            {
              side: 1 as const,
              strutRef: strutRightRef,
              springRef: springRightRef,
              hubRef: hubRightRef,
              knuckleGeo: geometries.knuckleRight,
            },
          ].map(({ side, strutRef, springRef, hubRef, knuckleGeo }) => (
            <group
              key={`strut-${side}`}
              ref={strutRef}
              position={[side * 1.85, 0.32, 0]}
            >
              {/* Upper Dome Mount + 3 M8 Tower Bolts */}
              <group position={[0, 1.18, 0]}>
                <mesh castShadow>
                  <cylinderGeometry args={[0.24, 0.28, 0.08, 28]} />
                  <meshStandardMaterial
                    color="#64748b"
                    metalness={0.68}
                    roughness={0.38}
                    bumpMap={textures?.castAluminum}
                    bumpScale={0.01}
                    emissive={strutVis.emissive}
                    emissiveIntensity={strutVis.emissiveIntensity}
                  />
                  <Edges color={inkColor} threshold={20} />
                </mesh>
                {[0, 1, 2].map((b) => {
                  const ba = (b * Math.PI * 2) / 3;
                  return (
                    <mesh
                      key={`top-bolt-${b}`}
                      position={[Math.cos(ba) * 0.17, 0.06, Math.sin(ba) * 0.17]}
                    >
                      <cylinderGeometry args={[0.022, 0.022, 0.06, 6]} />
                      <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.25} />
                    </mesh>
                  );
                })}
                <mesh
                  geometry={geometries.springPerch}
                  position={[0, -0.09, 0]}
                  rotation={[Math.PI, 0, 0]}
                >
                  <meshStandardMaterial color="#334155" metalness={0.55} roughness={0.45} />
                </mesh>
              </group>

              {/* Chrome Damper Piston Rod + Amber Jounce Bumper */}
              <mesh position={[0, 0.56, 0]}>
                <cylinderGeometry args={[0.044, 0.044, 1.24, 18]} />
                <meshStandardMaterial
                  color="#e2e8f0"
                  metalness={0.92}
                  roughness={0.14}
                  bumpMap={textures?.brushedSteel}
                  bumpScale={0.004}
                  emissive={strutVis.emissive}
                  emissiveIntensity={strutVis.emissiveIntensity}
                />
              </mesh>
              <mesh position={[0, 0.72, 0]}>
                <cylinderGeometry args={[0.072, 0.082, 0.16, 16]} />
                <meshStandardMaterial color="#f59e0b" roughness={0.55} />
              </mesh>

              {/* Gloss Metallic VW Sport Blue Coil Spring */}
              <mesh
                ref={springRef}
                geometry={geometries.coilSpring}
                position={[0, 0.65, 0]}
                castShadow
              >
                <meshPhysicalMaterial
                  color="#0284c7"
                  metalness={0.42}
                  roughness={0.24}
                  clearcoat={0.75}
                  emissive={strutVis.emissive}
                  emissiveIntensity={strutVis.emissiveIntensity}
                />
              </mesh>

              {/* Lower Damper Cartridge, Knuckle & 5x100 Ventilated Rotor */}
              <group ref={hubRef} position={[0, -0.22, 0]}>
                <mesh geometry={geometries.springPerch} position={[0, 0.44, 0]}>
                  <meshStandardMaterial color="#334155" metalness={0.55} roughness={0.45} />
                </mesh>

                <mesh position={[0, 0.18, 0]} castShadow>
                  <cylinderGeometry args={[0.096, 0.096, 0.86, 20]} />
                  <meshStandardMaterial
                    color="#262b31"
                    metalness={0.35}
                    roughness={0.52}
                    emissive={strutVis.emissive}
                    emissiveIntensity={strutVis.emissiveIntensity}
                  />
                  <Edges color={inkColor} threshold={24} />
                </mesh>

                {/* Knuckle with rearward tie-rod arm (+Z toward RHD rack) */}
                <mesh
                  geometry={knuckleGeo}
                  position={[side * 0.07, -0.28, 0.05]}
                  rotation={[0, -Math.PI / 2, 0]}
                  castShadow
                >
                  <meshStandardMaterial
                    color="#64748b"
                    metalness={0.72}
                    roughness={0.38}
                    bumpMap={textures?.castAluminum}
                    bumpScale={0.014}
                    emissive={strutVis.emissive}
                    emissiveIntensity={strutVis.emissiveIntensity}
                  />
                  <Edges color={inkColor} threshold={18} />
                </mesh>

                {/* 5x100 Ventilated Brake Rotor + Caliper */}
                <group position={[side * 0.25, -0.28, 0]}>
                  <mesh
                    position={[-side * 0.022, 0, 0]}
                    rotation={[0, 0, Math.PI / 2]}
                    castShadow
                  >
                    <cylinderGeometry args={[0.43, 0.43, 0.018, 32]} />
                    <meshStandardMaterial
                      color="#cbd5e1"
                      metalness={0.85}
                      roughness={0.26}
                      bumpMap={textures?.brushedSteel}
                      bumpScale={0.01}
                      emissive={strutVis.emissive}
                      emissiveIntensity={strutVis.emissiveIntensity}
                    />
                  </mesh>
                  <mesh
                    position={[side * 0.022, 0, 0]}
                    rotation={[0, 0, Math.PI / 2]}
                    castShadow
                  >
                    <cylinderGeometry args={[0.43, 0.43, 0.018, 32]} />
                    <meshStandardMaterial
                      color="#cbd5e1"
                      metalness={0.85}
                      roughness={0.26}
                      bumpMap={textures?.brushedSteel}
                      bumpScale={0.01}
                      emissive={strutVis.emissive}
                      emissiveIntensity={strutVis.emissiveIntensity}
                    />
                    <Edges color={inkColor} threshold={25} />
                  </mesh>
                  {Array.from({ length: 16 }).map((_, vi) => {
                    const va = (vi / 16) * Math.PI * 2;
                    return (
                      <mesh
                        key={`vane-${vi}`}
                        position={[0, Math.cos(va) * 0.34, Math.sin(va) * 0.34]}
                        rotation={[va, 0, 0]}
                      >
                        <boxGeometry args={[0.026, 0.14, 0.014]} />
                        <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.4} />
                      </mesh>
                    );
                  })}
                  <mesh
                    position={[side * 0.036, 0, 0]}
                    rotation={[0, 0, Math.PI / 2]}
                  >
                    <cylinderGeometry args={[0.21, 0.23, 0.05, 24]} />
                    <meshStandardMaterial color="#334155" metalness={0.65} roughness={0.42} />
                  </mesh>
                  <mesh
                    position={[side * 0.068, 0, 0]}
                    rotation={[0, 0, Math.PI / 2]}
                  >
                    <cylinderGeometry args={[0.055, 0.055, 0.04, 6]} />
                    <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.2} />
                  </mesh>
                  {[0, 1, 2, 3, 4].map((li) => {
                    const la = (li / 5) * Math.PI * 2;
                    return (
                      <mesh
                        key={`lug-${li}`}
                        position={[
                          side * 0.065,
                          Math.cos(la) * 0.15,
                          Math.sin(la) * 0.15,
                        ]}
                        rotation={[0, 0, Math.PI / 2]}
                      >
                        <cylinderGeometry args={[0.022, 0.022, 0.03, 6]} />
                        <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
                      </mesh>
                    );
                  })}

                  {/* Floating Brake Caliper (-Z Front Side of Rotor) */}
                  <group position={[0, 0.06, -0.35]}>
                    <mesh
                      geometry={geometries.caliper}
                      rotation={[0, -Math.PI / 2, 0]}
                      castShadow
                    >
                      <meshStandardMaterial
                        color="#94a3b8"
                        metalness={0.72}
                        roughness={0.36}
                        bumpMap={textures?.castAluminum}
                        bumpScale={0.014}
                        emissive={strutVis.emissive}
                        emissiveIntensity={strutVis.emissiveIntensity}
                      />
                      <Edges color={inkColor} threshold={18} />
                    </mesh>
                    <mesh position={[0, 0, 0.02]}>
                      <boxGeometry args={[0.08, 0.22, 0.09]} />
                      <meshStandardMaterial color="#b83b28" roughness={0.45} />
                    </mesh>
                  </group>
                </group>
              </group>
            </group>
          ))}
        </group>
      </SelectablePart>

      {/* 2. RHD STEERING RACK, COLUMN (RIGHT SIDE +X), CORRUGATED BELLOWS & GHOST WHEEL */}
      <SelectablePart
        partId="steering-rack"
        explodedOffset={PARTS_MAP['steering-rack'].explodedOffset}
      >
        <group position={[0, 0.08, 0.62]}>
          {/* Ribbed Cast Aluminum Rack Barrel */}
          <mesh
            geometry={geometries.rackBarrel}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
          >
            <meshStandardMaterial
              color="#94a3b8"
              metalness={0.72}
              roughness={0.34}
              bumpMap={textures?.castAluminum}
              bumpScale={0.014}
              transparent={housingTransparent}
              opacity={cutawayMode ? (rackVis.isSelected ? 0.36 : 0.24) : 0.94}
              depthWrite={!cutawayMode}
              emissive={rackVis.emissive}
              emissiveIntensity={rackVis.emissiveIntensity}
            />
            <Edges color={inkColor} threshold={18} />
          </mesh>

          {/* Animated Inner Steel Rack & Corrugated Bellows */}
          <group ref={rackBarRef}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.056, 0.056, 3.55, 18]} />
              <meshStandardMaterial
                color="#cbd5e1"
                metalness={0.88}
                roughness={0.2}
                bumpMap={textures?.brushedSteel}
                bumpScale={0.008}
                emissive={rackVis.emissive}
                emissiveIntensity={rackVis.emissiveIntensity}
              />
            </mesh>
            {/* Machined Rack Gear Teeth on Right Side (+X) */}
            {Array.from({ length: 14 }).map((_, ti) => (
              <mesh key={`tooth-${ti}`} position={[0.05 + ti * 0.068, 0.05, 0.03]}>
                <boxGeometry args={[0.034, 0.03, 0.06]} />
                <meshStandardMaterial color="#f1f5f9" metalness={0.9} roughness={0.22} />
              </mesh>
            ))}

            {/* Corrugated Rubber Gaiter Bellows */}
            <mesh
              ref={bellowsLeftRef}
              geometry={geometries.bellows}
              position={[-1.18, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
            >
              <meshStandardMaterial
                color="#262b31"
                roughness={0.78}
                bumpMap={textures?.rubberGrain}
                bumpScale={0.015}
              />
            </mesh>
            <mesh
              ref={bellowsRightRef}
              geometry={geometries.bellows}
              position={[1.18, 0, 0]}
              rotation={[0, 0, -Math.PI / 2]}
            >
              <meshStandardMaterial
                color="#262b31"
                roughness={0.78}
                bumpMap={textures?.rubberGrain}
                bumpScale={0.015}
              />
            </mesh>

            {/* Inner/Outer Tie Rod Hex Adjusters & Ball Joint Boots */}
            {[-1, 1].map((side) => (
              <group key={`tie-end-${side}`} position={[side * 1.68, 0, -0.1]}>
                <mesh rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.042, 0.042, 0.12, 6]} />
                  <meshStandardMaterial color="#cbd5e1" metalness={0.88} roughness={0.24} />
                </mesh>
                <mesh position={[side * 0.12, -0.04, -0.08]}>
                  <cylinderGeometry args={[0.052, 0.065, 0.09, 14]} />
                  <meshStandardMaterial color="#262b31" roughness={0.72} />
                </mesh>
              </group>
            ))}
          </group>

          {/* RHD Pinion Valve Tower + G250 + Intermediate Column + Ghost Wheel (RIGHT SIDE x = +0.52) */}
          <group position={[0.52, 0.14, 0]} rotation={[0.58, 0, -0.18]}>
            <group ref={pinionShaftRef}>
              <mesh castShadow>
                <cylinderGeometry args={[0.088, 0.098, 0.44, 20]} />
                <meshStandardMaterial
                  color="#94a3b8"
                  metalness={0.78}
                  roughness={0.28}
                  bumpMap={textures?.castAluminum}
                  bumpScale={0.01}
                  emissive={rackVis.emissive}
                  emissiveIntensity={rackVis.emissiveIntensity}
                />
                <Edges color={inkColor} threshold={20} />
              </mesh>
              {/* G250 Steering Angle Sensor Collar */}
              <mesh position={[0, 0.16, 0]}>
                <cylinderGeometry args={[0.125, 0.125, 0.095, 18]} />
                <meshStandardMaterial color="#174e67" roughness={0.35} />
              </mesh>
              {/* U-Joint Yoke + Intermediate Shaft */}
              <mesh position={[0, 0.34, 0]}>
                <boxGeometry args={[0.11, 0.12, 0.11]} />
                <meshStandardMaterial color="#475569" metalness={0.82} roughness={0.3} />
              </mesh>
              <mesh position={[0, 0.85, 0]}>
                <cylinderGeometry args={[0.042, 0.042, 0.96, 16]} />
                <meshStandardMaterial
                  color="#cbd5e1"
                  metalness={0.88}
                  roughness={0.22}
                  bumpMap={textures?.brushedSteel}
                  bumpScale={0.006}
                />
              </mesh>
            </group>

            {/* RHD 3-Spoke Ghost Steering Wheel */}
            <group ref={steeringWheelRef} position={[0, 1.38, 0]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.42, 0.042, 12, 36]} />
                <meshStandardMaterial
                  color="#174e67"
                  transparent
                  opacity={theme === 'light' ? 0.65 : 0.45}
                  roughness={0.38}
                />
              </mesh>
              <mesh>
                <cylinderGeometry args={[0.12, 0.12, 0.06, 20]} />
                <meshStandardMaterial
                  color="#262b31"
                  transparent
                  opacity={0.72}
                  roughness={0.45}
                />
              </mesh>
              {[0, Math.PI, -Math.PI / 2].map((sa, si) => (
                <mesh
                  key={`spoke-${si}`}
                  position={[Math.cos(sa) * 0.24, 0, Math.sin(sa) * 0.24]}
                  rotation={[0, -sa, 0]}
                >
                  <boxGeometry args={[0.3, 0.035, 0.06]} />
                  <meshStandardMaterial color="#475569" transparent opacity={0.65} />
                </mesh>
              ))}
            </group>
          </group>
        </group>
      </SelectablePart>

      {/* 3. TRW / KOYO ELECTRO-HYDRAULIC PUMP (FRONT-LEFT RAIL -X, -Z) */}
      <SelectablePart
        partId="ehps-pump"
        explodedOffset={PARTS_MAP['ehps-pump'].explodedOffset}
      >
        <group>
          <group position={[-1.72, 0.45, -0.68]}>
            <mesh position={[0, -0.18, 0]} castShadow>
              <cylinderGeometry args={[0.24, 0.24, 0.34, 24]} />
              <meshStandardMaterial
                color="#262b31"
                metalness={0.32}
                roughness={0.55}
                bumpMap={textures?.stampedSteel}
                bumpScale={0.01}
                emissive={pumpVis.emissive}
                emissiveIntensity={pumpVis.emissiveIntensity}
              />
              <Edges color={inkColor} threshold={24} />
            </mesh>
            <mesh position={[0, -0.01, 0]}>
              <boxGeometry args={[0.54, 0.11, 0.48]} />
              <meshStandardMaterial
                color="#cbd5e1"
                metalness={0.78}
                roughness={0.32}
                bumpMap={textures?.castAluminum}
                bumpScale={0.012}
                emissive={pumpVis.emissive}
                emissiveIntensity={pumpVis.emissiveIntensity}
              />
              <Edges color={inkColor} threshold={18} />
            </mesh>
            {[-0.12, 0.12].map((cx, ci) => (
              <mesh key={`j500-plug-${ci}`} position={[cx, -0.02, 0.27]}>
                <boxGeometry args={[0.12, 0.08, 0.08]} />
                <meshStandardMaterial color="#1e293b" roughness={0.6} />
              </mesh>
            ))}

            <mesh position={[0, 0.22, 0]} castShadow>
              <cylinderGeometry args={[0.21, 0.22, 0.36, 24]} />
              <meshPhysicalMaterial
                color="#e2e8f0"
                transparent
                opacity={0.36}
                roughness={0.14}
                clearcoat={0.85}
                depthWrite={false}
                emissive={pumpVis.emissive}
                emissiveIntensity={pumpVis.emissiveIntensity}
              />
              <Edges color={inkColor} threshold={24} />
            </mesh>
            <mesh position={[0, 0.18, 0]}>
              <cylinderGeometry args={[0.18, 0.19, 0.24, 22]} />
              <meshStandardMaterial
                color="#22c55e"
                emissive="#16a34a"
                emissiveIntensity={0.35}
                roughness={0.22}
              />
            </mesh>

            <mesh position={[0, 0.42, 0]}>
              <cylinderGeometry args={[0.125, 0.125, 0.065, 18]} />
              <meshStandardMaterial color="#16a34a" roughness={0.45} />
            </mesh>
            <mesh position={[0.12, -0.02, 0.26]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.05, 0.05, 0.1, 6]} />
              <meshStandardMaterial color="#d97706" metalness={0.84} roughness={0.26} />
            </mesh>
          </group>

          {/* Pressure & Return Hoses Routing Across to RHD Pinion */}
          <mesh geometry={geometries.pressureTube}>
            <meshStandardMaterial
              color="#22c55e"
              transparent
              opacity={0.36}
              depthWrite={false}
              emissive={pumpVis.emissive}
              emissiveIntensity={pumpVis.emissiveIntensity}
            />
          </mesh>
          <mesh geometry={geometries.returnTube}>
            <meshStandardMaterial
              color="#0284c7"
              transparent
              opacity={0.32}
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
            <meshBasicMaterial color="#16a34a" />
          </instancedMesh>
        </group>
      </SelectablePart>

      {/* 4. SCULPTED STAMPED-STEEL A-ARM WISHBONES & 3-BOLT BALL JOINTS */}
      <SelectablePart
        partId="lower-control-arm"
        explodedOffset={PARTS_MAP['lower-control-arm'].explodedOffset}
      >
        <group>
          {[
            { side: -1 as const, ref: armLeftRef, geo: geometries.wishboneLeft },
            { side: 1 as const, ref: armRightRef, geo: geometries.wishboneRight },
          ].map(({ side, ref, geo }) => (
            <group
              key={`arm-${side}`}
              ref={ref}
              position={[side * 0.76, -0.45, -0.02]}
            >
              <mesh
                geometry={geo}
                position={[0, 0.032, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                castShadow
              >
                <meshStandardMaterial
                  color="#475569"
                  metalness={0.68}
                  roughness={0.38}
                  bumpMap={textures?.stampedSteel}
                  bumpScale={0.014}
                  emissive={armVis.emissive}
                  emissiveIntensity={armVis.emissiveIntensity}
                />
                <Edges color={inkColor} threshold={18} />
              </mesh>

              {/* Front Pivot Barrel (-Z) */}
              <mesh position={[0, 0, -0.22]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.075, 0.075, 0.16, 16]} />
                <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.3} />
              </mesh>
              <mesh position={[0, 0, -0.22]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.03, 0.03, 0.22, 6]} />
                <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.22} />
              </mesh>

              {/* Hexagonal Rear Tang into Console Bush (+Z) */}
              <mesh position={[0, 0, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.058, 0.058, 0.22, 6]} />
                <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.25} />
              </mesh>

              {/* 3-Bolt Lower Ball Joint Plate */}
              <group position={[side * 1.03, 0.03, -0.01]}>
                <mesh castShadow>
                  <cylinderGeometry args={[0.09, 0.09, 0.09, 18]} />
                  <meshStandardMaterial
                    color="#cbd5e1"
                    metalness={0.85}
                    roughness={0.26}
                    emissive={armVis.emissive}
                    emissiveIntensity={armVis.emissiveIntensity}
                  />
                </mesh>
                {[-0.07, 0, 0.07].map((bz, bi) => (
                  <mesh key={`bj-bolt-${bi}`} position={[-side * 0.09, 0.05, bz]}>
                    <cylinderGeometry args={[0.018, 0.018, 0.04, 6]} />
                    <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.22} />
                  </mesh>
                ))}
                <mesh position={[0, 0.08, 0]}>
                  <cylinderGeometry args={[0.052, 0.072, 0.08, 14]} />
                  <meshStandardMaterial color="#262b31" roughness={0.75} />
                </mesh>
              </group>
            </group>
          ))}
        </group>
      </SelectablePart>

      {/* 5. CAST-ALUMINUM CONSOLE BRACKETS & TRUE 2-WEB VOIDED BUSHES (REAR +Z) */}
      <SelectablePart
        partId="console-bush"
        explodedOffset={PARTS_MAP['console-bush'].explodedOffset}
      >
        <group>
          {[-1, 1].map((side) => (
            <group key={`console-${side}`} position={[side * 0.76, -0.45, 0.22]}>
              <mesh geometry={geometries.consoleBracket} castShadow>
                <meshStandardMaterial
                  color="#94a3b8"
                  metalness={0.72}
                  roughness={0.34}
                  bumpMap={textures?.castAluminum}
                  bumpScale={0.015}
                  transparent={housingTransparent}
                  opacity={cutawayMode ? (bushVis.isSelected ? 0.36 : 0.24) : 0.94}
                  depthWrite={!cutawayMode}
                  emissive={bushVis.emissive}
                  emissiveIntensity={bushVis.emissiveIntensity}
                />
                <Edges color={inkColor} threshold={18} />
              </mesh>

              {/* True 2-Web Voided Rubber Console Bush */}
              <mesh geometry={geometries.twoWebBush}>
                <meshStandardMaterial
                  color="#f59e0b"
                  roughness={0.55}
                  bumpMap={textures?.rubberGrain}
                  bumpScale={0.015}
                  emissive={bushVis.isSelected ? '#0284c7' : '#d97706'}
                  emissiveIntensity={bushVis.isSelected ? 0.45 : 0.2}
                />
                <Edges color={inkColor} threshold={18} />
              </mesh>

              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.064, 0.064, 0.29, 6]} />
                <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.22} />
              </mesh>
            </group>
          ))}
        </group>
      </SelectablePart>

      {/* 6. SCULPTED H-FRAME SUBFRAME, ANTI-ROLL BAR & DROP LINKS */}
      <SelectablePart
        partId="anti-roll-bar"
        explodedOffset={PARTS_MAP['anti-roll-bar'].explodedOffset}
      >
        <group>
          <mesh
            geometry={geometries.subframe}
            position={[0, -0.52, 0.05]}
            rotation={[Math.PI / 2, 0, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              color="#262b31"
              metalness={0.55}
              roughness={0.46}
              bumpMap={textures?.stampedSteel}
              bumpScale={0.014}
              transparent={housingTransparent}
              opacity={cutawayMode ? 0.48 : 0.94}
              emissive={arbVis.emissive}
              emissiveIntensity={arbVis.emissiveIntensity}
            />
            <Edges color={inkColor} threshold={18} />
          </mesh>

          <mesh geometry={geometries.arbTube} castShadow>
            <meshStandardMaterial
              color="#64748b"
              metalness={0.82}
              roughness={0.28}
              bumpMap={textures?.brushedSteel}
              bumpScale={0.008}
              emissive={arbVis.emissive}
              emissiveIntensity={arbVis.emissiveIntensity}
            />
          </mesh>

          {[-0.48, 0.48].map((dx, idx) => (
            <group key={`arb-clamp-${idx}`} position={[dx, -0.56, 0.26]}>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.075, 0.075, 0.13, 16]} />
                <meshStandardMaterial color="#262b31" roughness={0.75} />
              </mesh>
              <mesh position={[0, 0.04, 0]}>
                <boxGeometry args={[0.11, 0.06, 0.18]} />
                <meshStandardMaterial color="#cbd5e1" metalness={0.82} roughness={0.28} />
              </mesh>
            </group>
          ))}

          {[-1, 1].map((side) => (
            <group key={`droplink-${side}`} position={[side * 1.62, 0.05, -0.16]}>
              <mesh rotation={[0, 0, side * 0.25]} castShadow>
                <cylinderGeometry args={[0.026, 0.026, 0.56, 12]} />
                <meshStandardMaterial
                  color="#cbd5e1"
                  metalness={0.88}
                  roughness={0.24}
                  emissive={arbVis.emissive}
                  emissiveIntensity={arbVis.emissiveIntensity}
                />
              </mesh>
              {[0.25, -0.25].map((dy, ji) => (
                <mesh
                  key={`dl-joint-${ji}`}
                  position={[-side * dy * 0.24, dy, 0]}
                  rotation={[Math.PI / 2, 0, 0]}
                >
                  <cylinderGeometry args={[0.048, 0.048, 0.055, 14]} />
                  <meshStandardMaterial color="#262b31" roughness={0.65} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      </SelectablePart>
    </group>
  );
}
