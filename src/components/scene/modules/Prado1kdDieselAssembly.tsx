'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { prado1kdDieselModule } from '@/data/modules/prado1kdDiesel';
import { livePhaseRef, usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';
import { useStudioTextures } from '../proceduralTextures';

const CYL_X = [-1.05, -0.35, 0.35, 1.05] as const;
const CRANK_PHASE = [0, Math.PI, Math.PI, 0] as const;
const BOOST_DOTS = 18;
const DIESEL_DOTS = 16;

const PARTS_MAP = Object.fromEntries(
  prado1kdDieselModule.parts.map((part) => [part.id, part])
);

export default function Prado1kdDieselAssembly() {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const cutawayMode = usePoloStore((s) => s.cutawayMode);
  const theme = usePoloStore((s) => s.theme);
  const edgeColor = theme === 'light' ? '#1e293b' : '#38bdf8';
  const textures = useStudioTextures();

  const phaseRef = useRef(0);
  const crankRef = useRef<THREE.Group>(null);
  const turboWheelRef = useRef<THREE.Group>(null);
  const pistonRefs = useRef<(THREE.Mesh | null)[]>([]);
  const boostRefs = useRef<(THREE.Mesh | null)[]>([]);
  const dieselRefs = useRef<(THREE.Mesh | null)[]>([]);

  const blockState = usePartVisualState('kd-iron-block');
  const railState = usePartVisualState('kd-common-rail');
  const turboState = usePartVisualState('kd-vnt-turbo');
  const egrState = usePartVisualState('kd-egr-cooler');

  const boostCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.45, 0.72, -0.78),
      new THREE.Vector3(1.15, 1.68, -0.35),
      new THREE.Vector3(0.0, 1.92, 0.15),
      new THREE.Vector3(-0.95, 1.25, 0.85),
    ]);
  }, []);

  const dieselCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.38, 0.35, 0.65),
      new THREE.Vector3(-1.15, 1.55, 0.55),
      new THREE.Vector3(0.0, 1.62, 0.45),
      new THREE.Vector3(1.05, 1.62, 0.45),
    ]);
  }, []);

  const pt = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (isPlaying) {
      phaseRef.current += dt * speed * 3.5;
    }
    const theta = phaseRef.current;
    const deg720 = (((theta * 180) / Math.PI) % 720 + 720) % 720;
    livePhaseRef.crankDeg = Math.round(deg720);
    const firingOrder: (1 | 2 | 3 | 4)[] = [1, 3, 4, 2];
    livePhaseRef.firingCyl = firingOrder[Math.floor(deg720 / 180) % 4];

    if (crankRef.current) crankRef.current.rotation.x = theta;
    if (turboWheelRef.current) turboWheelRef.current.rotation.x = theta * 6.5;

    for (let i = 0; i < 4; i++) {
      const p = pistonRefs.current[i];
      if (p) {
        p.position.y = 0.25 + Math.cos(theta + CRANK_PHASE[i]) * 0.27;
      }
    }

    for (let i = 0; i < BOOST_DOTS; i++) {
      const mesh = boostRefs.current[i];
      if (!mesh) continue;
      const u = (((i / BOOST_DOTS) + theta * 0.12) % 1 + 1) % 1;
      boostCurve.getPointAt(u, pt);
      mesh.position.copy(pt);
    }

    for (let i = 0; i < DIESEL_DOTS; i++) {
      const mesh = dieselRefs.current[i];
      if (!mesh) continue;
      const u = (((i / DIESEL_DOTS) + theta * 0.14) % 1 + 1) % 1;
      dieselCurve.getPointAt(u, pt);
      mesh.position.copy(pt);
    }
  });

  return (
    <group position={[0, 0.2, 0]}>
      {/* 1. Heavy Cast-Iron 3.0L 1KD-FTV Block & Pistons */}
      <SelectablePart
        partId="kd-iron-block"
        explodedOffset={PARTS_MAP['kd-iron-block'].explodedOffset}
      >
        <mesh position={[0, -0.08, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.15, 1.48, 1.32]} />
          <meshStandardMaterial
            color="#475569"
            metalness={0.68}
            roughness={0.44}
            bumpMap={textures?.castAluminum}
            bumpScale={0.018}
            transparent={cutawayMode}
            opacity={cutawayMode ? 0.2 : 0.96}
            depthWrite={!cutawayMode}
            emissive={blockState.emissive}
            emissiveIntensity={blockState.emissiveIntensity}
          />
          <Edges color={edgeColor} threshold={20} />
        </mesh>

        {/* Cylinder Head */}
        <mesh position={[0, 1.08, 0]} castShadow>
          <boxGeometry args={[3.08, 0.78, 1.32]} />
          <meshStandardMaterial
            color="#cbd5e1"
            metalness={0.58}
            roughness={0.34}
            transparent={cutawayMode}
            opacity={cutawayMode ? 0.18 : 0.95}
            depthWrite={!cutawayMode}
          />
          <Edges color={edgeColor} threshold={20} />
        </mesh>

        {/* Deep Sump & Oil Pickup Strainer */}
        <mesh position={[0, -1.04, 0]}>
          <boxGeometry args={[2.95, 0.42, 1.18]} />
          <meshStandardMaterial
            color="#78350f"
            transparent
            opacity={0.45}
            roughness={0.25}
          />
        </mesh>

        <group ref={crankRef} position={[0, -0.66, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.12, 0.12, 3.35, 24]} />
            <meshStandardMaterial
              color="#64748b"
              metalness={0.86}
              roughness={0.22}
              bumpMap={textures?.brushedSteel}
              bumpScale={0.01}
            />
          </mesh>
        </group>

        {CYL_X.map((x, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              pistonRefs.current[idx] = el;
            }}
            position={[x, 0.25, 0]}
            castShadow
          >
            <cylinderGeometry args={[0.28, 0.28, 0.3, 26]} />
            <meshStandardMaterial
              color="#e2e8f0"
              metalness={0.82}
              roughness={0.22}
              emissive={blockState.emissive}
              emissiveIntensity={blockState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={24} />
          </mesh>
        ))}
      </SelectablePart>

      {/* 2. 1,600-bar Common Rail, HP3 SCV Pump & 4 D-4D Injectors */}
      <SelectablePart
        partId="kd-common-rail"
        explodedOffset={PARTS_MAP['kd-common-rail'].explodedOffset}
      >
        {/* Forged Steel Common Rail */}
        <mesh
          position={[0, 1.62, 0.45]}
          rotation={[0, 0, Math.PI / 2]}
          castShadow
        >
          <cylinderGeometry args={[0.075, 0.075, 2.55, 20]} />
          <meshStandardMaterial
            color="#d97706"
            metalness={0.85}
            roughness={0.22}
            emissive={railState.emissive}
            emissiveIntensity={railState.emissiveIntensity}
          />
          <Edges color={edgeColor} threshold={22} />
        </mesh>

        {/* HP3 High-Pressure Supply Pump + SCV */}
        <mesh position={[-1.38, 0.35, 0.68]} castShadow>
          <boxGeometry args={[0.42, 0.48, 0.42]} />
          <meshStandardMaterial
            color="#334155"
            metalness={0.75}
            roughness={0.3}
            emissive={railState.emissive}
            emissiveIntensity={railState.emissiveIntensity}
          />
          <Edges color={edgeColor} threshold={20} />
        </mesh>

        {/* 4 Common-Rail D-4D Injectors */}
        {CYL_X.map((x, idx) => (
          <group key={idx} position={[x, 1.62, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.06, 0.05, 0.48, 16]} />
              <meshStandardMaterial
                color="#174e67"
                metalness={0.75}
                roughness={0.28}
              />
              <Edges color={edgeColor} threshold={24} />
            </mesh>
            {/* High-Pressure Feed Pipe from Rail to Injector */}
            <mesh position={[0, 0.08, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.022, 0.022, 0.44, 10]} />
              <meshStandardMaterial color="#f59e0b" metalness={0.85} roughness={0.2} />
            </mesh>
          </group>
        ))}

        {Array.from({ length: DIESEL_DOTS }).map((_, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              dieselRefs.current[idx] = el;
            }}
          >
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshStandardMaterial
              color="#fbbf24"
              emissive="#f59e0b"
              emissiveIntensity={1.2}
            />
          </mesh>
        ))}
      </SelectablePart>

      {/* 3. Variable-Nozzle Turbocharger (VNT) & Top-Mount Intercooler */}
      <SelectablePart
        partId="kd-vnt-turbo"
        explodedOffset={PARTS_MAP['kd-vnt-turbo'].explodedOffset}
      >
        <group position={[1.42, 0.72, -0.78]}>
          {/* Hot Exhaust Turbine Snail */}
          <mesh position={[-0.22, 0, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
            <torusGeometry args={[0.28, 0.13, 14, 24]} />
            <meshStandardMaterial
              color="#b45309"
              metalness={0.72}
              roughness={0.42}
              emissive={turboState.emissive}
              emissiveIntensity={turboState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
          {/* Cold Aluminum Compressor Snail */}
          <mesh position={[0.22, 0, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
            <torusGeometry args={[0.28, 0.13, 14, 24]} />
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.82}
              roughness={0.22}
              emissive={turboState.emissive}
              emissiveIntensity={turboState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
          {/* Spinning Turbo Impeller Shaft */}
          <group ref={turboWheelRef}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.06, 0.06, 0.65, 16]} />
              <meshStandardMaterial color="#f59e0b" metalness={0.9} roughness={0.18} />
            </mesh>
          </group>
        </group>

        {/* Top-Mount Intercooler Core */}
        <mesh position={[0, 1.98, 0.05]} castShadow>
          <boxGeometry args={[1.65, 0.18, 0.92]} />
          <meshStandardMaterial
            color="#94a3b8"
            metalness={0.78}
            roughness={0.28}
            transparent={cutawayMode}
            opacity={cutawayMode ? 0.35 : 0.92}
          />
          <Edges color={edgeColor} threshold={20} />
        </mesh>

        {Array.from({ length: BOOST_DOTS }).map((_, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              boostRefs.current[idx] = el;
            }}
          >
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#0284c7"
              emissiveIntensity={0.9}
            />
          </mesh>
        ))}
      </SelectablePart>

      {/* 4. Diesel EGR Cooler & Intake Tract */}
      <SelectablePart
        partId="kd-egr-cooler"
        explodedOffset={PARTS_MAP['kd-egr-cooler'].explodedOffset}
      >
        <group position={[-1.25, 1.05, 0.62]}>
          <mesh castShadow>
            <boxGeometry args={[0.45, 0.34, 0.68]} />
            <meshStandardMaterial
              color="#0f766e"
              metalness={0.62}
              roughness={0.35}
              emissive={egrState.emissive}
              emissiveIntensity={egrState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={20} />
          </mesh>
        </group>
      </SelectablePart>
    </group>
  );
}
