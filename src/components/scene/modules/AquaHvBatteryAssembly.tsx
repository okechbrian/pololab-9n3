'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { aquaHvBatteryInverterModule } from '@/data/modules/aquaHvBatteryInverter';
import { usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';
import { useStudioTextures } from '../proceduralTextures';

const NIMH_MODULES = 20;
const AIR_PARTICLES = 24;
const COOLANT_PARTICLES = 20;

const PARTS_MAP = Object.fromEntries(
  aquaHvBatteryInverterModule.parts.map((part) => [part.id, part])
);

export default function AquaHvBatteryAssembly() {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const cutawayMode = usePoloStore((s) => s.cutawayMode);
  const theme = usePoloStore((s) => s.theme);
  const edgeColor = theme === 'light' ? '#1e293b' : '#38bdf8';
  const textures = useStudioTextures();

  const phaseRef = useRef(0);
  const fanWheelRef = useRef<THREE.Group>(null);
  const airRefs = useRef<(THREE.Mesh | null)[]>([]);
  const coolantRefs = useRef<(THREE.Mesh | null)[]>([]);

  const packState = usePartVisualState('hv-nimh-pack');
  const blowerState = usePartVisualState('hv-cooling-blower');
  const plugState = usePartVisualState('hv-service-plug');
  const invState = usePartVisualState('hv-inverter-cooler');

  const airCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.45, 0.35, 0.65),
      new THREE.Vector3(-1.95, 0.45, 0.15),
      new THREE.Vector3(-1.15, 0.52, 0.0),
      new THREE.Vector3(-0.35, 0.42, -0.1),
      new THREE.Vector3(0.05, 0.25, -0.55),
    ]);
  }, []);

  const coolantCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(1.55, 0.35, 0.35),
        new THREE.Vector3(2.25, 0.15, 0.85),
        new THREE.Vector3(1.55, -0.45, 0.95),
        new THREE.Vector3(0.95, -0.15, 0.55),
      ],
      true
    );
  }, []);

  const pt = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (isPlaying) {
      phaseRef.current += dt * speed * 2.8;
    }

    if (fanWheelRef.current) {
      fanWheelRef.current.rotation.z = -phaseRef.current * 2.6;
    }

    for (let i = 0; i < AIR_PARTICLES; i++) {
      const mesh = airRefs.current[i];
      if (!mesh) continue;
      const u = (((i / AIR_PARTICLES) + phaseRef.current * 0.12) % 1 + 1) % 1;
      airCurve.getPointAt(u, pt);
      mesh.position.copy(pt);
    }

    for (let i = 0; i < COOLANT_PARTICLES; i++) {
      const mesh = coolantRefs.current[i];
      if (!mesh) continue;
      const u =
        (((i / COOLANT_PARTICLES) + phaseRef.current * 0.1) % 1 + 1) % 1;
      coolantCurve.getPointAt(u, pt);
      mesh.position.copy(pt);
    }
  });

  return (
    <group position={[0, 0.15, 0]}>
      {/* 1. 144V 20-Module NiMH Battery Pack (Under Rear Seat) */}
      <SelectablePart
        partId="hv-nimh-pack"
        explodedOffset={PARTS_MAP['hv-nimh-pack'].explodedOffset}
      >
        <group position={[-0.95, 0.15, 0]}>
          {/* Steel Safety Enclosure Cutaway */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[2.15, 0.95, 1.32]} />
            <meshStandardMaterial
              color="#64748b"
              metalness={0.62}
              roughness={0.4}
              bumpMap={textures?.stampedSteel}
              bumpScale={0.012}
              transparent={cutawayMode}
              opacity={cutawayMode ? 0.18 : 0.92}
              depthWrite={!cutawayMode}
              emissive={packState.emissive}
              emissiveIntensity={packState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={20} />
          </mesh>

          {/* 20 Series-Linked 7.2V NiMH Cell Modules */}
          {Array.from({ length: NIMH_MODULES }).map((_, idx) => {
            const x = -0.92 + (idx / (NIMH_MODULES - 1)) * 1.84;
            return (
              <mesh key={idx} position={[x, 0, 0]} castShadow>
                <boxGeometry args={[0.068, 0.68, 0.98]} />
                <meshStandardMaterial
                  color={idx % 2 === 0 ? '#0f766e' : '#14b8a6'}
                  metalness={0.35}
                  roughness={0.42}
                  emissive={packState.emissive}
                  emissiveIntensity={packState.emissiveIntensity}
                />
                <Edges color={edgeColor} threshold={24} />
              </mesh>
            );
          })}

          {/* Copper Busbar Strip */}
          <mesh position={[0, 0.36, 0.44]}>
            <boxGeometry args={[1.92, 0.05, 0.08]} />
            <meshStandardMaterial
              color="#d97706"
              metalness={0.88}
              roughness={0.22}
            />
          </mesh>
        </group>
      </SelectablePart>

      {/* 2. Rear-Seat Cooling Blower & Red-Dust Mesh Filter */}
      <SelectablePart
        partId="hv-cooling-blower"
        explodedOffset={PARTS_MAP['hv-cooling-blower'].explodedOffset}
      >
        <group position={[-2.25, 0.32, 0.35]}>
          {/* Blower Scroll Housing */}
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.38, 0.38, 0.28, 24]} />
            <meshStandardMaterial
              color="#334155"
              roughness={0.55}
              transparent={cutawayMode}
              opacity={cutawayMode ? 0.32 : 0.94}
              emissive={blowerState.emissive}
              emissiveIntensity={blowerState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>

          {/* Spinning Squirrel-Cage Impeller */}
          <group ref={fanWheelRef}>
            {Array.from({ length: 8 }).map((_, idx) => {
              const a = (idx / 8) * Math.PI * 2;
              return (
                <mesh
                  key={idx}
                  position={[Math.cos(a) * 0.22, Math.sin(a) * 0.22, 0]}
                  rotation={[0, 0, a]}
                >
                  <boxGeometry args={[0.04, 0.16, 0.2]} />
                  <meshStandardMaterial color="#e2e8f0" roughness={0.35} />
                </mesh>
              );
            })}
          </group>

          {/* Mesh Red-Dust Intake Filter Louver */}
          <mesh position={[-0.22, 0.02, 0.28]} castShadow>
            <boxGeometry args={[0.42, 0.42, 0.05]} />
            <meshStandardMaterial color="#b45309" roughness={0.75} />
            <Edges color={edgeColor} threshold={20} />
          </mesh>
        </group>

        {/* Cool Cabin Airflow Dots */}
        {Array.from({ length: AIR_PARTICLES }).map((_, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              airRefs.current[idx] = el;
            }}
          >
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#0ea5e9"
              emissiveIntensity={0.85}
            />
          </mesh>
        ))}
      </SelectablePart>

      {/* 3. Bright Safety-Orange HV Service Disconnect Plug */}
      <SelectablePart
        partId="hv-service-plug"
        explodedOffset={PARTS_MAP['hv-service-plug'].explodedOffset}
      >
        <group position={[-0.22, 0.28, 0.75]}>
          <mesh castShadow>
            <boxGeometry args={[0.32, 0.36, 0.2]} />
            <meshStandardMaterial
              color="#f97316"
              roughness={0.35}
              metalness={0.2}
              emissive={plugState.emissive}
              emissiveIntensity={plugState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={20} />
          </mesh>
          <mesh position={[0, 0.12, 0.12]}>
            <boxGeometry args={[0.24, 0.08, 0.08]} />
            <meshStandardMaterial color="#ea580c" roughness={0.4} />
          </mesh>
        </group>
      </SelectablePart>

      {/* 4. Front Inverter / Boost Converter & Pink SLLC Electric Pump Loop */}
      <SelectablePart
        partId="hv-inverter-cooler"
        explodedOffset={PARTS_MAP['hv-inverter-cooler'].explodedOffset}
      >
        <group position={[1.55, 0.25, 0]}>
          {/* Aluminum Inverter Finned Case */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[1.38, 0.72, 1.15]} />
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.72}
              roughness={0.28}
              bumpMap={textures?.castAluminum}
              bumpScale={0.012}
              emissive={invState.emissive}
              emissiveIntensity={invState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={20} />
          </mesh>

          {/* Orange HV Conduit from Rear Battery to Front Inverter */}
          <mesh position={[-1.08, -0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.06, 0.06, 0.85, 16]} />
            <meshStandardMaterial color="#f97316" roughness={0.38} />
          </mesh>

          {/* Pink SLLC Inverter Coolant Reservoir */}
          <mesh position={[0.55, 0.18, 0.74]} castShadow>
            <cylinderGeometry args={[0.18, 0.18, 0.36, 20]} />
            <meshStandardMaterial
              color="#f472b6"
              transparent
              opacity={0.72}
              roughness={0.2}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>

          {/* Separate 12V Electric Inverter Coolant Pump */}
          <mesh position={[0, -0.58, 0.65]} castShadow>
            <cylinderGeometry args={[0.16, 0.16, 0.28, 20]} />
            <meshStandardMaterial color="#174e67" metalness={0.65} roughness={0.3} />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
        </group>

        {/* Pink Inverter Coolant Circulation Particles */}
        {Array.from({ length: COOLANT_PARTICLES }).map((_, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              coolantRefs.current[idx] = el;
            }}
          >
            <sphereGeometry args={[0.048, 10, 10]} />
            <meshStandardMaterial
              color="#ec4899"
              emissive="#f472b6"
              emissiveIntensity={0.8}
            />
          </mesh>
        ))}
      </SelectablePart>
    </group>
  );
}
