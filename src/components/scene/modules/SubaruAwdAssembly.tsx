'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { subaruSymmetricalAwdModule } from '@/data/modules/subaruSymmetricalAwd';
import { usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';
import { useStudioTextures } from '../proceduralTextures';

const PARTS_MAP = Object.fromEntries(
  subaruSymmetricalAwdModule.parts.map((part) => [part.id, part])
);

export default function SubaruAwdAssembly() {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const cutawayMode = usePoloStore((s) => s.cutawayMode);
  const theme = usePoloStore((s) => s.theme);
  const edgeColor = theme === 'light' ? '#1e293b' : '#38bdf8';
  const textures = useStudioTextures();

  const phaseRef = useRef(0);
  const priRef = useRef<THREE.Mesh>(null);
  const secRef = useRef<THREE.Mesh>(null);
  const rearRef = useRef<THREE.Mesh>(null);
  const frontAxleRef = useRef<THREE.Mesh>(null);

  const cvtState = usePartVisualState('sub-lineartronic-chain');
  const axleState = usePartVisualState('sub-front-equal-axles');
  const clutchState = usePartVisualState('sub-center-transfer');
  const rearState = usePartVisualState('sub-rear-propshaft');

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (isPlaying) phaseRef.current += dt * speed * 2.8;
    const t = phaseRef.current;
    if (priRef.current) priRef.current.rotation.z = -t;
    if (secRef.current) secRef.current.rotation.z = -t * 1.15;
    if (rearRef.current) rearRef.current.rotation.x = t;
    if (frontAxleRef.current) frontAxleRef.current.rotation.z = t;
  });

  return (
    <group position={[0, 0.15, 0]}>
      {/* Cutaway Longitudinal Lineartronic AWD Case */}
      <mesh position={[-0.1, 0.15, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 1.55, 1.38]} />
        <meshStandardMaterial
          color="#cbd5e1"
          metalness={0.55}
          roughness={0.36}
          bumpMap={textures?.castAluminum}
          bumpScale={0.014}
          transparent={cutawayMode}
          opacity={cutawayMode ? 0.16 : 0.94}
          depthWrite={!cutawayMode}
        />
        <Edges color={edgeColor} threshold={20} />
      </mesh>

      {/* 1. Lineartronic Pull-Chain CVT Pulleys */}
      <SelectablePart
        partId="sub-lineartronic-chain"
        explodedOffset={PARTS_MAP['sub-lineartronic-chain'].explodedOffset}
      >
        <mesh ref={priRef} position={[-0.85, 0.35, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.46, 0.46, 0.42, 26]} />
          <meshStandardMaterial
            color="#174e67"
            metalness={0.78}
            roughness={0.24}
            emissive={cvtState.emissive}
            emissiveIntensity={cvtState.emissiveIntensity}
          />
          <Edges color={edgeColor} threshold={22} />
        </mesh>
        <mesh ref={secRef} position={[0.12, -0.05, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.42, 0.42, 0.42, 26]} />
          <meshStandardMaterial
            color="#0f766e"
            metalness={0.78}
            roughness={0.24}
            emissive={cvtState.emissive}
            emissiveIntensity={cvtState.emissiveIntensity}
          />
          <Edges color={edgeColor} threshold={22} />
        </mesh>
      </SelectablePart>

      {/* 2. Symmetrical Equal-Length Front Differential & Half-Shafts */}
      <SelectablePart
        partId="sub-front-equal-axles"
        explodedOffset={PARTS_MAP['sub-front-equal-axles'].explodedOffset}
      >
        <mesh position={[-1.42, -0.15, 0]} castShadow>
          <sphereGeometry args={[0.34, 20, 20]} />
          <meshStandardMaterial
            color="#f59e0b"
            metalness={0.75}
            roughness={0.28}
            emissive={axleState.emissive}
            emissiveIntensity={axleState.emissiveIntensity}
          />
        </mesh>
        {/* Perfectly Symmetrical Equal-Length Left & Right CV Axles */}
        <mesh ref={frontAxleRef} position={[-1.42, -0.15, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.07, 3.45, 18]} />
          <meshStandardMaterial
            color="#0284c7"
            metalness={0.82}
            roughness={0.22}
            emissive={axleState.emissive}
            emissiveIntensity={axleState.emissiveIntensity}
          />
          <Edges color={edgeColor} threshold={24} />
        </mesh>
      </SelectablePart>

      {/* 3. Active Torque Split (ATS) Multi-Plate AWD Transfer Clutch */}
      <SelectablePart
        partId="sub-center-transfer"
        explodedOffset={PARTS_MAP['sub-center-transfer'].explodedOffset}
      >
        <mesh position={[0.98, 0.15, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.42, 0.42, 0.56, 24]} />
          <meshStandardMaterial
            color="#b83b28"
            metalness={0.7}
            roughness={0.3}
            emissive={clutchState.emissive}
            emissiveIntensity={clutchState.emissiveIntensity}
          />
          <Edges color={edgeColor} threshold={22} />
        </mesh>
      </SelectablePart>

      {/* 4. Centerline Rear Propeller Shaft & Rear Differential */}
      <SelectablePart
        partId="sub-rear-propshaft"
        explodedOffset={PARTS_MAP['sub-rear-propshaft'].explodedOffset}
      >
        <mesh ref={rearRef} position={[2.05, 0.15, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.09, 0.09, 1.55, 20]} />
          <meshStandardMaterial
            color="#334155"
            metalness={0.84}
            roughness={0.26}
            emissive={rearState.emissive}
            emissiveIntensity={rearState.emissiveIntensity}
          />
          <Edges color={edgeColor} threshold={24} />
        </mesh>
        <mesh position={[2.82, 0.15, 0]} castShadow>
          <sphereGeometry args={[0.28, 20, 20]} />
          <meshStandardMaterial color="#174e67" metalness={0.75} roughness={0.3} />
        </mesh>
      </SelectablePart>
    </group>
  );
}
