'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { subaruBoxerEngineModule } from '@/data/modules/subaruBoxerEngine';
import { livePhaseRef, usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';
import { useStudioTextures } from '../proceduralTextures';

const PARTS_MAP = Object.fromEntries(
  subaruBoxerEngineModule.parts.map((part) => [part.id, part])
);

// 4 boxer cylinders: Right bank (+X: cyl 1 front, cyl 3 rear), Left bank (-X: cyl 2 front, cyl 4 rear)
const BOXER_CYLS = [
  { bank: 1 as const, z: 0.42, phase: 0, fireOffset: 0 }, // Cyl 1
  { bank: -1 as const, z: 0.42, phase: 0, fireOffset: Math.PI * 2 }, // Cyl 2
  { bank: 1 as const, z: -0.42, phase: Math.PI, fireOffset: Math.PI }, // Cyl 3
  { bank: -1 as const, z: -0.42, phase: Math.PI, fireOffset: Math.PI * 3 }, // Cyl 4
];

export default function SubaruBoxerAssembly() {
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

  const blockState = usePartVisualState('sub-boxer-block');
  const headState = usePartVisualState('sub-head-gaskets');
  const timingState = usePartVisualState('sub-timing-front');
  const intakeState = usePartVisualState('sub-intake-crossover');

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (isPlaying) {
      phaseRef.current += dt * speed * 4.0;
    }
    const theta = phaseRef.current;

    const deg720 = (((theta * 180) / Math.PI) % 720 + 720) % 720;
    livePhaseRef.crankDeg = Math.round(deg720);
    const boxerFire: (1 | 2 | 3 | 4)[] = [1, 3, 2, 4];
    livePhaseRef.firingCyl = boxerFire[Math.floor(deg720 / 180) % 4];

    if (crankRef.current) crankRef.current.rotation.z = theta;

    for (let i = 0; i < 4; i++) {
      const c = BOXER_CYLS[i];
      const strokeX = 0.62 + Math.cos(theta + c.phase) * 0.24;
      const p = pistonRefs.current[i];
      if (p) p.position.x = c.bank * strokeX;

      const ch = chamberRefs.current[i];
      if (ch) {
        const cycle =
          (((theta - c.fireOffset) % (Math.PI * 4)) + Math.PI * 4) %
          (Math.PI * 4);
        const mat = ch.material as THREE.MeshBasicMaterial;
        if (cycle < Math.PI) {
          mat.color.set('#f59e0b');
          mat.opacity = 0.45;
        } else if (cycle < Math.PI * 2) {
          mat.color.set('#ef4444');
          mat.opacity = 0.3;
        } else if (cycle < Math.PI * 3) {
          mat.color.set('#38bdf8');
          mat.opacity = 0.32;
        } else {
          mat.color.set('#94a3b8');
          mat.opacity = 0.22;
        }
      }
    }
  });

  return (
    <group position={[0, 0.2, 0]}>
      {/* 1. Split Aluminum Boxer Crankcase & Horizontally Opposed Pistons */}
      <SelectablePart
        partId="sub-boxer-block"
        explodedOffset={PARTS_MAP['sub-boxer-block'].explodedOffset}
      >
        <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.1, 0.92, 1.72]} />
          <meshStandardMaterial
            color="#cbd5e1"
            metalness={0.58}
            roughness={0.34}
            bumpMap={textures?.castAluminum}
            bumpScale={0.014}
            transparent={cutawayMode}
            opacity={cutawayMode ? 0.18 : 0.95}
            depthWrite={!cutawayMode}
            emissive={blockState.emissive}
            emissiveIntensity={blockState.emissiveIntensity}
          />
          <Edges color={edgeColor} threshold={20} />
        </mesh>

        {/* Central Longitudinal Crankshaft (Z axis) */}
        <group ref={crankRef} position={[0, 0.2, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.11, 0.11, 2.05, 22]} />
            <meshStandardMaterial
              color="#475569"
              metalness={0.86}
              roughness={0.22}
              bumpMap={textures?.brushedSteel}
              bumpScale={0.01}
            />
          </mesh>
        </group>

        {/* 4 Horizontally Opposed Boxer Pistons & Stroke Glow Chambers */}
        {BOXER_CYLS.map((c, idx) => (
          <group key={idx}>
            <mesh
              ref={(el) => {
                pistonRefs.current[idx] = el;
              }}
              position={[c.bank * 0.62, 0.2, c.z]}
              rotation={[0, 0, Math.PI / 2]}
              castShadow
            >
              <cylinderGeometry args={[0.25, 0.25, 0.26, 24]} />
              <meshStandardMaterial
                color="#e2e8f0"
                metalness={0.82}
                roughness={0.22}
                emissive={blockState.emissive}
                emissiveIntensity={blockState.emissiveIntensity}
              />
              <Edges color={edgeColor} threshold={24} />
            </mesh>
            <mesh
              ref={(el) => {
                chamberRefs.current[idx] = el;
              }}
              position={[c.bank * 0.98, 0.2, c.z]}
              rotation={[0, 0, Math.PI / 2]}
            >
              <cylinderGeometry args={[0.23, 0.23, 0.22, 20]} />
              <meshBasicMaterial
                color="#f59e0b"
                transparent
                opacity={0.35}
                depthWrite={false}
              />
            </mesh>
          </group>
        ))}

        {/* Deep Oil Sump Underneath */}
        <mesh position={[0, -0.42, 0]}>
          <boxGeometry args={[1.35, 0.34, 1.48]} />
          <meshStandardMaterial color="#334155" metalness={0.68} roughness={0.42} />
          <Edges color={edgeColor} threshold={22} />
        </mesh>
      </SelectablePart>

      {/* 2. Twin Side Cylinder Heads & Highlighted Multi-Layer Head Gaskets */}
      <SelectablePart
        partId="sub-head-gaskets"
        explodedOffset={PARTS_MAP['sub-head-gaskets'].explodedOffset}
      >
        {([-1, 1] as const).map((bank) => (
          <group key={bank}>
            {/* Highlighted Amber Head Gasket Seam */}
            <mesh position={[bank * 1.12, 0.2, 0]} castShadow>
              <boxGeometry args={[0.08, 0.94, 1.66]} />
              <meshStandardMaterial
                color="#f59e0b"
                metalness={0.6}
                roughness={0.3}
                emissive={headState.emissive}
                emissiveIntensity={headState.emissiveIntensity}
              />
            </mesh>
            {/* Side DOHC Cylinder Head */}
            <mesh position={[bank * 1.48, 0.2, 0]} castShadow>
              <boxGeometry args={[0.62, 0.96, 1.68]} />
              <meshStandardMaterial
                color="#94a3b8"
                metalness={0.68}
                roughness={0.3}
                emissive={headState.emissive}
                emissiveIntensity={headState.emissiveIntensity}
              />
              <Edges color={edgeColor} threshold={20} />
            </mesh>
          </group>
        ))}
      </SelectablePart>

      {/* 3. Wide Front Dual-Bank Timing Drive */}
      <SelectablePart
        partId="sub-timing-front"
        explodedOffset={PARTS_MAP['sub-timing-front'].explodedOffset}
      >
        <group position={[0, 0.2, 1.05]}>
          {/* Crank & 4 Cam Sprockets */}
          {[
            [0, 0],
            [-1.35, 0.24],
            [-1.35, -0.24],
            [1.35, 0.24],
            [1.35, -0.24],
          ].map(([x, y], idx) => (
            <mesh key={idx} position={[x, y, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[idx === 0 ? 0.18 : 0.22, idx === 0 ? 0.18 : 0.22, 0.12, 22]} />
              <meshStandardMaterial
                color={idx === 0 ? '#f59e0b' : '#174e67'}
                metalness={0.78}
                roughness={0.28}
                emissive={timingState.emissive}
                emissiveIntensity={timingState.emissiveIntensity}
              />
              <Edges color={edgeColor} threshold={22} />
            </mesh>
          ))}
          {/* Wide Timing Span Bar */}
          <mesh position={[0, 0, 0.04]}>
            <boxGeometry args={[2.95, 0.12, 0.06]} />
            <meshStandardMaterial color="#334155" roughness={0.65} />
          </mesh>
        </group>
      </SelectablePart>

      {/* 4. Cross-Over Spider Intake & FB20 Top-Mount Blue Oil Filter */}
      <SelectablePart
        partId="sub-intake-crossover"
        explodedOffset={PARTS_MAP['sub-intake-crossover'].explodedOffset}
      >
        <group position={[0, 0.98, 0]}>
          <mesh castShadow>
            <boxGeometry args={[2.15, 0.24, 1.12]} />
            <meshStandardMaterial
              color="#1e293b"
              roughness={0.55}
              emissive={intakeState.emissive}
              emissiveIntensity={intakeState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={20} />
          </mesh>
          {/* Signature Upright Blue Subaru Top-Mount Oil Filter */}
          <mesh position={[0.68, 0.28, 0.45]} castShadow>
            <cylinderGeometry args={[0.16, 0.16, 0.34, 22]} />
            <meshStandardMaterial color="#0284c7" metalness={0.45} roughness={0.3} />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
        </group>
      </SelectablePart>
    </group>
  );
}
