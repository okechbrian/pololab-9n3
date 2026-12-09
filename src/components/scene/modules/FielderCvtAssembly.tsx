'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { fielderSuperCvtiModule } from '@/data/modules/fielderSuperCvti';
import { livePhaseRef, usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';
import { useStudioTextures } from '../proceduralTextures';

const BELT_ELEMENTS = 42;
const FLUID_DROPS = 26;
const PRIMARY_X = -0.58;
const SECONDARY_X = 1.04;
const PULLEY_Y = 0.28;

const PARTS_MAP = Object.fromEntries(
  fielderSuperCvtiModule.parts.map((part) => [part.id, part])
);

function createConicalSheaveGeometry() {
  const pts = [
    new THREE.Vector2(0.14, 0.0),
    new THREE.Vector2(0.76, 0.22),
    new THREE.Vector2(0.76, 0.28),
    new THREE.Vector2(0.14, 0.28),
  ];
  return new THREE.LatheGeometry(pts, 36);
}

export default function FielderCvtAssembly() {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const cutawayMode = usePoloStore((s) => s.cutawayMode);
  const theme = usePoloStore((s) => s.theme);
  const edgeColor = theme === 'light' ? '#1e293b' : '#38bdf8';
  const textures = useStudioTextures();

  const sheaveGeo = useMemo(() => createConicalSheaveGeometry(), []);

  const phaseRef = useRef(0);
  const ratioTimeRef = useRef(0);
  const converterRef = useRef<THREE.Group>(null);
  const primaryGroupRef = useRef<THREE.Group>(null);
  const secondaryGroupRef = useRef<THREE.Group>(null);
  const primaryMovableRef = useRef<THREE.Mesh>(null);
  const secondaryMovableRef = useRef<THREE.Mesh>(null);
  const beltRefs = useRef<(THREE.Mesh | null)[]>([]);
  const fluidRefs = useRef<(THREE.Mesh | null)[]>([]);

  const tcState = usePartVisualState('cvt-torque-converter');
  const priState = usePartVisualState('cvt-primary-pulley');
  const beltState = usePartVisualState('cvt-steel-belt');
  const secState = usePartVisualState('cvt-secondary-pulley');
  const vbState = usePartVisualState('cvt-valve-body');

  const coolerCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-0.35, -0.82, 0.45),
        new THREE.Vector3(-1.35, -0.78, 0.95),
        new THREE.Vector3(0.2, -0.68, 1.18),
        new THREE.Vector3(1.55, -0.75, 0.95),
        new THREE.Vector3(0.85, -0.82, 0.42),
      ],
      true
    );
  }, []);

  const fluidPt = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (isPlaying) {
      phaseRef.current += dt * speed * 3.2;
      ratioTimeRef.current += dt * speed * 0.55;
    }

    // Smoothly oscillate CVT ratio between 0 (Low 2.48:1) and 1 (Overdrive 0.39:1)
    const ratioT = 0.5 + 0.5 * Math.sin(ratioTimeRef.current);
    livePhaseRef.cvtRatio = Number(
      THREE.MathUtils.lerp(2.48, 0.39, ratioT).toFixed(2)
    );
    const r1 = THREE.MathUtils.lerp(0.28, 0.66, ratioT);
    const r2 = THREE.MathUtils.lerp(0.66, 0.28, ratioT);

    // Physical hydraulic sheave axial clamping motion
    if (primaryMovableRef.current) {
      primaryMovableRef.current.position.z = THREE.MathUtils.lerp(
        0.34,
        0.13,
        ratioT
      );
    }
    if (secondaryMovableRef.current) {
      secondaryMovableRef.current.position.z = THREE.MathUtils.lerp(
        0.13,
        0.34,
        ratioT
      );
    }

    const spin1 = phaseRef.current;
    const spin2 = phaseRef.current * (r1 / r2);

    if (converterRef.current) converterRef.current.rotation.x = spin1;
    if (primaryGroupRef.current) primaryGroupRef.current.rotation.z = -spin1;
    if (secondaryGroupRef.current) secondaryGroupRef.current.rotation.z = -spin2;

    // Position 42 steel push-belt elements along dynamic primary->secondary tangent loop
    const dx = SECONDARY_X - PRIMARY_X;
    const beltAdvance = (phaseRef.current * 0.14) % 1;

    for (let i = 0; i < BELT_ELEMENTS; i++) {
      const el = beltRefs.current[i];
      if (!el) continue;

      const u = (((i / BELT_ELEMENTS) + beltAdvance) % 1 + 1) % 1;
      let px = 0;
      let py = PULLEY_Y;
      let rotZ = 0;

      if (u < 0.25) {
        // Top tangent from primary -> secondary
        const t = u / 0.25;
        px = THREE.MathUtils.lerp(PRIMARY_X, SECONDARY_X, t);
        py = PULLEY_Y + THREE.MathUtils.lerp(r1, r2, t);
        rotZ = Math.atan2(r2 - r1, dx);
      } else if (u < 0.5) {
        // Right arc around secondary pulley (+PI/2 to -PI/2)
        const t = (u - 0.25) / 0.25;
        const a = Math.PI * 0.5 - t * Math.PI;
        px = SECONDARY_X + Math.cos(a) * r2;
        py = PULLEY_Y + Math.sin(a) * r2;
        rotZ = a - Math.PI * 0.5;
      } else if (u < 0.75) {
        // Bottom tangent from secondary -> primary
        const t = (u - 0.5) / 0.25;
        px = THREE.MathUtils.lerp(SECONDARY_X, PRIMARY_X, t);
        py = PULLEY_Y - THREE.MathUtils.lerp(r2, r1, t);
        rotZ = Math.atan2(r2 - r1, dx);
      } else {
        // Left arc around primary pulley (-PI/2 to -3*PI/2)
        const t = (u - 0.75) / 0.25;
        const a = -Math.PI * 0.5 - t * Math.PI;
        px = PRIMARY_X + Math.cos(a) * r1;
        py = PULLEY_Y + Math.sin(a) * r1;
        rotZ = a - Math.PI * 0.5;
      }

      el.position.set(px, py, 0);
      el.rotation.set(0, 0, rotZ);
    }

    // Animate crimson CVTF-FE cooler particles
    for (let i = 0; i < FLUID_DROPS; i++) {
      const drop = fluidRefs.current[i];
      if (!drop) continue;
      const u = (((i / FLUID_DROPS) + phaseRef.current * 0.05) % 1 + 1) % 1;
      coolerCurve.getPointAt(u, fluidPt);
      drop.position.copy(fluidPt);
    }
  });

  return (
    <group position={[0, 0.2, 0]}>
      {/* Cutaway Cast-Aluminum Super CVT-i Case */}
      <mesh position={[0.15, 0.12, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.95, 2.25, 1.55]} />
        <meshStandardMaterial
          color="#cbd5e1"
          metalness={0.55}
          roughness={0.38}
          bumpMap={textures?.castAluminum}
          bumpScale={0.015}
          transparent={cutawayMode}
          opacity={cutawayMode ? 0.16 : 0.94}
          depthWrite={!cutawayMode}
        />
        <Edges color={edgeColor} threshold={20} />
      </mesh>

      {/* 1. Lock-Up Torque Converter */}
      <SelectablePart partId="cvt-torque-converter" explodedOffset={PARTS_MAP['cvt-torque-converter'].explodedOffset}>
        <group ref={converterRef} position={[-1.78, 0.28, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.72, 0.72, 0.52, 32]} />
            <meshStandardMaterial
              color="#0284c7"
              metalness={0.68}
              roughness={0.28}
              transparent={cutawayMode}
              opacity={cutawayMode ? 0.45 : 0.95}
              emissive={tcState.emissive}
              emissiveIntensity={tcState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.16, 0.16, 1.25, 20]} />
            <meshStandardMaterial
              color="#94a3b8"
              metalness={0.88}
              roughness={0.2}
            />
          </mesh>
        </group>
      </SelectablePart>

      {/* 2. Primary Conical Variator Pulley (Hydraulically Sliding Sheave) */}
      <SelectablePart partId="cvt-primary-pulley" explodedOffset={PARTS_MAP['cvt-primary-pulley'].explodedOffset}>
        <group ref={primaryGroupRef} position={[PRIMARY_X, PULLEY_Y, 0]}>
          {/* Center Shaft */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.13, 0.13, 1.05, 22]} />
            <meshStandardMaterial
              color="#475569"
              metalness={0.85}
              roughness={0.22}
            />
          </mesh>
          {/* Rear Fixed Cone Sheave */}
          <mesh
            geometry={sheaveGeo}
            position={[0, 0, -0.28]}
            rotation={[Math.PI / 2, 0, 0]}
            castShadow
          >
            <meshStandardMaterial
              color="#e2e8f0"
              metalness={0.82}
              roughness={0.18}
              bumpMap={textures?.brushedSteel}
              bumpScale={0.008}
              emissive={priState.emissive}
              emissiveIntensity={priState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
          {/* Front Sliding Hydraulic Cone Sheave */}
          <mesh
            ref={primaryMovableRef}
            geometry={sheaveGeo}
            position={[0, 0, 0.24]}
            rotation={[-Math.PI / 2, 0, 0]}
            castShadow
          >
            <meshStandardMaterial
              color="#174e67"
              metalness={0.7}
              roughness={0.25}
              emissive={priState.emissive}
              emissiveIntensity={priState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
        </group>
      </SelectablePart>

      {/* 3. Segmented Steel Push-Belt */}
      <SelectablePart partId="cvt-steel-belt" explodedOffset={PARTS_MAP['cvt-steel-belt'].explodedOffset}>
        {Array.from({ length: BELT_ELEMENTS }).map((_, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              beltRefs.current[idx] = el;
            }}
            castShadow
          >
            <boxGeometry args={[0.075, 0.065, 0.21]} />
            <meshStandardMaterial
              color={idx % 3 === 0 ? '#f59e0b' : '#475569'}
              metalness={0.86}
              roughness={0.24}
              emissive={beltState.emissive}
              emissiveIntensity={beltState.emissiveIntensity}
            />
          </mesh>
        ))}
      </SelectablePart>

      {/* 4. Secondary Driven Conical Pulley */}
      <SelectablePart partId="cvt-secondary-pulley" explodedOffset={PARTS_MAP['cvt-secondary-pulley'].explodedOffset}>
        <group ref={secondaryGroupRef} position={[SECONDARY_X, PULLEY_Y, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.13, 0.13, 1.05, 22]} />
            <meshStandardMaterial
              color="#475569"
              metalness={0.85}
              roughness={0.22}
            />
          </mesh>
          {/* Rear Fixed Sheave */}
          <mesh
            geometry={sheaveGeo}
            position={[0, 0, -0.28]}
            rotation={[Math.PI / 2, 0, 0]}
            castShadow
          >
            <meshStandardMaterial
              color="#e2e8f0"
              metalness={0.82}
              roughness={0.18}
              bumpMap={textures?.brushedSteel}
              bumpScale={0.008}
              emissive={secState.emissive}
              emissiveIntensity={secState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
          {/* Front Sliding Sheave */}
          <mesh
            ref={secondaryMovableRef}
            geometry={sheaveGeo}
            position={[0, 0, 0.24]}
            rotation={[-Math.PI / 2, 0, 0]}
            castShadow
          >
            <meshStandardMaterial
              color="#0f766e"
              metalness={0.7}
              roughness={0.25}
              emissive={secState.emissive}
              emissiveIntensity={secState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
        </group>
      </SelectablePart>

      {/* 5. Electro-Hydraulic Valve Body & CVTF-FE Fluid Cooler Loop */}
      <SelectablePart partId="cvt-valve-body" explodedOffset={PARTS_MAP['cvt-valve-body'].explodedOffset}>
        <group position={[0.22, -0.82, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.1, 0.28, 1.05]} />
            <meshStandardMaterial
              color="#94a3b8"
              metalness={0.65}
              roughness={0.35}
              bumpMap={textures?.castAluminum}
              bumpScale={0.012}
              emissive={vbState.emissive}
              emissiveIntensity={vbState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={20} />
          </mesh>
          {/* Linear Pressure Solenoids (SLT / SL1 / SL2 / DSU) */}
          {[-0.65, -0.22, 0.22, 0.65].map((x, idx) => (
            <mesh key={idx} position={[x, 0.14, 0.42]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.07, 0.07, 0.22, 16]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#b83b28' : '#174e67'}
                metalness={0.6}
                roughness={0.35}
              />
            </mesh>
          ))}
        </group>

        {/* CVTF-FE Cooler Loop Particles */}
        {Array.from({ length: FLUID_DROPS }).map((_, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              fluidRefs.current[idx] = el;
            }}
          >
            <sphereGeometry args={[0.052, 10, 10]} />
            <meshStandardMaterial
              color="#e11d48"
              emissive="#f43f5e"
              emissiveIntensity={0.75}
            />
          </mesh>
        ))}
      </SelectablePart>
    </group>
  );
}
