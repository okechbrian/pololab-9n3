'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { prado4wdTransferModule } from '@/data/modules/prado4wdTransfer';
import { usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';
import { useStudioTextures } from '../proceduralTextures';

const CHAIN_LINKS = 28;

const PARTS_MAP = Object.fromEntries(
  prado4wdTransferModule.parts.map((part) => [part.id, part])
);

export default function PradoTransferCaseAssembly() {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const cutawayMode = usePoloStore((s) => s.cutawayMode);
  const theme = usePoloStore((s) => s.theme);
  const edgeColor = theme === 'light' ? '#1e293b' : '#38bdf8';
  const textures = useStudioTextures();

  const phaseRef = useRef(0);
  const planetCarrierRef = useRef<THREE.Group>(null);
  const centerDiffRef = useRef<THREE.Group>(null);
  const rearShaftRef = useRef<THREE.Group>(null);
  const frontShaftRef = useRef<THREE.Group>(null);
  const chainRefs = useRef<(THREE.Mesh | null)[]>([]);

  const lowState = usePartVisualState('tcase-low-planetary');
  const diffState = usePartVisualState('tcase-center-diff');
  const chainState = usePartVisualState('tcase-morse-chain');
  const shaftState = usePartVisualState('tcase-propshafts');

  const chainCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0.55, 0.56, 0.0),
        new THREE.Vector3(0.55, 0.35, 0.32),
        new THREE.Vector3(0.55, -0.35, 0.92),
        new THREE.Vector3(0.55, -0.68, 0.72),
        new THREE.Vector3(0.55, -0.45, 0.38),
        new THREE.Vector3(0.55, 0.2, -0.25),
      ],
      true
    );
  }, []);

  const pt = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (isPlaying) {
      phaseRef.current += dt * speed * 2.4;
    }
    const t = phaseRef.current;

    if (planetCarrierRef.current) planetCarrierRef.current.rotation.x = t * 0.65;
    if (centerDiffRef.current) centerDiffRef.current.rotation.x = t * 0.65;
    if (rearShaftRef.current) rearShaftRef.current.rotation.x = t * 0.65;
    if (frontShaftRef.current) frontShaftRef.current.rotation.x = t * 0.65;

    for (let i = 0; i < CHAIN_LINKS; i++) {
      const link = chainRefs.current[i];
      if (!link) continue;
      const u = (((i / CHAIN_LINKS) + t * 0.08) % 1 + 1) % 1;
      chainCurve.getPointAt(u, pt);
      link.position.copy(pt);
    }
  });

  return (
    <group position={[0, 0.15, 0]}>
      {/* Cutaway Heavy-Duty Transfer Case Housing */}
      <mesh position={[0, 0.05, 0.28]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 2.05, 1.95]} />
        <meshStandardMaterial
          color="#cbd5e1"
          metalness={0.55}
          roughness={0.36}
          bumpMap={textures?.castAluminum}
          bumpScale={0.015}
          transparent={cutawayMode}
          opacity={cutawayMode ? 0.15 : 0.94}
          depthWrite={!cutawayMode}
        />
        <Edges color={edgeColor} threshold={20} />
      </mesh>

      {/* 1. 2.56:1 Low-Range (L4) Planetary Gearset */}
      <SelectablePart
        partId="tcase-low-planetary"
        explodedOffset={PARTS_MAP['tcase-low-planetary'].explodedOffset}
      >
        <group ref={planetCarrierRef} position={[-1.08, 0.25, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.58, 0.58, 0.42, 28]} />
            <meshStandardMaterial
              color="#174e67"
              metalness={0.78}
              roughness={0.26}
              emissive={lowState.emissive}
              emissiveIntensity={lowState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
          {[0, 1, 2, 3].map((i) => {
            const a = (i / 4) * Math.PI * 2;
            return (
              <mesh
                key={i}
                position={[0, Math.cos(a) * 0.34, Math.sin(a) * 0.34]}
                rotation={[0, 0, Math.PI / 2]}
              >
                <cylinderGeometry args={[0.14, 0.14, 0.48, 16]} />
                <meshStandardMaterial color="#f59e0b" metalness={0.85} roughness={0.2} />
              </mesh>
            );
          })}
        </group>
      </SelectablePart>

      {/* 2. Torsen Center Differential & Electric Lock Actuator */}
      <SelectablePart
        partId="tcase-center-diff"
        explodedOffset={PARTS_MAP['tcase-center-diff'].explodedOffset}
      >
        <group ref={centerDiffRef} position={[0.05, 0.25, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.48, 0.48, 0.68, 28]} />
            <meshStandardMaterial
              color="#0f766e"
              metalness={0.76}
              roughness={0.26}
              emissive={diffState.emissive}
              emissiveIntensity={diffState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
        </group>
        {/* Electric Center Diff Lock Actuator Box */}
        <mesh position={[0.05, 0.92, -0.35]} castShadow>
          <boxGeometry args={[0.48, 0.32, 0.42]} />
          <meshStandardMaterial color="#b83b28" roughness={0.38} />
          <Edges color={edgeColor} threshold={20} />
        </mesh>
      </SelectablePart>

      {/* 3. Heavy Morse Silent Front-Output Drive Chain */}
      <SelectablePart
        partId="tcase-morse-chain"
        explodedOffset={PARTS_MAP['tcase-morse-chain'].explodedOffset}
      >
        {/* Upper & Lower Sprockets */}
        <mesh position={[0.55, 0.25, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.32, 0.32, 0.22, 22]} />
          <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.24} />
          <Edges color={edgeColor} threshold={24} />
        </mesh>
        <mesh position={[0.55, -0.45, 0.72]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.3, 0.22, 22]} />
          <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.24} />
          <Edges color={edgeColor} threshold={24} />
        </mesh>

        {Array.from({ length: CHAIN_LINKS }).map((_, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              chainRefs.current[idx] = el;
            }}
          >
            <boxGeometry args={[0.18, 0.065, 0.085]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#f59e0b' : '#334155'}
              metalness={0.82}
              roughness={0.26}
              emissive={chainState.emissive}
              emissiveIntensity={chainState.emissiveIntensity}
            />
          </mesh>
        ))}
      </SelectablePart>

      {/* 4. Front & Rear Propeller Shafts + Greaseable U-Joints */}
      <SelectablePart
        partId="tcase-propshafts"
        explodedOffset={PARTS_MAP['tcase-propshafts'].explodedOffset}
      >
        {/* Rear Propshaft (+X) */}
        <group ref={rearShaftRef} position={[1.55, 0.25, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.11, 0.11, 1.55, 22]} />
            <meshStandardMaterial
              color="#334155"
              metalness={0.82}
              roughness={0.28}
              bumpMap={textures?.brushedSteel}
              bumpScale={0.01}
              emissive={shaftState.emissive}
              emissiveIntensity={shaftState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={24} />
          </mesh>
          {/* U-Joint Yoke */}
          <mesh position={[-0.65, 0, 0]}>
            <boxGeometry args={[0.24, 0.34, 0.34]} />
            <meshStandardMaterial color="#0284c7" metalness={0.75} roughness={0.28} />
          </mesh>
        </group>

        {/* Offset Front Propshaft (-X) */}
        <group ref={frontShaftRef} position={[-0.65, -0.45, 0.72]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.095, 0.095, 2.2, 20]} />
            <meshStandardMaterial
              color="#475569"
              metalness={0.82}
              roughness={0.28}
              emissive={shaftState.emissive}
              emissiveIntensity={shaftState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={24} />
          </mesh>
          <mesh position={[0.92, 0, 0]}>
            <boxGeometry args={[0.22, 0.3, 0.3]} />
            <meshStandardMaterial color="#0284c7" metalness={0.75} roughness={0.28} />
          </mesh>
        </group>
      </SelectablePart>
    </group>
  );
}
