'use client';

import { useMemo, useRef } from 'react';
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
  const subaruPlugSim = usePoloStore((s) => s.subaruPlugSim);
  const rightTab = usePoloStore((s) => s.rightTab);
  const edgeColor = theme === 'light' ? '#1e293b' : '#38bdf8';
  const textures = useStudioTextures();

  const phaseRef = useRef(0);
  const priRef = useRef<THREE.Mesh>(null);
  const secRef = useRef<THREE.Mesh>(null);
  const rearRef = useRef<THREE.Mesh>(null);
  const frontAxleRef = useRef<THREE.Mesh>(null);
  const t70PlugRef = useRef<THREE.Group>(null);
  const t70RingRef = useRef<THREE.Mesh>(null);
  const cvt8mmPlugRef = useRef<THREE.Group>(null);
  const drainDropsRef = useRef<THREE.InstancedMesh>(null);
  const sideFillDropsRef = useRef<THREE.InstancedMesh>(null);
  const simTimeRef = useRef(0);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const cvtState = usePartVisualState('sub-lineartronic-chain');
  const axleState = usePartVisualState('sub-front-equal-axles');
  const clutchState = usePartVisualState('sub-center-transfer');
  const rearState = usePartVisualState('sub-rear-propshaft');

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    simTimeRef.current += dt;
    if (isPlaying) phaseRef.current += dt * speed * 2.8;
    const t = phaseRef.current;
    if (priRef.current) priRef.current.rotation.z = -t;
    if (secRef.current) secRef.current.rotation.z = -t * 1.15;
    if (rearRef.current) rearRef.current.rotation.x = t;
    if (frontAxleRef.current) frontAxleRef.current.rotation.z = t;

    // Pulse red NEVER-DRAIN Torx T70 Front Diff danger ring
    if (t70RingRef.current) {
      const mat = t70RingRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity =
        subaruPlugSim.activeDrainPlug === 'diff-t70' || rightTab === 'service'
          ? 0.45 + 0.45 * Math.sin(simTimeRef.current * 5.5)
          : 0.15;
    }
    if (t70PlugRef.current) {
      const ty = subaruPlugSim.activeDrainPlug === 'diff-t70' ? -1.16 : -0.66;
      t70PlugRef.current.position.y = THREE.MathUtils.lerp(
        t70PlugRef.current.position.y,
        ty,
        Math.min(1, dt * 8),
      );
    }
    if (cvt8mmPlugRef.current) {
      const ty = subaruPlugSim.activeDrainPlug === 'cvt-8mm' ? -1.16 : -0.66;
      cvt8mmPlugRef.current.position.y = THREE.MathUtils.lerp(
        cvt8mmPlugRef.current.position.y,
        ty,
        Math.min(1, dt * 8),
      );
    }

    // Drain droplets from whichever plug is opened (Front Diff T70 vs CVT 8mm)
    if (drainDropsRef.current) {
      const active = subaruPlugSim.activeDrainPlug;
      const drainX = active === 'diff-t70' ? -1.42 : 0.18;
      for (let i = 0; i < 10; i++) {
        if (active === 'none') {
          dummy.position.set(0, -10, 0);
          dummy.scale.setScalar(0.001);
        } else {
          const u = (i / 10 + simTimeRef.current * 1.35) % 1;
          dummy.position.set(drainX, -0.7 - u * 0.72, 0.25);
          dummy.scale.set(1.1, 1.35, 1.1);
        }
        dummy.updateMatrix();
        drainDropsRef.current.setMatrixAt(i, dummy.matrix);
      }
      drainDropsRef.current.instanceMatrix.needsUpdate = true;
    }

    // Side 8mm CVT fill stream
    if (sideFillDropsRef.current) {
      for (let i = 0; i < 8; i++) {
        if (!subaruPlugSim.sideFillOpen) {
          dummy.position.set(0, -10, 0);
          dummy.scale.setScalar(0.001);
        } else {
          const u = (i / 8 + simTimeRef.current * 1.15) % 1;
          dummy.position.set(0.55, -0.05 - u * 0.22, 1.08 - u * 0.42);
          dummy.scale.setScalar(0.9);
        }
        dummy.updateMatrix();
        sideFillDropsRef.current.setMatrixAt(i, dummy.matrix);
      }
      sideFillDropsRef.current.instanceMatrix.needsUpdate = true;
    }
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

      {/* INTERACTIVE 3D SUBARU T70 FRONT DIFF (DANGER!) vs 8mm LINEARTRONIC CVT SUMP */}
      {/* Forward Front Diff 75W-90 Sump Pool */}
      <mesh position={[-1.42, -0.5, 0]}>
        <boxGeometry args={[0.68, 0.22, 1.15]} />
        <meshStandardMaterial
          color="#d97706"
          roughness={0.25}
          transparent
          opacity={subaruPlugSim.activeDrainPlug === 'diff-t70' ? 0.22 : 0.62}
          depthWrite={false}
        />
      </mesh>
      {/* Pulsing RED Warning Ring around Forward Torx T70 Front Diff Plug */}
      <mesh
        ref={t70RingRef}
        position={[-1.42, -0.63, 0.25]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[0.16, 0.025, 10, 22]} />
        <meshStandardMaterial
          color="#ef4444"
          emissive="#dc2626"
          emissiveIntensity={0.45}
        />
      </mesh>
      <group ref={t70PlugRef} position={[-1.42, -0.66, 0.25]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.095, 0.095, 0.055, 12]} />
          <meshStandardMaterial color="#dc2626" metalness={0.65} roughness={0.3} />
          <Edges color={edgeColor} threshold={20} />
        </mesh>
      </group>

      {/* Rear Lineartronic CVT Green CVTF-II Fluid Pool */}
      <mesh position={[0.18, -0.5, 0]}>
        <boxGeometry args={[1.65, 0.22, 1.18]} />
        <meshStandardMaterial
          color={
            subaruPlugSim.selectedFluid === 'red-atf' ? '#f59e0b' : '#10b981'
          }
          roughness={0.22}
          transparent
          opacity={subaruPlugSim.activeDrainPlug === 'cvt-8mm' ? 0.25 : 0.62}
          depthWrite={false}
        />
      </mesh>
      {/* SAFE Emerald Green 8mm Hex CVT Sump Drain Plug */}
      <group ref={cvt8mmPlugRef} position={[0.18, -0.66, 0.25]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.075, 0.075, 0.05, 6]} />
          <meshStandardMaterial
            color="#10b981"
            metalness={0.5}
            roughness={0.3}
            emissive="#059669"
            emissiveIntensity={rightTab === 'service' ? 0.45 : 0.15}
          />
          <Edges color={edgeColor} threshold={20} />
        </mesh>
      </group>

      {/* Cyan 8mm Side CVT Fill Port + Funnel */}
      <group position={[0.55, -0.18, 0.72]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.068, 0.068, 0.12, 6]} />
          <meshStandardMaterial
            color="#0ea5e9"
            metalness={0.5}
            roughness={0.3}
            emissive="#0284c7"
            emissiveIntensity={subaruPlugSim.sideFillOpen ? 0.6 : 0.2}
          />
          <Edges color={edgeColor} threshold={20} />
        </mesh>
        {subaruPlugSim.sideFillOpen && (
          <mesh position={[0, 0.14, 0.28]} rotation={[0.6, 0, 0]}>
            <coneGeometry args={[0.16, 0.24, 16, 1, true]} />
            <meshStandardMaterial
              color="#38bdf8"
              side={THREE.DoubleSide}
              transparent
              opacity={0.72}
            />
            <Edges color={edgeColor} threshold={20} />
          </mesh>
        )}
      </group>

      {/* Drain Stream Particles */}
      <instancedMesh ref={drainDropsRef} args={[undefined, undefined, 10]}>
        <sphereGeometry args={[0.028, 8, 8]} />
        <meshBasicMaterial
          color={
            subaruPlugSim.activeDrainPlug === 'diff-t70'
              ? '#f59e0b'
              : '#10b981'
          }
        />
      </instancedMesh>

      {/* Side Fill Stream Particles */}
      <instancedMesh ref={sideFillDropsRef} args={[undefined, undefined, 8]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshBasicMaterial
          color={
            subaruPlugSim.selectedFluid === 'red-atf' ? '#f59e0b' : '#34d399'
          }
        />
      </instancedMesh>
    </group>
  );
}
