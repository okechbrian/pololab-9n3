'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { mazdaSkyactivDriveModule } from '@/data/modules/mazdaSkyactivDrive';
import { usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';
import { useStudioTextures } from '../proceduralTextures';

const PARTS_MAP = Object.fromEntries(
  mazdaSkyactivDriveModule.parts.map((part) => [part.id, part])
);

export default function MazdaDriveAssembly() {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const cutawayMode = usePoloStore((s) => s.cutawayMode);
  const theme = usePoloStore((s) => s.theme);
  const edgeColor = theme === 'light' ? '#1e293b' : '#38bdf8';
  const textures = useStudioTextures();

  const phaseRef = useRef(0);
  const tcRef = useRef<THREE.Mesh>(null);
  const gearRef = useRef<THREE.Group>(null);

  const tcState = usePartVisualState('maz-lockup-tc');
  const gearState = usePartVisualState('maz-planetary-6at');
  const tcmState = usePartVisualState('maz-mechatronic-tcm');

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (isPlaying) phaseRef.current += dt * speed * 3.0;
    if (tcRef.current) tcRef.current.rotation.x = phaseRef.current;
    if (gearRef.current) gearRef.current.rotation.x = phaseRef.current * 0.85;
  });

  return (
    <group position={[0, 0.18, 0]}>
      {/* Cutaway Aluminum 6-Speed SkyActiv-Drive Case */}
      <mesh position={[0.1, 0.12, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.75, 2.0, 1.48]} />
        <meshStandardMaterial
          color="#cbd5e1"
          metalness={0.58}
          roughness={0.36}
          bumpMap={textures?.castAluminum}
          bumpScale={0.014}
          transparent={cutawayMode}
          opacity={cutawayMode ? 0.16 : 0.94}
          depthWrite={!cutawayMode}
        />
        <Edges color={edgeColor} threshold={20} />
      </mesh>

      {/* 1. Compact 89% Full-Range Lock-Up Torque Converter */}
      <SelectablePart
        partId="maz-lockup-tc"
        explodedOffset={PARTS_MAP['maz-lockup-tc'].explodedOffset}
      >
        <mesh ref={tcRef} position={[-1.65, 0.22, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.66, 0.66, 0.44, 32]} />
          <meshStandardMaterial
            color="#0284c7"
            metalness={0.72}
            roughness={0.26}
            emissive={tcState.emissive}
            emissiveIntensity={tcState.emissiveIntensity}
          />
          <Edges color={edgeColor} threshold={22} />
        </mesh>
      </SelectablePart>

      {/* 2. 6-Speed Planetary Gearset Stack */}
      <SelectablePart
        partId="maz-planetary-6at"
        explodedOffset={PARTS_MAP['maz-planetary-6at'].explodedOffset}
      >
        <group ref={gearRef} position={[0.2, 0.22, 0]}>
          {[-0.65, 0, 0.65].map((x, idx) => (
            <mesh key={idx} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.52 - idx * 0.04, 0.52 - idx * 0.04, 0.36, 28]} />
              <meshStandardMaterial
                color={idx === 1 ? '#f59e0b' : '#174e67'}
                metalness={0.8}
                roughness={0.24}
                emissive={gearState.emissive}
                emissiveIntensity={gearState.emissiveIntensity}
              />
              <Edges color={edgeColor} threshold={22} />
            </mesh>
          ))}
        </group>
      </SelectablePart>

      {/* 3. Internal Mechatronic TCM & Blue Mazda ATF FZ Sump */}
      <SelectablePart
        partId="maz-mechatronic-tcm"
        explodedOffset={PARTS_MAP['maz-mechatronic-tcm'].explodedOffset}
      >
        <mesh position={[0.25, -0.78, 0]} castShadow>
          <boxGeometry args={[2.1, 0.3, 1.05]} />
          <meshStandardMaterial
            color="#0ea5e9"
            metalness={0.55}
            roughness={0.32}
            emissive={tcmState.emissive}
            emissiveIntensity={tcmState.emissiveIntensity}
          />
          <Edges color={edgeColor} threshold={20} />
        </mesh>
      </SelectablePart>
    </group>
  );
}
