'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { fielderRhdEpsModule } from '@/data/modules/fielderRhdEps';
import { usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';
import { useStudioTextures } from '../proceduralTextures';

const PARTS_MAP = Object.fromEntries(
  fielderRhdEpsModule.parts.map((part) => [part.id, part])
);

function createSpringGeo() {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 88; i++) {
    const t = i / 88;
    const angle = t * 6.5 * Math.PI * 2;
    pts.push(
      new THREE.Vector3(
        Math.cos(angle) * 0.2,
        (t - 0.5) * 0.82,
        Math.sin(angle) * 0.2
      )
    );
  }
  return new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(pts),
    90,
    0.032,
    10,
    false
  );
}

export default function FielderEpsSuspensionAssembly() {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const theme = usePoloStore((s) => s.theme);
  const edgeColor = theme === 'light' ? '#1e293b' : '#38bdf8';
  const textures = useStudioTextures();

  const springGeo = useMemo(() => createSpringGeo(), []);
  const phaseRef = useRef(0);

  const steerWheelRef = useRef<THREE.Group>(null);
  const epsGlowRef = useRef<THREE.Mesh>(null);
  const rackShaftRef = useRef<THREE.Mesh>(null);
  const leftKnuckleRef = useRef<THREE.Group>(null);
  const rightKnuckleRef = useRef<THREE.Group>(null);
  const leftSpringRef = useRef<THREE.Mesh>(null);
  const rightSpringRef = useRef<THREE.Mesh>(null);

  const motorState = usePartVisualState('eps-column-motor');
  const rackState = usePartVisualState('eps-dry-rack');
  const strutState = usePartVisualState('eps-struts');
  const armState = usePartVisualState('eps-control-arm');
  const stabState = usePartVisualState('eps-stabilizer');

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (isPlaying) {
      phaseRef.current += dt * speed * 1.45;
    }
    const steer = Math.sin(phaseRef.current) * 0.28;
    const bumpL = Math.sin(phaseRef.current * 1.7) * 0.05;
    const bumpR = Math.sin(phaseRef.current * 1.7 + 1.1) * 0.05;

    if (steerWheelRef.current) steerWheelRef.current.rotation.z = -steer * 3.1;
    if (rackShaftRef.current) rackShaftRef.current.position.x = -steer * 0.42;
    if (leftKnuckleRef.current) {
      leftKnuckleRef.current.rotation.y = steer;
      leftKnuckleRef.current.position.y = -0.3 + bumpL;
    }
    if (rightKnuckleRef.current) {
      rightKnuckleRef.current.rotation.y = steer;
      rightKnuckleRef.current.position.y = -0.3 + bumpR;
    }
    if (leftSpringRef.current) leftSpringRef.current.scale.y = 1 - bumpL * 1.6;
    if (rightSpringRef.current) rightSpringRef.current.scale.y = 1 - bumpR * 1.6;

    if (epsGlowRef.current) {
      const mat = epsGlowRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.5 + Math.abs(Math.cos(phaseRef.current)) * 1.4;
    }
  });

  return (
    <group position={[0, 0.2, 0]}>
      {/* Front Crossmember Subframe */}
      <mesh position={[0, -0.56, 0.1]} castShadow receiveShadow>
        <boxGeometry args={[2.15, 0.14, 0.92]} />
        <meshStandardMaterial
          color="#334155"
          metalness={0.72}
          roughness={0.42}
          bumpMap={textures?.stampedSteel}
          bumpScale={0.01}
        />
        <Edges color={edgeColor} threshold={22} />
      </mesh>

      {/* 1. RHD Column-Mounted Electric Power Steering (EPS) Motor — Driver's RIGHT (+X) */}
      <SelectablePart partId="eps-column-motor" explodedOffset={PARTS_MAP['eps-column-motor'].explodedOffset}>
        <group position={[0.56, 0.72, 0.98]} rotation={[0.68, 0, 0]}>
          {/* Steering Column Tube */}
          <mesh castShadow>
            <cylinderGeometry args={[0.075, 0.075, 1.58, 20]} />
            <meshStandardMaterial
              color="#475569"
              metalness={0.8}
              roughness={0.28}
              emissive={motorState.emissive}
              emissiveIntensity={motorState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>

          {/* Column-Mounted Brushed-Aluminum Brushless EPS Assist Motor */}
          <mesh
            position={[0.26, 0.05, 0]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
          >
            <cylinderGeometry args={[0.16, 0.16, 0.44, 24]} />
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.85}
              roughness={0.2}
              bumpMap={textures?.brushedSteel}
              bumpScale={0.01}
              emissive={motorState.emissive}
              emissiveIntensity={motorState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={20} />
          </mesh>

          {/* Electric Assist Torque Sensor Glow Ring */}
          <mesh ref={epsGlowRef} position={[0, -0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.125, 0.024, 10, 24]} />
            <meshStandardMaterial
              color="#0ea5e9"
              emissive="#38bdf8"
              emissiveIntensity={1.1}
            />
          </mesh>

          {/* Ghost 3-Spoke RHD Steering Wheel */}
          <group ref={steerWheelRef} position={[0, 0.85, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <mesh>
              <torusGeometry args={[0.48, 0.045, 14, 36]} />
              <meshStandardMaterial
                color="#174e67"
                transparent
                opacity={0.58}
                roughness={0.4}
              />
            </mesh>
            <mesh>
              <cylinderGeometry args={[0.11, 0.11, 0.07, 20]} />
              <meshStandardMaterial color="#1e293b" transparent opacity={0.7} />
            </mesh>
            {[0, 2.2, 4.1].map((a, idx) => (
              <mesh
                key={idx}
                position={[Math.cos(a) * 0.24, Math.sin(a) * 0.24, 0]}
                rotation={[0, 0, a]}
              >
                <boxGeometry args={[0.42, 0.05, 0.04]} />
                <meshStandardMaterial color="#334155" transparent opacity={0.6} />
              </mesh>
            ))}
          </group>
        </group>
      </SelectablePart>

      {/* 2. Dry Mechanical RHD Rack-and-Pinion & Tie Rods */}
      <SelectablePart partId="eps-dry-rack" explodedOffset={PARTS_MAP['eps-dry-rack'].explodedOffset}>
        <group position={[0, -0.18, 0.56]}>
          {/* Dry Rack Housing */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.1, 0.1, 1.92, 24]} />
            <meshStandardMaterial
              color="#94a3b8"
              metalness={0.72}
              roughness={0.32}
              bumpMap={textures?.castAluminum}
              bumpScale={0.01}
              emissive={rackState.emissive}
              emissiveIntensity={rackState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>

          {/* Sliding Inner Rack Shaft & Tie Rods */}
          <mesh ref={rackShaftRef} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.045, 0.045, 3.35, 16]} />
            <meshStandardMaterial
              color="#e2e8f0"
              metalness={0.9}
              roughness={0.16}
            />
          </mesh>

          {/* Corrugated Rubber Boots */}
          {[-1.12, 1.12].map((x) => (
            <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.09, 0.065, 0.36, 18]} />
              <meshStandardMaterial
                color="#1e293b"
                roughness={0.85}
                bumpMap={textures?.rubberGrain}
                bumpScale={0.015}
              />
            </mesh>
          ))}
        </group>
      </SelectablePart>

      {/* 3. MacPherson Struts, Coil Springs & 4x100 Ventilated Brakes */}
      <SelectablePart partId="eps-struts" explodedOffset={PARTS_MAP['eps-struts'].explodedOffset}>
        {([-1, 1] as const).map((side) => (
          <group key={side} position={[side * 1.82, 0, 0]}>
            {/* Upper Strut Mount */}
            <mesh position={[0, 1.48, 0]} castShadow>
              <cylinderGeometry args={[0.22, 0.24, 0.12, 24]} />
              <meshStandardMaterial color="#334155" metalness={0.65} roughness={0.4} />
              <Edges color={edgeColor} threshold={22} />
            </mesh>

            {/* Damper Tube */}
            <mesh position={[0, 0.56, 0]} castShadow>
              <cylinderGeometry args={[0.085, 0.085, 1.72, 20]} />
              <meshStandardMaterial
                color="#1e293b"
                metalness={0.6}
                roughness={0.35}
                emissive={strutState.emissive}
                emissiveIntensity={strutState.emissiveIntensity}
              />
            </mesh>

            {/* Coil Spring */}
            <mesh
              ref={side === -1 ? leftSpringRef : rightSpringRef}
              geometry={springGeo}
              position={[0, 0.92, 0]}
              castShadow
            >
              <meshStandardMaterial
                color="#0284c7"
                metalness={0.55}
                roughness={0.3}
                emissive={strutState.emissive}
                emissiveIntensity={strutState.emissiveIntensity}
              />
            </mesh>

            {/* Steering Knuckle & 4x100 Ventilated Brake Rotor */}
            <group
              ref={side === -1 ? leftKnuckleRef : rightKnuckleRef}
              position={[0, -0.3, 0]}
            >
              <mesh
                position={[side * 0.2, 0, 0]}
                rotation={[0, 0, Math.PI / 2]}
                castShadow
              >
                <cylinderGeometry args={[0.42, 0.42, 0.09, 32]} />
                <meshStandardMaterial
                  color="#cbd5e1"
                  metalness={0.86}
                  roughness={0.22}
                />
                <Edges color={edgeColor} threshold={24} />
              </mesh>
              <mesh position={[side * 0.2, 0.14, -0.26]} castShadow>
                <boxGeometry args={[0.16, 0.28, 0.22]} />
                <meshStandardMaterial color="#b83b28" metalness={0.5} roughness={0.35} />
                <Edges color={edgeColor} threshold={20} />
              </mesh>
            </group>
          </group>
        ))}
      </SelectablePart>

      {/* 4. Lower Control Arms, Compliance Bushes & Ball Joints */}
      <SelectablePart partId="eps-control-arm" explodedOffset={PARTS_MAP['eps-control-arm'].explodedOffset}>
        {([-1, 1] as const).map((side) => (
          <group key={side} position={[side * 1.12, -0.52, 0.05]}>
            <mesh rotation={[0, side * -0.15, 0]} castShadow>
              <boxGeometry args={[1.25, 0.09, 0.36]} />
              <meshStandardMaterial
                color="#475569"
                metalness={0.7}
                roughness={0.38}
                emissive={armState.emissive}
                emissiveIntensity={armState.emissiveIntensity}
              />
              <Edges color={edgeColor} threshold={20} />
            </mesh>
            {/* Compliance Bush */}
            <mesh position={[-side * 0.45, 0, 0.18]}>
              <cylinderGeometry args={[0.11, 0.11, 0.14, 18]} />
              <meshStandardMaterial color="#f59e0b" roughness={0.5} />
            </mesh>
            {/* Outer Lower Ball Joint */}
            <mesh position={[side * 0.58, 0.06, -0.05]}>
              <sphereGeometry args={[0.095, 16, 16]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.82} roughness={0.25} />
            </mesh>
          </group>
        ))}
      </SelectablePart>

      {/* 5. Front Stabilizer Bar & Vertical Drop Links */}
      <SelectablePart partId="eps-stabilizer" explodedOffset={PARTS_MAP['eps-stabilizer'].explodedOffset}>
        <group position={[0, -0.42, 0.35]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.042, 0.042, 2.9, 16]} />
            <meshStandardMaterial
              color="#0f766e"
              metalness={0.7}
              roughness={0.3}
              emissive={stabState.emissive}
              emissiveIntensity={stabState.emissiveIntensity}
            />
          </mesh>
          {([-1, 1] as const).map((side) => (
            <mesh key={side} position={[side * 1.54, 0.45, -0.25]} castShadow>
              <cylinderGeometry args={[0.025, 0.025, 0.88, 12]} />
              <meshStandardMaterial color="#f59e0b" metalness={0.78} roughness={0.25} />
            </mesh>
          ))}
        </group>
      </SelectablePart>
    </group>
  );
}
