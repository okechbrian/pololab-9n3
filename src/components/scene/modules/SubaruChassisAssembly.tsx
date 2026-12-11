'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { subaruRhdChassisModule } from '@/data/modules/subaruRhdChassis';
import { usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';

const PARTS_MAP = Object.fromEntries(
  subaruRhdChassisModule.parts.map((part) => [part.id, part])
);

export default function SubaruChassisAssembly() {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const theme = usePoloStore((s) => s.theme);
  const edgeColor = theme === 'light' ? '#1e293b' : '#38bdf8';

  const phaseRef = useRef(0);
  const wheelRef = useRef<THREE.Group>(null);
  const leftHubRef = useRef<THREE.Group>(null);
  const rightHubRef = useRef<THREE.Group>(null);

  const rackState = usePartVisualState('sub-rhd-rack');
  const bushState = usePartVisualState('sub-lca-bush');
  const hubState = usePartVisualState('sub-awd-hubs');

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (isPlaying) phaseRef.current += dt * speed * 1.4;
    const steer = Math.sin(phaseRef.current) * 0.25;
    if (wheelRef.current) wheelRef.current.rotation.z = -steer * 3.0;
    if (leftHubRef.current) leftHubRef.current.rotation.y = steer;
    if (rightHubRef.current) rightHubRef.current.rotation.y = steer;
  });

  return (
    <group position={[0, 0.15, 0]}>
      {/* Front Subaru Cradle */}
      <mesh position={[0, -0.52, 0.1]} castShadow>
        <boxGeometry args={[2.1, 0.14, 0.96]} />
        <meshStandardMaterial color="#334155" metalness={0.72} roughness={0.42} />
        <Edges color={edgeColor} threshold={22} />
      </mesh>

      {/* 1. RHD Quick-Ratio Rack & Column (+X Driver Right) */}
      <SelectablePart
        partId="sub-rhd-rack"
        explodedOffset={PARTS_MAP['sub-rhd-rack'].explodedOffset}
      >
        <mesh position={[0, -0.18, 0.56]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.1, 0.1, 2.05, 22]} />
          <meshStandardMaterial
            color="#64748b"
            metalness={0.78}
            roughness={0.3}
            emissive={rackState.emissive}
            emissiveIntensity={rackState.emissiveIntensity}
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
              <meshStandardMaterial color="#0284c7" transparent opacity={0.58} />
            </mesh>
          </group>
        </group>
      </SelectablePart>

      {/* 2. Lower Control Arms & Vertical Hockey-Puck Rear Compliance Bushes */}
      <SelectablePart
        partId="sub-lca-bush"
        explodedOffset={PARTS_MAP['sub-lca-bush'].explodedOffset}
      >
        {([-1, 1] as const).map((side) => (
          <group key={side} position={[side * 1.15, -0.48, 0.08]}>
            <mesh castShadow>
              <boxGeometry args={[1.25, 0.1, 0.44]} />
              <meshStandardMaterial
                color="#475569"
                metalness={0.74}
                roughness={0.36}
                emissive={bushState.emissive}
                emissiveIntensity={bushState.emissiveIntensity}
              />
              <Edges color={edgeColor} threshold={20} />
            </mesh>
            {/* Large Vertical Compliance Bush (Amber UG Wear Point) */}
            <mesh position={[-side * 0.42, 0, 0.24]} castShadow>
              <cylinderGeometry args={[0.16, 0.16, 0.2, 22]} />
              <meshStandardMaterial
                color="#f59e0b"
                roughness={0.45}
                emissive={bushState.emissive}
                emissiveIntensity={bushState.emissiveIntensity}
              />
              <Edges color={edgeColor} threshold={22} />
            </mesh>
          </group>
        ))}
      </SelectablePart>

      {/* 3. High-Travel Struts & Bolt-In 5x100 AWD Hubs */}
      <SelectablePart
        partId="sub-awd-hubs"
        explodedOffset={PARTS_MAP['sub-awd-hubs'].explodedOffset}
      >
        {([-1, 1] as const).map((side) => (
          <group key={side} position={[side * 1.82, 0, 0]}>
            <mesh position={[0, 0.58, 0]} castShadow>
              <cylinderGeometry args={[0.1, 0.1, 1.72, 20]} />
              <meshStandardMaterial
                color="#0284c7"
                metalness={0.62}
                roughness={0.32}
                emissive={hubState.emissive}
                emissiveIntensity={hubState.emissiveIntensity}
              />
              <Edges color={edgeColor} threshold={22} />
            </mesh>
            <group ref={side === -1 ? leftHubRef : rightHubRef} position={[0, -0.28, 0]}>
              <mesh position={[side * 0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.44, 0.44, 0.1, 32]} />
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
