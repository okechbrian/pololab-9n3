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
  const fielderCvtSim = usePoloStore((s) => s.fielderCvtSim);
  const rightTab = usePoloStore((s) => s.rightTab);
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
  const cvtFluidPoolRef = useRef<THREE.Mesh>(null);
  const cvtTubeRef = useRef<THREE.Group>(null);
  const cvtDrainPlugRef = useRef<THREE.Group>(null);
  const cvtDripRef = useRef<THREE.InstancedMesh>(null);
  const cvtSideFlowRef = useRef<THREE.InstancedMesh>(null);
  const cvtPoolHRef = useRef(0.28);
  const cvtSimTimeRef = useRef(0);
  const dummy = useMemo(() => new THREE.Object3D(), []);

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
    cvtSimTimeRef.current += dt;
    const isService = rightTab === 'service';
    const effectivePlay = isService ? fielderCvtSim.engineRunning : isPlaying;
    if (effectivePlay) {
      const slipJitter =
        isService && fielderCvtSim.selectedFluid === 'red-atf'
          ? 1 + 0.35 * Math.sin(cvtSimTimeRef.current * 28)
          : 1;
      phaseRef.current += dt * speed * 3.2 * slipJitter;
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

    // Interactive Fielder Super CVT-i Sump Fluid, 6mm Overflow Tube, Drain Plug & 24mm Side Fill
    const thermalExp = ((fielderCvtSim.cvtTempC - 25) / 50) * 0.055;
    const offDrainBack = fielderCvtSim.engineRunning ? 0 : 0.06;
    const targetH = Math.min(
      0.42,
      Math.max(0.02, (fielderCvtSim.fluidLiters / 4.2) * 0.34 + thermalExp + offDrainBack),
    );
    cvtPoolHRef.current = THREE.MathUtils.lerp(
      cvtPoolHRef.current,
      targetH,
      Math.min(1, dt * 6),
    );
    if (cvtFluidPoolRef.current) {
      cvtFluidPoolRef.current.scale.y = cvtPoolHRef.current;
      cvtFluidPoolRef.current.position.y = -0.99 + cvtPoolHRef.current * 0.5;
    }
    if (cvtTubeRef.current) {
      const ty = fielderCvtSim.overflowTubeIn ? -0.87 : -1.42;
      cvtTubeRef.current.position.y = THREE.MathUtils.lerp(
        cvtTubeRef.current.position.y,
        ty,
        Math.min(1, dt * 7),
      );
    }
    if (cvtDrainPlugRef.current) {
      const ty = fielderCvtSim.bottomDrainOpen ? -1.48 : -1.03;
      const tx = fielderCvtSim.bottomDrainOpen ? 0.84 : 0.52;
      cvtDrainPlugRef.current.position.y = THREE.MathUtils.lerp(
        cvtDrainPlugRef.current.position.y,
        ty,
        Math.min(1, dt * 8),
      );
      cvtDrainPlugRef.current.position.x = THREE.MathUtils.lerp(
        cvtDrainPlugRef.current.position.x,
        tx,
        Math.min(1, dt * 8),
      );
    }
    const outletH = fielderCvtSim.overflowTubeIn ? 0.24 : 0.03;
    const isDraining =
      fielderCvtSim.bottomDrainOpen && cvtPoolHRef.current > outletH - 0.01;
    if (cvtDripRef.current) {
      for (let i = 0; i < 10; i++) {
        if (!isDraining) {
          dummy.position.set(0, -10, 0);
          dummy.scale.setScalar(0.001);
        } else {
          const u = (i / 10 + cvtSimTimeRef.current * 1.4) % 1;
          dummy.position.set(0.52, -1.06 - u * 0.72, 0.45);
          dummy.scale.set(
            fielderCvtSim.overflowTubeIn ? 0.8 : 1.35,
            1.25,
            fielderCvtSim.overflowTubeIn ? 0.8 : 1.35,
          );
        }
        dummy.updateMatrix();
        cvtDripRef.current.setMatrixAt(i, dummy.matrix);
      }
      cvtDripRef.current.instanceMatrix.needsUpdate = true;
    }
    if (cvtSideFlowRef.current) {
      for (let i = 0; i < 8; i++) {
        if (!fielderCvtSim.sideFillPlugOpen) {
          dummy.position.set(0, -10, 0);
          dummy.scale.setScalar(0.001);
        } else {
          const u = (i / 8 + cvtSimTimeRef.current * 1.2) % 1;
          dummy.position.set(-2.15 + u * 0.45, 0.15 - u * 0.32, 0.45);
          dummy.scale.setScalar(0.95);
        }
        dummy.updateMatrix();
        cvtSideFlowRef.current.setMatrixAt(i, dummy.matrix);
      }
      cvtSideFlowRef.current.instanceMatrix.needsUpdate = true;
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

      {/* INTERACTIVE 3D SUPER CVT-i SUMP FLUID, 6mm OVERFLOW TUBE & 24mm SIDE FILL PORT */}
      <mesh
        ref={cvtFluidPoolRef}
        position={[0.15, -0.84, 0]}
        scale={[1, 0.28, 1]}
      >
        <boxGeometry args={[3.72, 1.0, 1.38]} />
        <meshStandardMaterial
          color={
            fielderCvtSim.fluidFreshness === 'old'
              ? '#6b3a1e'
              : fielderCvtSim.selectedFluid === 'red-atf'
                ? '#f59e0b'
                : '#e11d48'
          }
          roughness={0.2}
          transparent
          opacity={0.58}
          depthWrite={false}
        />
      </mesh>

      {/* 6mm Internal Green Overflow Level Tube */}
      <group ref={cvtTubeRef} position={[0.52, -0.87, 0.45]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.046, 0.046, 0.24, 16]} />
          <meshStandardMaterial
            color="#10b981"
            roughness={0.35}
            emissive="#059669"
            emissiveIntensity={rightTab === 'service' ? 0.4 : 0.12}
          />
          <Edges color={edgeColor} threshold={20} />
        </mesh>
      </group>

      {/* 6mm Bottom Drain Plug */}
      <group ref={cvtDrainPlugRef} position={[0.52, -1.03, 0.45]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.075, 0.075, 0.045, 6]} />
          <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.28} />
          <Edges color={edgeColor} threshold={20} />
        </mesh>
      </group>

      {/* 24mm Side Fill Port ("FE") + Cyan Gravity Funnel */}
      <group position={[-1.88, -0.15, 0.45]}>
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.085, 0.085, 0.14, 6]} />
          <meshStandardMaterial
            color="#0ea5e9"
            metalness={0.5}
            roughness={0.3}
            emissive="#0284c7"
            emissiveIntensity={fielderCvtSim.sideFillPlugOpen ? 0.6 : 0.18}
          />
          <Edges color={edgeColor} threshold={20} />
        </mesh>
        {fielderCvtSim.sideFillPlugOpen && (
          <mesh position={[-0.26, 0.22, 0]} rotation={[0, 0, -0.55]}>
            <coneGeometry args={[0.18, 0.28, 16, 1, true]} />
            <meshStandardMaterial
              color="#38bdf8"
              side={THREE.DoubleSide}
              transparent
              opacity={0.74}
            />
            <Edges color={edgeColor} threshold={20} />
          </mesh>
        )}
      </group>

      <instancedMesh ref={cvtDripRef} args={[undefined, undefined, 10]}>
        <sphereGeometry args={[0.028, 8, 8]} />
        <meshBasicMaterial
          color={
            fielderCvtSim.fluidFreshness === 'old'
              ? '#78350f'
              : fielderCvtSim.selectedFluid === 'red-atf'
                ? '#f59e0b'
                : '#f43f5e'
          }
        />
      </instancedMesh>

      <instancedMesh ref={cvtSideFlowRef} args={[undefined, undefined, 8]}>
        <sphereGeometry args={[0.026, 8, 8]} />
        <meshBasicMaterial
          color={
            fielderCvtSim.selectedFluid === 'red-atf' ? '#f59e0b' : '#fb7185'
          }
        />
      </instancedMesh>
    </group>
  );
}
