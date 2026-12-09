'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { pradoDoubleWishboneModule } from '@/data/modules/pradoDoubleWishbone';
import { usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';
import { useStudioTextures } from '../proceduralTextures';

const PARTS_MAP = Object.fromEntries(
  pradoDoubleWishboneModule.parts.map((part) => [part.id, part])
);

function createHeavySpringGeo() {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 88; i++) {
    const t = i / 88;
    const angle = t * 6.5 * Math.PI * 2;
    pts.push(
      new THREE.Vector3(
        Math.cos(angle) * 0.21,
        (t - 0.5) * 0.88,
        Math.sin(angle) * 0.21
      )
    );
  }
  return new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(pts),
    90,
    0.038,
    10,
    false
  );
}

export default function PradoDoubleWishboneAssembly() {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const theme = usePoloStore((s) => s.theme);
  const edgeColor = theme === 'light' ? '#1e293b' : '#38bdf8';
  const textures = useStudioTextures();

  const springGeo = useMemo(() => createHeavySpringGeo(), []);
  const phaseRef = useRef(0);

  const steerWheelRef = useRef<THREE.Group>(null);
  const rackShaftRef = useRef<THREE.Mesh>(null);
  const leftHubRef = useRef<THREE.Group>(null);
  const rightHubRef = useRef<THREE.Group>(null);
  const leftSpringRef = useRef<THREE.Mesh>(null);
  const rightSpringRef = useRef<THREE.Mesh>(null);

  const ucaState = usePartVisualState('dw-upper-arm');
  const lcaState = usePartVisualState('dw-lower-arm-bj');
  const shockState = usePartVisualState('dw-coilover-shock');
  const rackState = usePartVisualState('dw-rhd-rack');

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (isPlaying) {
      phaseRef.current += dt * speed * 1.35;
    }
    const steer = Math.sin(phaseRef.current) * 0.26;
    const bumpL = Math.sin(phaseRef.current * 1.5) * 0.06;
    const bumpR = Math.sin(phaseRef.current * 1.5 + 1.2) * 0.06;

    if (steerWheelRef.current) steerWheelRef.current.rotation.z = -steer * 3.0;
    if (rackShaftRef.current) rackShaftRef.current.position.x = -steer * 0.42;
    if (leftHubRef.current) {
      leftHubRef.current.rotation.y = steer;
      leftHubRef.current.position.y = 0.05 + bumpL;
    }
    if (rightHubRef.current) {
      rightHubRef.current.rotation.y = steer;
      rightHubRef.current.position.y = 0.05 + bumpR;
    }
    if (leftSpringRef.current) leftSpringRef.current.scale.y = 1 - bumpL * 1.4;
    if (rightSpringRef.current) rightSpringRef.current.scale.y = 1 - bumpR * 1.4;
  });

  return (
    <group position={[0, 0.15, 0]}>
      {/* Heavy Ladder-Frame Front Crossmember */}
      <mesh position={[0, -0.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.65, 0.42, 1.05]} />
        <meshStandardMaterial
          color="#1e293b"
          metalness={0.72}
          roughness={0.44}
          bumpMap={textures?.stampedSteel}
          bumpScale={0.014}
        />
        <Edges color={edgeColor} threshold={22} />
      </mesh>

      {/* 1. Upper Control Arms (UCA) & Upper Ball Joints */}
      <SelectablePart
        partId="dw-upper-arm"
        explodedOffset={PARTS_MAP['dw-upper-arm'].explodedOffset}
      >
        {([-1, 1] as const).map((side) => (
          <group key={side} position={[side * 1.18, 0.72, 0]}>
            <mesh rotation={[0, 0, side * -0.08]} castShadow>
              <boxGeometry args={[1.05, 0.1, 0.46]} />
              <meshStandardMaterial
                color="#0f766e"
                metalness={0.72}
                roughness={0.32}
                emissive={ucaState.emissive}
                emissiveIntensity={ucaState.emissiveIntensity}
              />
              <Edges color={edgeColor} threshold={20} />
            </mesh>
            {/* Upper Ball Joint */}
            <mesh position={[side * 0.52, -0.08, 0]}>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.22} />
            </mesh>
          </group>
        ))}
      </SelectablePart>

      {/* 2. Lower Control Arms (LCA) & Load-Bearing Lower Ball Joints */}
      <SelectablePart
        partId="dw-lower-arm-bj"
        explodedOffset={PARTS_MAP['dw-lower-arm-bj'].explodedOffset}
      >
        {([-1, 1] as const).map((side) => (
          <group key={side} position={[side * 1.18, -0.45, 0]}>
            <mesh castShadow>
              <boxGeometry args={[1.25, 0.13, 0.54]} />
              <meshStandardMaterial
                color="#475569"
                metalness={0.76}
                roughness={0.35}
                emissive={lcaState.emissive}
                emissiveIntensity={lcaState.emissiveIntensity}
              />
              <Edges color={edgeColor} threshold={20} />
            </mesh>
            {/* Load-Bearing Lower Ball Joint (Amber Safety Highlight) */}
            <mesh position={[side * 0.58, 0.1, 0]} castShadow>
              <sphereGeometry args={[0.13, 18, 18]} />
              <meshStandardMaterial
                color="#f59e0b"
                metalness={0.75}
                roughness={0.25}
                emissive={lcaState.emissive}
                emissiveIntensity={lcaState.emissiveIntensity}
              />
              <Edges color={edgeColor} threshold={22} />
            </mesh>
          </group>
        ))}
      </SelectablePart>

      {/* 3. Heavy-Duty Coil-Over Shocks & 6x139.7 Ventilated Brakes */}
      <SelectablePart
        partId="dw-coilover-shock"
        explodedOffset={PARTS_MAP['dw-coilover-shock'].explodedOffset}
      >
        {([-1, 1] as const).map((side) => (
          <group key={side}>
            {/* Coil-Over Mounted Between Frame Tower and Lower Wishbone */}
            <group position={[side * 1.28, 0.35, 0]} rotation={[0, 0, side * 0.16]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.095, 0.095, 1.38, 20]} />
                <meshStandardMaterial
                  color="#f59e0b"
                  metalness={0.62}
                  roughness={0.32}
                  emissive={shockState.emissive}
                  emissiveIntensity={shockState.emissiveIntensity}
                />
              </mesh>
              <mesh
                ref={side === -1 ? leftSpringRef : rightSpringRef}
                geometry={springGeo}
                position={[0, 0.12, 0]}
                castShadow
              >
                <meshStandardMaterial color="#174e67" metalness={0.58} roughness={0.32} />
              </mesh>
            </group>

            {/* Tall Steering Knuckle & 6x139.7 Heavy Brake Rotor */}
            <group
              ref={side === -1 ? leftHubRef : rightHubRef}
              position={[side * 1.85, 0.05, 0]}
            >
              {/* Tall Forged Spindle */}
              <mesh castShadow>
                <boxGeometry args={[0.18, 1.25, 0.24]} />
                <meshStandardMaterial color="#334155" metalness={0.78} roughness={0.35} />
                <Edges color={edgeColor} threshold={22} />
              </mesh>
              {/* 6-Lug Heavy Rotor */}
              <mesh
                position={[side * 0.22, -0.05, 0]}
                rotation={[0, 0, Math.PI / 2]}
                castShadow
              >
                <cylinderGeometry args={[0.48, 0.48, 0.11, 32]} />
                <meshStandardMaterial
                  color="#cbd5e1"
                  metalness={0.86}
                  roughness={0.22}
                />
                <Edges color={edgeColor} threshold={24} />
              </mesh>
              {/* 4-Piston Heavy Caliper */}
              <mesh position={[side * 0.22, 0.12, -0.3]} castShadow>
                <boxGeometry args={[0.18, 0.34, 0.24]} />
                <meshStandardMaterial color="#b83b28" metalness={0.55} roughness={0.34} />
                <Edges color={edgeColor} threshold={20} />
              </mesh>
            </group>
          </group>
        ))}
      </SelectablePart>

      {/* 4. RHD Heavy-Duty Hydraulic Steering Rack & Column (+X Driver Right) */}
      <SelectablePart
        partId="dw-rhd-rack"
        explodedOffset={PARTS_MAP['dw-rhd-rack'].explodedOffset}
      >
        <group position={[0, -0.18, 0.62]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.115, 0.115, 1.98, 24]} />
            <meshStandardMaterial
              color="#64748b"
              metalness={0.76}
              roughness={0.32}
              emissive={rackState.emissive}
              emissiveIntensity={rackState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
          <mesh ref={rackShaftRef} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.052, 0.052, 3.45, 16]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.16} />
          </mesh>
        </group>

        {/* RHD Steering Column & Ghost 4x4 Wheel on Driver's RIGHT (+X) */}
        <group position={[0.56, 0.68, 1.02]} rotation={[0.68, 0, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.075, 0.075, 1.55, 20]} />
            <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.28} />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
          <group ref={steerWheelRef} position={[0, 0.85, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <mesh>
              <torusGeometry args={[0.5, 0.048, 14, 36]} />
              <meshStandardMaterial
                color="#174e67"
                transparent
                opacity={0.58}
                roughness={0.4}
              />
            </mesh>
            <mesh>
              <cylinderGeometry args={[0.12, 0.12, 0.07, 20]} />
              <meshStandardMaterial color="#1e293b" transparent opacity={0.7} />
            </mesh>
          </group>
        </group>
      </SelectablePart>
    </group>
  );
}
