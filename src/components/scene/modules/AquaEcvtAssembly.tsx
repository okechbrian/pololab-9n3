'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { aquaEcvtPowerSplitModule } from '@/data/modules/aquaEcvtPowerSplit';
import { usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';
import { useStudioTextures } from '../proceduralTextures';

const ENERGY_PULSES = 18;
const PLANET_COUNT = 4;

const PARTS_MAP = Object.fromEntries(
  aquaEcvtPowerSplitModule.parts.map((part) => [part.id, part])
);

export default function AquaEcvtAssembly() {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const cutawayMode = usePoloStore((s) => s.cutawayMode);
  const theme = usePoloStore((s) => s.theme);
  const edgeColor = theme === 'light' ? '#1e293b' : '#38bdf8';
  const textures = useStudioTextures();

  const phaseRef = useRef(0);
  const sunRef = useRef<THREE.Group>(null);
  const carrierRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Group>(null);
  const planetRefs = useRef<(THREE.Mesh | null)[]>([]);
  const mg1RotorRef = useRef<THREE.Group>(null);
  const mg2RotorRef = useRef<THREE.Group>(null);
  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);

  const psdState = usePartVisualState('ecvt-planetary-psd');
  const mg1State = usePartVisualState('ecvt-mg1-generator');
  const mg2State = usePartVisualState('ecvt-mg2-traction');
  const cableState = usePartVisualState('ecvt-hv-cables');

  const hvCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.45, 0.92, 0),
      new THREE.Vector3(-0.75, 1.48, 0.18),
      new THREE.Vector3(0.0, 1.56, 0.2),
      new THREE.Vector3(0.75, 1.48, 0.18),
      new THREE.Vector3(1.45, 0.92, 0),
    ]);
  }, []);

  const hvTubeGeo = useMemo(
    () => new THREE.TubeGeometry(hvCurve, 40, 0.055, 12, false),
    [hvCurve]
  );
  const pulsePt = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (isPlaying) {
      phaseRef.current += dt * speed * 2.2;
    }

    // Willis planetary equation for Toyota PSD (Zs=30, Zr=78 -> rho = 2.6)
    // omega_s = (1 + rho)*omega_c - rho*omega_r
    const omegaC = 1.0; // 1NZ-FXE petrol engine carrier
    const omegaR = 0.85; // MG2 / wheels ring gear
    const omegaS = 3.6 * omegaC - 2.6 * omegaR; // MG1 sun gear

    const t = phaseRef.current;
    if (carrierRef.current) carrierRef.current.rotation.x = t * omegaC;
    if (ringRef.current) ringRef.current.rotation.x = t * omegaR;
    if (sunRef.current) sunRef.current.rotation.x = t * omegaS;
    if (mg1RotorRef.current) mg1RotorRef.current.rotation.x = t * omegaS;
    if (mg2RotorRef.current) mg2RotorRef.current.rotation.x = t * omegaR;

    for (let i = 0; i < PLANET_COUNT; i++) {
      const p = planetRefs.current[i];
      if (p) p.rotation.x = -t * (omegaS - omegaC) * 1.25;
    }

    for (let i = 0; i < ENERGY_PULSES; i++) {
      const mesh = pulseRefs.current[i];
      if (!mesh) continue;
      const u = (((i / ENERGY_PULSES) + t * 0.14) % 1 + 1) % 1;
      hvCurve.getPointAt(u, pulsePt);
      mesh.position.copy(pulsePt);
    }
  });

  return (
    <group position={[0, 0.15, 0]}>
      {/* Cutaway Aluminum P510 e-CVT Transaxle Case */}
      <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.1, 2.05, 1.75]} />
        <meshStandardMaterial
          color="#cbd5e1"
          metalness={0.55}
          roughness={0.36}
          bumpMap={textures?.castAluminum}
          bumpScale={0.014}
          transparent={cutawayMode}
          opacity={cutawayMode ? 0.15 : 0.94}
          depthWrite={!cutawayMode}
        />
        <Edges color={edgeColor} threshold={20} />
      </mesh>

      {/* 1. Planetary Power-Split Device (Center) */}
      <SelectablePart
        partId="ecvt-planetary-psd"
        explodedOffset={PARTS_MAP['ecvt-planetary-psd'].explodedOffset}
      >
        <group position={[0, 0.25, 0]}>
          {/* Central Sun Gear (MG1 Input) */}
          <group ref={sunRef}>
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.26, 0.26, 0.34, 18]} />
              <meshStandardMaterial
                color="#f59e0b"
                metalness={0.82}
                roughness={0.22}
                emissive={psdState.emissive}
                emissiveIntensity={psdState.emissiveIntensity}
              />
              <Edges color={edgeColor} threshold={24} />
            </mesh>
          </group>

          {/* Planet Carrier & 4 Orbiting Planet Pinions (1NZ-FXE Engine Input) */}
          <group ref={carrierRef}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.56, 0.56, 0.08, 28]} />
              <meshStandardMaterial
                color="#64748b"
                metalness={0.78}
                roughness={0.3}
              />
            </mesh>
            {Array.from({ length: PLANET_COUNT }).map((_, idx) => {
              const a = (idx / PLANET_COUNT) * Math.PI * 2;
              return (
                <mesh
                  key={idx}
                  ref={(el) => {
                    planetRefs.current[idx] = el;
                  }}
                  position={[0, Math.cos(a) * 0.48, Math.sin(a) * 0.48]}
                  rotation={[0, 0, Math.PI / 2]}
                  castShadow
                >
                  <cylinderGeometry args={[0.17, 0.17, 0.32, 16]} />
                  <meshStandardMaterial
                    color="#174e67"
                    metalness={0.75}
                    roughness={0.25}
                    emissive={psdState.emissive}
                    emissiveIntensity={psdState.emissiveIntensity}
                  />
                  <Edges color={edgeColor} threshold={24} />
                </mesh>
              );
            })}
          </group>

          {/* Outer Ring Gear (MG2 & Wheels Output) */}
          <group ref={ringRef}>
            <mesh rotation={[0, Math.PI / 2, 0]} castShadow>
              <torusGeometry args={[0.74, 0.095, 14, 36]} />
              <meshStandardMaterial
                color="#0284c7"
                metalness={0.78}
                roughness={0.24}
                emissive={psdState.emissive}
                emissiveIntensity={psdState.emissiveIntensity}
              />
              <Edges color={edgeColor} threshold={24} />
            </mesh>
          </group>
        </group>
      </SelectablePart>

      {/* 2. MG1 Generator / Starter Motor (Left / -X) */}
      <SelectablePart
        partId="ecvt-mg1-generator"
        explodedOffset={PARTS_MAP['ecvt-mg1-generator'].explodedOffset}
      >
        <group position={[-1.45, 0.25, 0]}>
          {/* Copper Stator Windings */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.68, 0.68, 0.62, 32, 1, true]} />
            <meshStandardMaterial
              color="#d97706"
              metalness={0.76}
              roughness={0.28}
              side={THREE.DoubleSide}
              emissive={mg1State.emissive}
              emissiveIntensity={mg1State.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
          {/* MG1 Permanent-Magnet Rotor */}
          <group ref={mg1RotorRef}>
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.46, 0.46, 0.56, 20]} />
              <meshStandardMaterial
                color="#475569"
                metalness={0.85}
                roughness={0.22}
                bumpMap={textures?.brushedSteel}
                bumpScale={0.01}
              />
              <Edges color={edgeColor} threshold={24} />
            </mesh>
            <mesh position={[0.55, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.1, 0.1, 0.85, 16]} />
              <meshStandardMaterial color="#f59e0b" metalness={0.85} roughness={0.2} />
            </mesh>
          </group>
        </group>
      </SelectablePart>

      {/* 3. MG2 High-Torque Traction Motor (Right / +X) */}
      <SelectablePart
        partId="ecvt-mg2-traction"
        explodedOffset={PARTS_MAP['ecvt-mg2-traction'].explodedOffset}
      >
        <group position={[1.45, 0.25, 0]}>
          {/* Large Copper Stator */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.78, 0.78, 0.82, 32, 1, true]} />
            <meshStandardMaterial
              color="#b45309"
              metalness={0.78}
              roughness={0.26}
              side={THREE.DoubleSide}
              emissive={mg2State.emissive}
              emissiveIntensity={mg2State.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
          {/* MG2 High-Torque Rotor */}
          <group ref={mg2RotorRef}>
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.54, 0.54, 0.74, 24]} />
              <meshStandardMaterial
                color="#0f766e"
                metalness={0.78}
                roughness={0.24}
                bumpMap={textures?.brushedSteel}
                bumpScale={0.01}
              />
              <Edges color={edgeColor} threshold={24} />
            </mesh>
            <mesh position={[-0.55, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.12, 0.12, 0.85, 16]} />
              <meshStandardMaterial color="#0284c7" metalness={0.85} roughness={0.2} />
            </mesh>
          </group>
        </group>
      </SelectablePart>

      {/* 4. Shielded Orange 3-Phase HV Cables & Live Power Flow */}
      <SelectablePart
        partId="ecvt-hv-cables"
        explodedOffset={PARTS_MAP['ecvt-hv-cables'].explodedOffset}
      >
        <mesh geometry={hvTubeGeo} castShadow>
          <meshStandardMaterial
            color="#ea580c"
            roughness={0.35}
            metalness={0.25}
            emissive={cableState.emissive}
            emissiveIntensity={cableState.emissiveIntensity}
          />
          <Edges color={edgeColor} threshold={25} />
        </mesh>

        {/* Top Inverter Junction Block */}
        <mesh position={[0, 1.56, 0.2]} castShadow>
          <boxGeometry args={[0.72, 0.24, 0.44]} />
          <meshStandardMaterial
            color="#f97316"
            roughness={0.35}
            metalness={0.3}
          />
          <Edges color={edgeColor} threshold={20} />
        </mesh>

        {Array.from({ length: ENERGY_PULSES }).map((_, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              pulseRefs.current[idx] = el;
            }}
          >
            <sphereGeometry args={[0.072, 10, 10]} />
            <meshStandardMaterial
              color="#fef08a"
              emissive="#f59e0b"
              emissiveIntensity={2.2}
            />
          </mesh>
        ))}
      </SelectablePart>
    </group>
  );
}
