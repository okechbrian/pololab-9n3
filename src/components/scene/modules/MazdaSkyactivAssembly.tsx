'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { mazdaSkyactivEngineModule } from '@/data/modules/mazdaSkyactivEngine';
import { livePhaseRef, usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';
import { useStudioTextures } from '../proceduralTextures';

const CYL_X = [-0.95, -0.32, 0.32, 0.95] as const;
const CRANK_PHASE = [0, Math.PI, Math.PI, 0] as const;
const FIRING_OFFSET = [0, Math.PI * 3, Math.PI, Math.PI * 2] as const;

const PARTS_MAP = Object.fromEntries(
  mazdaSkyactivEngineModule.parts.map((part) => [part.id, part])
);

export default function MazdaSkyactivAssembly() {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const cutawayMode = usePoloStore((s) => s.cutawayMode);
  const theme = usePoloStore((s) => s.theme);
  const edgeColor = theme === 'light' ? '#1e293b' : '#38bdf8';
  const textures = useStudioTextures();

  const phaseRef = useRef(0);
  const crankRef = useRef<THREE.Group>(null);
  const pistonRefs = useRef<(THREE.Mesh | null)[]>([]);
  const chamberRefs = useRef<(THREE.Mesh | null)[]>([]);

  const coreState = usePartVisualState('maz-sky-core');
  const headerState = usePartVisualState('maz-421-header');
  const gdiState = usePartVisualState('maz-gdi-rail');

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (isPlaying) phaseRef.current += dt * speed * 4.0;
    const theta = phaseRef.current;

    const deg720 = (((theta * 180) / Math.PI) % 720 + 720) % 720;
    livePhaseRef.crankDeg = Math.round(deg720);
    const firingOrder: (1 | 2 | 3 | 4)[] = [1, 3, 4, 2];
    livePhaseRef.firingCyl = firingOrder[Math.floor(deg720 / 180) % 4];

    if (crankRef.current) crankRef.current.rotation.x = theta;

    for (let i = 0; i < 4; i++) {
      const p = pistonRefs.current[i];
      if (p) p.position.y = 0.25 + Math.cos(theta + CRANK_PHASE[i]) * 0.25;

      const ch = chamberRefs.current[i];
      if (ch) {
        const cycle =
          (((theta - FIRING_OFFSET[i]) % (Math.PI * 4)) + Math.PI * 4) %
          (Math.PI * 4);
        const mat = ch.material as THREE.MeshBasicMaterial;
        if (cycle < Math.PI) {
          mat.color.set('#f59e0b');
          mat.opacity = 0.44;
        } else if (cycle < Math.PI * 2) {
          mat.color.set('#ef4444');
          mat.opacity = 0.28;
        } else if (cycle < Math.PI * 3) {
          mat.color.set('#38bdf8');
          mat.opacity = 0.3;
        } else {
          mat.color.set('#94a3b8');
          mat.opacity = 0.22;
        }
      }
    }
  });

  return (
    <group position={[0, 0.2, 0]}>
      {/* 1. SKYACTIV 14:1 High-Compression Aluminum Core */}
      <SelectablePart
        partId="maz-sky-core"
        explodedOffset={PARTS_MAP['maz-sky-core'].explodedOffset}
      >
        <mesh position={[0, -0.05, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.85, 1.35, 1.18]} />
          <meshStandardMaterial
            color="#cbd5e1"
            metalness={0.58}
            roughness={0.34}
            bumpMap={textures?.castAluminum}
            bumpScale={0.014}
            transparent={cutawayMode}
            opacity={cutawayMode ? 0.18 : 0.95}
            depthWrite={!cutawayMode}
            emissive={coreState.emissive}
            emissiveIntensity={coreState.emissiveIntensity}
          />
          <Edges color={edgeColor} threshold={20} />
        </mesh>

        <mesh position={[0, 1.05, 0]} castShadow>
          <boxGeometry args={[2.8, 0.72, 1.2]} />
          <meshStandardMaterial
            color="#e2e8f0"
            metalness={0.55}
            roughness={0.32}
            transparent={cutawayMode}
            opacity={cutawayMode ? 0.18 : 0.94}
            depthWrite={!cutawayMode}
          />
          <Edges color={edgeColor} threshold={20} />
        </mesh>

        <group ref={crankRef} position={[0, -0.58, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.1, 0.1, 3.05, 22]} />
            <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.22} />
          </mesh>
        </group>

        {CYL_X.map((x, idx) => (
          <group key={idx}>
            <mesh
              ref={(el) => {
                pistonRefs.current[idx] = el;
              }}
              position={[x, 0.25, 0]}
              castShadow
            >
              <cylinderGeometry args={[0.24, 0.24, 0.26, 24]} />
              <meshStandardMaterial
                color="#e2e8f0"
                metalness={0.82}
                roughness={0.22}
                emissive={coreState.emissive}
                emissiveIntensity={coreState.emissiveIntensity}
              />
              <Edges color={edgeColor} threshold={24} />
            </mesh>
            <mesh
              ref={(el) => {
                chamberRefs.current[idx] = el;
              }}
              position={[x, 0.62, 0]}
            >
              <cylinderGeometry args={[0.22, 0.22, 0.24, 20]} />
              <meshBasicMaterial color="#f59e0b" transparent opacity={0.34} depthWrite={false} />
            </mesh>
          </group>
        ))}
      </SelectablePart>

      {/* 2. Signature 4-2-1 Long-Runner Exhaust Header & DPF Canister */}
      <SelectablePart
        partId="maz-421-header"
        explodedOffset={PARTS_MAP['maz-421-header'].explodedOffset}
      >
        <group position={[0, 0.82, -0.92]}>
          {CYL_X.map((x, idx) => (
            <mesh key={idx} position={[x, 0, 0]} rotation={[0.35, 0, 0]} castShadow>
              <cylinderGeometry args={[0.075, 0.075, 0.85, 16]} />
              <meshStandardMaterial
                color="#b45309"
                metalness={0.78}
                roughness={0.32}
                emissive={headerState.emissive}
                emissiveIntensity={headerState.emissiveIntensity}
              />
              <Edges color={edgeColor} threshold={24} />
            </mesh>
          ))}
          {/* 4-2-1 Collector & DPF / Catalyst Canister */}
          <mesh position={[0, -0.58, -0.25]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.22, 0.22, 1.35, 22]} />
            <meshStandardMaterial
              color="#78716c"
              metalness={0.72}
              roughness={0.4}
              emissive={headerState.emissive}
              emissiveIntensity={headerState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
        </group>
      </SelectablePart>

      {/* 3. High-Pressure 200-bar Direct Injection (GDI) Rail */}
      <SelectablePart
        partId="maz-gdi-rail"
        explodedOffset={PARTS_MAP['maz-gdi-rail'].explodedOffset}
      >
        <mesh position={[0, 1.56, 0.36]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.065, 0.065, 2.4, 20]} />
          <meshStandardMaterial
            color="#0284c7"
            metalness={0.82}
            roughness={0.24}
            emissive={gdiState.emissive}
            emissiveIntensity={gdiState.emissiveIntensity}
          />
          <Edges color={edgeColor} threshold={22} />
        </mesh>
        {CYL_X.map((x, idx) => (
          <mesh key={idx} position={[x, 1.54, 0.05]} castShadow>
            <cylinderGeometry args={[0.055, 0.05, 0.42, 16]} />
            <meshStandardMaterial color="#174e67" metalness={0.75} roughness={0.28} />
          </mesh>
        ))}
      </SelectablePart>
    </group>
  );
}
