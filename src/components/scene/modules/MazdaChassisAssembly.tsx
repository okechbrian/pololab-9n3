'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { mazdaRhdChassisModule } from '@/data/modules/mazdaRhdChassis';
import { usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';

const PARTS_MAP = Object.fromEntries(
  mazdaRhdChassisModule.parts.map((part) => [part.id, part])
);

export default function MazdaChassisAssembly() {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const theme = usePoloStore((s) => s.theme);
  const edgeColor = theme === 'light' ? '#1e293b' : '#38bdf8';

  const phaseRef = useRef(0);
  const wheelRef = useRef<THREE.Group>(null);
  const leftHubRef = useRef<THREE.Group>(null);
  const rightHubRef = useRef<THREE.Group>(null);

  const epsState = usePartVisualState('maz-rhd-eps');
  const battState = usePartVisualState('maz-ieloop-battery');
  const suspState = usePartVisualState('maz-front-suspension');

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (isPlaying) phaseRef.current += dt * speed * 1.4;
    const steer = Math.sin(phaseRef.current) * 0.26;
    if (wheelRef.current) wheelRef.current.rotation.z = -steer * 3.0;
    if (leftHubRef.current) leftHubRef.current.rotation.y = steer;
    if (rightHubRef.current) rightHubRef.current.rotation.y = steer;
  });

  return (
    <group position={[0, 0.15, 0]}>
      {/* SkyActiv Front Subframe */}
      <mesh position={[0, -0.52, 0.1]} castShadow>
        <boxGeometry args={[2.1, 0.14, 0.94]} />
        <meshStandardMaterial color="#334155" metalness={0.72} roughness={0.42} />
        <Edges color={edgeColor} threshold={22} />
      </mesh>

      {/* 1. RHD Electric Power Steering (+X Driver Right) */}
      <SelectablePart
        partId="maz-rhd-eps"
        explodedOffset={PARTS_MAP['maz-rhd-eps'].explodedOffset}
      >
        <mesh position={[0, -0.18, 0.56]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.1, 0.1, 2.05, 22]} />
          <meshStandardMaterial
            color="#94a3b8"
            metalness={0.78}
            roughness={0.3}
            emissive={epsState.emissive}
            emissiveIntensity={epsState.emissiveIntensity}
          />
          <Edges color={edgeColor} threshold={22} />
        </mesh>
        <group position={[0.56, 0.68, 0.98]} rotation={[0.68, 0, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.075, 0.075, 1.55, 20]} />
            <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.28} />
          </mesh>
          <group ref={wheelRef} position={[0, 0.85, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <mesh>
              <torusGeometry args={[0.48, 0.045, 14, 36]} />
              <meshStandardMaterial color="#b83b28" transparent opacity={0.6} />
            </mesh>
          </group>
        </group>
      </SelectablePart>

      {/* 2. Q-85 EFB Start-Stop Battery & i-ELOOP Capacitor (Front-Left Engine Bay) */}
      <SelectablePart
        partId="maz-ieloop-battery"
        explodedOffset={PARTS_MAP['maz-ieloop-battery'].explodedOffset}
      >
        <group position={[-1.42, 0.62, -0.55]}>
          <mesh castShadow>
            <boxGeometry args={[0.62, 0.48, 0.44]} />
            <meshStandardMaterial
              color="#1e293b"
              roughness={0.45}
              emissive={battState.emissive}
              emissiveIntensity={battState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={20} />
          </mesh>
          {/* Q-85 EFB Top Cap Accent */}
          <mesh position={[0, 0.26, 0]}>
            <boxGeometry args={[0.58, 0.06, 0.4]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.35} />
          </mesh>
        </group>
      </SelectablePart>

      {/* 3. Front Struts, Control Arms & 5x114.3 Hubs */}
      <SelectablePart
        partId="maz-front-suspension"
        explodedOffset={PARTS_MAP['maz-front-suspension'].explodedOffset}
      >
        {([-1, 1] as const).map((side) => (
          <group key={side} position={[side * 1.82, 0, 0]}>
            <mesh position={[0, 0.58, 0]} castShadow>
              <cylinderGeometry args={[0.095, 0.095, 1.72, 20]} />
              <meshStandardMaterial
                color="#174e67"
                metalness={0.64}
                roughness={0.32}
                emissive={suspState.emissive}
                emissiveIntensity={suspState.emissiveIntensity}
              />
              <Edges color={edgeColor} threshold={22} />
            </mesh>
            <group ref={side === -1 ? leftHubRef : rightHubRef} position={[0, -0.28, 0]}>
              <mesh position={[side * 0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.45, 0.45, 0.1, 32]} />
                <meshStandardMaterial color="#cbd5e1" metalness={0.86} roughness={0.22} />
                <Edges color={edgeColor} threshold={24} />
              </mesh>
              <mesh position={[side * 0.2, 0.12, -0.26]} castShadow>
                <boxGeometry args={[0.16, 0.28, 0.22]} />
                <meshStandardMaterial color="#b83b28" roughness={0.35} />
              </mesh>
            </group>
          </group>
        ))}
      </SelectablePart>
    </group>
  );
}
