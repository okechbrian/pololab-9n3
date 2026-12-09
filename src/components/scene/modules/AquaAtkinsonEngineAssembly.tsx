'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { aquaAtkinsonEngineModule } from '@/data/modules/aquaAtkinsonEngine';
import { livePhaseRef, usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';
import { useStudioTextures } from '../proceduralTextures';

const CYL_X = [-0.95, -0.32, 0.32, 0.95] as const;
const CRANK_PHASE = [0, Math.PI, Math.PI, 0] as const;
const EGR_PARTICLES = 18;

const PARTS_MAP = Object.fromEntries(
  aquaAtkinsonEngineModule.parts.map((part) => [part.id, part])
);

export default function AquaAtkinsonEngineAssembly() {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const cutawayMode = usePoloStore((s) => s.cutawayMode);
  const theme = usePoloStore((s) => s.theme);
  const edgeColor = theme === 'light' ? '#1e293b' : '#38bdf8';
  const textures = useStudioTextures();

  const phaseRef = useRef(0);
  const crankRef = useRef<THREE.Group>(null);
  const wpImpellerRef = useRef<THREE.Group>(null);
  const pistonRefs = useRef<(THREE.Mesh | null)[]>([]);
  const egrRefs = useRef<(THREE.Mesh | null)[]>([]);

  const coreState = usePartVisualState('fxe-atkinson-core');
  const wpState = usePartVisualState('fxe-electric-wp');
  const egrState = usePartVisualState('fxe-cooled-egr');
  const acState = usePartVisualState('fxe-electric-ac');

  const egrCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.95, 0.98, -0.78),
      new THREE.Vector3(1.52, 1.15, -0.35),
      new THREE.Vector3(1.48, 1.18, 0.45),
      new THREE.Vector3(0.75, 1.05, 0.85),
    ]);
  }, []);

  const egrPt = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (isPlaying) {
      phaseRef.current += dt * speed * 3.8;
    }
    const theta = phaseRef.current;
    const deg720 = (((theta * 180) / Math.PI) % 720 + 720) % 720;
    livePhaseRef.crankDeg = Math.round(deg720);
    const firingOrder: (1 | 2 | 3 | 4)[] = [1, 3, 4, 2];
    livePhaseRef.firingCyl = firingOrder[Math.floor(deg720 / 180) % 4];

    if (crankRef.current) crankRef.current.rotation.x = theta;
    if (wpImpellerRef.current) wpImpellerRef.current.rotation.x = theta * 1.6;

    for (let i = 0; i < 4; i++) {
      const p = pistonRefs.current[i];
      if (p) {
        p.position.y = 0.28 + Math.cos(theta + CRANK_PHASE[i]) * 0.24;
      }
    }

    for (let i = 0; i < EGR_PARTICLES; i++) {
      const dot = egrRefs.current[i];
      if (!dot) continue;
      const u = (((i / EGR_PARTICLES) + theta * 0.08) % 1 + 1) % 1;
      egrCurve.getPointAt(u, egrPt);
      dot.position.copy(egrPt);
    }
  });

  return (
    <group position={[0, 0.25, 0]}>
      {/* 1. 1NZ-FXE High-Expansion Atkinson Block & Pistons */}
      <SelectablePart
        partId="fxe-atkinson-core"
        explodedOffset={PARTS_MAP['fxe-atkinson-core'].explodedOffset}
      >
        <mesh position={[0, -0.05, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.75, 1.32, 1.14]} />
          <meshStandardMaterial
            color="#cbd5e1"
            metalness={0.55}
            roughness={0.34}
            bumpMap={textures?.castAluminum}
            bumpScale={0.014}
            transparent={cutawayMode}
            opacity={cutawayMode ? 0.2 : 0.95}
            depthWrite={!cutawayMode}
            emissive={coreState.emissive}
            emissiveIntensity={coreState.emissiveIntensity}
          />
          <Edges color={edgeColor} threshold={20} />
        </mesh>

        {/* Cylinder Head */}
        <mesh position={[0, 1.05, 0]} castShadow>
          <boxGeometry args={[2.72, 0.72, 1.18]} />
          <meshStandardMaterial
            color="#e2e8f0"
            metalness={0.52}
            roughness={0.32}
            transparent={cutawayMode}
            opacity={cutawayMode ? 0.18 : 0.94}
            depthWrite={!cutawayMode}
          />
          <Edges color={edgeColor} threshold={20} />
        </mesh>

        {/* 0W-20 Synthetic Oil Sump */}
        <mesh position={[0, -0.95, 0]}>
          <boxGeometry args={[2.6, 0.36, 1.0]} />
          <meshStandardMaterial
            color="#f59e0b"
            transparent
            opacity={0.38}
            roughness={0.2}
          />
        </mesh>

        {/* Crankshaft */}
        <group ref={crankRef} position={[0, -0.58, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.1, 0.1, 2.95, 22]} />
            <meshStandardMaterial
              color="#64748b"
              metalness={0.85}
              roughness={0.22}
              bumpMap={textures?.brushedSteel}
              bumpScale={0.01}
            />
          </mesh>
        </group>

        {/* 4 Atkinson Pistons */}
        {CYL_X.map((x, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              pistonRefs.current[idx] = el;
            }}
            position={[x, 0.28, 0]}
            castShadow
          >
            <cylinderGeometry args={[0.23, 0.23, 0.25, 24]} />
            <meshStandardMaterial
              color="#e2e8f0"
              metalness={0.82}
              roughness={0.22}
              emissive={coreState.emissive}
              emissiveIntensity={coreState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={24} />
          </mesh>
        ))}

        {/* Intake Plenum Front */}
        <mesh position={[0, 0.92, 0.85]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.18, 0.18, 2.3, 20]} />
          <meshStandardMaterial color="#1e293b" roughness={0.55} />
          <Edges color={edgeColor} threshold={22} />
        </mesh>
      </SelectablePart>

      {/* 2. Beltless Electric Engine Water Pump (Front-Left / -X) */}
      <SelectablePart
        partId="fxe-electric-wp"
        explodedOffset={PARTS_MAP['fxe-electric-wp'].explodedOffset}
      >
        <group position={[-1.55, 0.05, 0.42]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.26, 0.26, 0.34, 24]} />
            <meshStandardMaterial
              color="#0284c7"
              metalness={0.68}
              roughness={0.28}
              transparent={cutawayMode}
              opacity={cutawayMode ? 0.45 : 0.95}
              emissive={wpState.emissive}
              emissiveIntensity={wpState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
          <group ref={wpImpellerRef} position={[-0.08, 0, 0]}>
            {[0, 1, 2, 3].map((i) => (
              <mesh key={i} rotation={[(i * Math.PI) / 2, 0, 0]}>
                <boxGeometry args={[0.12, 0.38, 0.04]} />
                <meshStandardMaterial color="#38bdf8" metalness={0.5} roughness={0.25} />
              </mesh>
            ))}
          </group>
        </group>
      </SelectablePart>

      {/* 3. Stainless Cooled EGR Valve & Heat Exchanger */}
      <SelectablePart
        partId="fxe-cooled-egr"
        explodedOffset={PARTS_MAP['fxe-cooled-egr'].explodedOffset}
      >
        <group position={[1.45, 1.12, -0.22]}>
          <mesh castShadow>
            <boxGeometry args={[0.38, 0.34, 0.88]} />
            <meshStandardMaterial
              color="#94a3b8"
              metalness={0.82}
              roughness={0.26}
              bumpMap={textures?.brushedSteel}
              bumpScale={0.01}
              emissive={egrState.emissive}
              emissiveIntensity={egrState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={20} />
          </mesh>
          <mesh position={[0, 0.28, 0.22]} castShadow>
            <cylinderGeometry args={[0.14, 0.14, 0.26, 18]} />
            <meshStandardMaterial color="#174e67" metalness={0.6} roughness={0.35} />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
        </group>

        {Array.from({ length: EGR_PARTICLES }).map((_, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              egrRefs.current[idx] = el;
            }}
          >
            <sphereGeometry args={[0.046, 8, 8]} />
            <meshStandardMaterial
              color="#0f766e"
              emissive="#14b8a6"
              emissiveIntensity={0.85}
            />
          </mesh>
        ))}
      </SelectablePart>

      {/* 4. 144V High-Voltage Electric A/C Scroll Compressor (No Belt!) */}
      <SelectablePart
        partId="fxe-electric-ac"
        explodedOffset={PARTS_MAP['fxe-electric-ac'].explodedOffset}
      >
        <group position={[-1.18, -0.62, 0.72]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.28, 0.28, 0.62, 24]} />
            <meshStandardMaterial
              color="#475569"
              metalness={0.76}
              roughness={0.3}
              emissive={acState.emissive}
              emissiveIntensity={acState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
          {/* Orange HV Lead into Electric A/C Compressor */}
          <mesh position={[0.12, 0.24, 0.14]} rotation={[0.4, 0, 0]}>
            <cylinderGeometry args={[0.045, 0.045, 0.34, 12]} />
            <meshStandardMaterial color="#f97316" roughness={0.35} />
          </mesh>
        </group>
      </SelectablePart>
    </group>
  );
}
