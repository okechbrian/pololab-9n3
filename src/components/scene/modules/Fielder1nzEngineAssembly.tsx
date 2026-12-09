'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { fielder1nzEngineModule } from '@/data/modules/fielder1nzEngine';
import { livePhaseRef, usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';
import { useStudioTextures } from '../proceduralTextures';

const CYL_X = [-1.05, -0.35, 0.35, 1.05] as const;
const CRANK_PHASE = [0, Math.PI, Math.PI, 0] as const;
const FIRING_OFFSET = [0, Math.PI * 3, Math.PI, Math.PI * 2] as const;
const CRANK_RADIUS = 0.25;
const ROD_LENGTH = 0.86;
const CHAIN_LINKS = 32;

const PARTS_MAP = Object.fromEntries(
  fielder1nzEngineModule.parts.map((part) => [part.id, part])
);

export default function Fielder1nzEngineAssembly() {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const cutawayMode = usePoloStore((s) => s.cutawayMode);
  const theme = usePoloStore((s) => s.theme);
  const edgeColor = theme === 'light' ? '#1e293b' : '#38bdf8';
  const textures = useStudioTextures();

  const crankAngleRef = useRef(0);
  const crankGroupRef = useRef<THREE.Group>(null);
  const intakeCamRef = useRef<THREE.Group>(null);
  const exhaustCamRef = useRef<THREE.Group>(null);
  const vvtiRingRef = useRef<THREE.Mesh>(null);
  const pistonRefs = useRef<(THREE.Group | null)[]>([]);
  const rodRefs = useRef<(THREE.Group | null)[]>([]);
  const sparkRefs = useRef<(THREE.Mesh | null)[]>([]);
  const chamberRefs = useRef<(THREE.Mesh | null)[]>([]);
  const chainLinkRefs = useRef<(THREE.Mesh | null)[]>([]);

  const blockState = usePartVisualState('nz-block');
  const crankState = usePartVisualState('nz-crank-pistons');
  const vvtiState = usePartVisualState('nz-vvti-phaser');
  const chainState = usePartVisualState('nz-timing-chain');
  const coilState = usePartVisualState('nz-coils-injectors');
  const intakeState = usePartVisualState('nz-intake-maf');

  const chainCurve = useMemo(() => {
    return new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-1.58, -0.62, 0.0),
        new THREE.Vector3(-1.58, 0.2, 0.34),
        new THREE.Vector3(-1.58, 1.28, 0.34),
        new THREE.Vector3(-1.58, 1.56, 0.0),
        new THREE.Vector3(-1.58, 1.28, -0.34),
        new THREE.Vector3(-1.58, 0.2, -0.3),
      ],
      true
    );
  }, []);

  const chainPoint = useMemo(() => new THREE.Vector3(), []);
  const chainTangent = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (isPlaying) {
      crankAngleRef.current += dt * speed * 4.4;
    }
    const theta = crankAngleRef.current;
    const deg720 = (((theta * 180) / Math.PI) % 720 + 720) % 720;
    livePhaseRef.crankDeg = Math.round(deg720);
    const firingOrder: (1 | 2 | 3 | 4)[] = [1, 3, 4, 2];
    livePhaseRef.firingCyl = firingOrder[Math.floor(deg720 / 180) % 4];

    if (crankGroupRef.current) {
      crankGroupRef.current.rotation.x = theta;
    }

    // VVT-i dynamic hydraulic phase advance oscillation on intake cam
    const vvtiAdvance = 0.24 * (0.5 + 0.5 * Math.sin(state.clock.elapsedTime * 1.4));
    if (intakeCamRef.current) {
      intakeCamRef.current.rotation.x = theta * 0.5 + vvtiAdvance;
    }
    if (exhaustCamRef.current) {
      exhaustCamRef.current.rotation.x = theta * 0.5;
    }
    if (vvtiRingRef.current) {
      const mat = vvtiRingRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.45 + 0.55 * Math.sin(state.clock.elapsedTime * 2.8);
    }

    for (let i = 0; i < 4; i++) {
      const phi = theta + CRANK_PHASE[i];
      const pinY = -0.62 + Math.cos(phi) * CRANK_RADIUS;
      const pinZ = Math.sin(phi) * CRANK_RADIUS;
      const pistonY =
        pinY + Math.sqrt(Math.max(0.01, ROD_LENGTH * ROD_LENGTH - pinZ * pinZ));

      const pGroup = pistonRefs.current[i];
      if (pGroup) pGroup.position.y = pistonY;

      const rGroup = rodRefs.current[i];
      if (rGroup) {
        rGroup.position.set(CYL_X[i], (pinY + pistonY) * 0.5, pinZ * 0.5);
        rGroup.rotation.x = -Math.atan2(pinZ, pistonY - pinY);
      }

      const spark = sparkRefs.current[i];
      const cycle =
        (((theta - FIRING_OFFSET[i]) % (Math.PI * 4)) + Math.PI * 4) %
        (Math.PI * 4);
      if (spark) {
        const firing = cycle < 0.26;
        spark.visible = firing;
        if (firing) {
          const s = 1 + (0.26 - cycle) * 2.4;
          spark.scale.set(s, s, s);
        }
      }
      const chamber = chamberRefs.current[i];
      if (chamber) {
        const mat = chamber.material as THREE.MeshBasicMaterial;
        if (cycle < Math.PI) {
          mat.color.set('#f59e0b');
          mat.opacity = 0.42;
        } else if (cycle < Math.PI * 2) {
          mat.color.set('#ef4444');
          mat.opacity = 0.28;
        } else if (cycle < Math.PI * 3) {
          mat.color.set('#38bdf8');
          mat.opacity = 0.3;
        } else {
          mat.color.set('#94a3b8');
          mat.opacity = 0.22;
        }
      }
    }

    for (let i = 0; i < CHAIN_LINKS; i++) {
      const link = chainLinkRefs.current[i];
      if (!link) continue;
      const u = (((i / CHAIN_LINKS) + theta * 0.045) % 1 + 1) % 1;
      chainCurve.getPointAt(u, chainPoint);
      chainCurve.getTangentAt(u, chainTangent);
      link.position.copy(chainPoint);
      link.rotation.x = Math.atan2(chainTangent.y, chainTangent.z);
    }
  });

  return (
    <group position={[0, 0.25, 0]}>
      {/* 1. Aluminum Open-Deck 1NZ-FE Block & Oil Sump */}
      <SelectablePart partId="nz-block" explodedOffset={PARTS_MAP['nz-block'].explodedOffset}>
        <mesh position={[0, -0.08, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.95, 1.38, 1.18]} />
          <meshStandardMaterial
            color="#cbd5e1"
            metalness={0.55}
            roughness={0.35}
            bumpMap={textures?.castAluminum}
            bumpScale={0.014}
            transparent={cutawayMode}
            opacity={cutawayMode ? 0.2 : 0.96}
            depthWrite={!cutawayMode}
            emissive={blockState.emissive}
            emissiveIntensity={blockState.emissiveIntensity}
          />
          <Edges color={edgeColor} threshold={20} />
        </mesh>

        {/* Cylinder head casing */}
        <mesh position={[0, 1.12, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.92, 0.78, 1.24]} />
          <meshStandardMaterial
            color="#e2e8f0"
            metalness={0.5}
            roughness={0.32}
            bumpMap={textures?.castAluminum}
            bumpScale={0.012}
            transparent={cutawayMode}
            opacity={cutawayMode ? 0.18 : 0.95}
            depthWrite={!cutawayMode}
            emissive={blockState.emissive}
            emissiveIntensity={blockState.emissiveIntensity}
          />
          <Edges color={edgeColor} threshold={20} />
        </mesh>

        {/* Amber 5W-30 Sump Oil Pool */}
        <mesh position={[0, -1.06, 0]}>
          <boxGeometry args={[2.76, 0.34, 1.02]} />
          <meshStandardMaterial
            color="#d97706"
            transparent
            opacity={0.42}
            roughness={0.2}
            metalness={0.1}
          />
        </mesh>

        {/* Steel Oil Pan */}
        <mesh position={[0, -1.04, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.86, 0.44, 1.12]} />
          <meshStandardMaterial
            color="#334155"
            metalness={0.65}
            roughness={0.4}
            transparent={cutawayMode}
            opacity={cutawayMode ? 0.28 : 0.95}
            depthWrite={!cutawayMode}
          />
          <Edges color={edgeColor} threshold={20} />
        </mesh>

        {/* Cylinder Liners + Dynamic 4-Stroke Phase Glow */}
        {CYL_X.map((x, idx) => (
          <group key={idx} position={[x, 0.16, 0]}>
            <mesh>
              <cylinderGeometry args={[0.27, 0.27, 0.96, 28, 1, true]} />
              <meshStandardMaterial
                color="#94a3b8"
                metalness={0.7}
                roughness={0.28}
                transparent
                opacity={cutawayMode ? 0.28 : 0.7}
                side={THREE.DoubleSide}
              />
            </mesh>
            <mesh
              ref={(el) => {
                chamberRefs.current[idx] = el;
              }}
              position={[0, 0.42, 0]}
            >
              <cylinderGeometry args={[0.24, 0.24, 0.28, 22]} />
              <meshBasicMaterial
                color="#f59e0b"
                transparent
                opacity={0.32}
                depthWrite={false}
              />
            </mesh>
          </group>
        ))}
      </SelectablePart>

      {/* 2. Offset Crankshaft, Pistons & Connecting Rods */}
      <SelectablePart partId="nz-crank-pistons" explodedOffset={PARTS_MAP['nz-crank-pistons'].explodedOffset}>
        <group ref={crankGroupRef} position={[0, -0.62, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.1, 0.1, 3.25, 24]} />
            <meshStandardMaterial
              color="#64748b"
              metalness={0.85}
              roughness={0.22}
              bumpMap={textures?.brushedSteel}
              bumpScale={0.01}
              emissive={crankState.emissive}
              emissiveIntensity={crankState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={25} />
          </mesh>

          {/* Flywheel / Flexplate (CVT side) */}
          <mesh position={[1.64, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.58, 0.58, 0.08, 36]} />
            <meshStandardMaterial
              color="#334155"
              metalness={0.8}
              roughness={0.32}
            />
            <Edges color={edgeColor} threshold={25} />
          </mesh>

          {CYL_X.map((x, idx) => {
            const p = CRANK_PHASE[idx];
            const py = Math.cos(p) * CRANK_RADIUS;
            const pz = Math.sin(p) * CRANK_RADIUS;
            return (
              <group key={idx} position={[x, 0, 0]}>
                <mesh position={[0, py, pz]} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.075, 0.075, 0.26, 16]} />
                  <meshStandardMaterial
                    color="#94a3b8"
                    metalness={0.9}
                    roughness={0.18}
                  />
                </mesh>
                <mesh position={[-0.14, -py * 0.45, -pz * 0.45]}>
                  <boxGeometry args={[0.07, 0.34, 0.24]} />
                  <meshStandardMaterial
                    color="#475569"
                    metalness={0.78}
                    roughness={0.32}
                  />
                </mesh>
                <mesh position={[0.14, -py * 0.45, -pz * 0.45]}>
                  <boxGeometry args={[0.07, 0.34, 0.24]} />
                  <meshStandardMaterial
                    color="#475569"
                    metalness={0.78}
                    roughness={0.32}
                  />
                </mesh>
              </group>
            );
          })}
        </group>

        {CYL_X.map((x, idx) => (
          <group key={`p-${idx}`}>
            <group
              ref={(el) => {
                pistonRefs.current[idx] = el;
              }}
              position={[x, 0.35, 0]}
            >
              <mesh castShadow>
                <cylinderGeometry args={[0.24, 0.24, 0.26, 26]} />
                <meshStandardMaterial
                  color="#e2e8f0"
                  metalness={0.8}
                  roughness={0.22}
                  emissive={crankState.emissive}
                  emissiveIntensity={crankState.emissiveIntensity}
                />
                <Edges color={edgeColor} threshold={25} />
              </mesh>
              {/* Compression Rings */}
              <mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.242, 0.011, 8, 28]} />
                <meshStandardMaterial color="#f59e0b" metalness={0.85} roughness={0.2} />
              </mesh>
              <mesh position={[0, 0.03, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.242, 0.011, 8, 28]} />
                <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.25} />
              </mesh>
            </group>

            <group
              ref={(el) => {
                rodRefs.current[idx] = el;
              }}
              position={[x, -0.1, 0]}
            >
              <mesh castShadow>
                <boxGeometry args={[0.07, ROD_LENGTH, 0.09]} />
                <meshStandardMaterial
                  color="#64748b"
                  metalness={0.82}
                  roughness={0.28}
                />
                <Edges color={edgeColor} threshold={25} />
              </mesh>
            </group>
          </group>
        ))}
      </SelectablePart>

      {/* 3. Hydraulic VVT-i Intake Cam Phaser & OCV Solenoid */}
      <SelectablePart partId="nz-vvti-phaser" explodedOffset={PARTS_MAP['nz-vvti-phaser'].explodedOffset}>
        {/* Intake Camshaft */}
        <group ref={intakeCamRef} position={[0, 1.32, 0.28]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.06, 0.06, 3.05, 18]} />
            <meshStandardMaterial
              color="#94a3b8"
              metalness={0.85}
              roughness={0.22}
            />
          </mesh>
          {/* VVT-i Hydraulic Vane Phaser Drum (front intake nose) */}
          <mesh
            position={[-1.58, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
          >
            <cylinderGeometry args={[0.27, 0.27, 0.16, 28]} />
            <meshStandardMaterial
              color="#0f766e"
              metalness={0.68}
              roughness={0.28}
              emissive={vvtiState.emissive}
              emissiveIntensity={vvtiState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={20} />
          </mesh>
          {/* Pulsing VVT-i Oil Pressure Ring */}
          <mesh
            ref={vvtiRingRef}
            position={[-1.67, 0, 0]}
            rotation={[0, Math.PI / 2, 0]}
          >
            <torusGeometry args={[0.17, 0.028, 12, 24]} />
            <meshStandardMaterial
              color="#f59e0b"
              emissive="#f59e0b"
              emissiveIntensity={0.8}
              metalness={0.4}
              roughness={0.2}
            />
          </mesh>
          {CYL_X.map((x, idx) => (
            <mesh
              key={idx}
              position={[x, 0.04, 0]}
              rotation={[idx * 1.4, 0, 0]}
            >
              <boxGeometry args={[0.14, 0.18, 0.12]} />
              <meshStandardMaterial
                color="#cbd5e1"
                metalness={0.85}
                roughness={0.2}
              />
            </mesh>
          ))}
        </group>

        {/* OCV Oil Control Valve Solenoid */}
        <group position={[-1.36, 1.48, 0.62]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.09, 0.09, 0.28, 18]} />
            <meshStandardMaterial
              color="#174e67"
              metalness={0.65}
              roughness={0.3}
              emissive={vvtiState.emissive}
              emissiveIntensity={vvtiState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
          <mesh position={[0, 0, 0.18]}>
            <boxGeometry args={[0.14, 0.12, 0.1]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.4} />
          </mesh>
        </group>

        {/* Exhaust Camshaft */}
        <group ref={exhaustCamRef} position={[0, 1.32, -0.28]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.06, 0.06, 3.05, 18]} />
            <meshStandardMaterial
              color="#94a3b8"
              metalness={0.85}
              roughness={0.22}
            />
          </mesh>
          <mesh position={[-1.58, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.23, 0.23, 0.1, 24]} />
            <meshStandardMaterial
              color="#475569"
              metalness={0.8}
              roughness={0.28}
            />
            <Edges color={edgeColor} threshold={25} />
          </mesh>
        </group>
      </SelectablePart>

      {/* 4. Roller Timing Chain & Tensioner */}
      <SelectablePart partId="nz-timing-chain" explodedOffset={PARTS_MAP['nz-timing-chain'].explodedOffset}>
        <mesh position={[-1.58, -0.62, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.16, 0.16, 0.12, 22]} />
          <meshStandardMaterial
            color="#475569"
            metalness={0.85}
            roughness={0.25}
          />
          <Edges color={edgeColor} threshold={25} />
        </mesh>

        {Array.from({ length: CHAIN_LINKS }).map((_, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              chainLinkRefs.current[idx] = el;
            }}
          >
            <boxGeometry args={[0.075, 0.045, 0.095]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#f59e0b' : '#334155'}
              metalness={0.75}
              roughness={0.3}
              emissive={chainState.emissive}
              emissiveIntensity={chainState.emissiveIntensity}
            />
          </mesh>
        ))}

        {/* Curved Nylon Tensioner Guide */}
        <mesh position={[-1.58, 0.35, 0.43]}>
          <boxGeometry args={[0.08, 1.32, 0.07]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.45} />
          <Edges color={edgeColor} threshold={22} />
        </mesh>
      </SelectablePart>

      {/* 5. Denso Coil-on-Plug Units & Firing Sparks */}
      <SelectablePart partId="nz-coils-injectors" explodedOffset={PARTS_MAP['nz-coils-injectors'].explodedOffset}>
        {CYL_X.map((x, idx) => (
          <group key={idx} position={[x, 1.68, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.065, 0.055, 0.42, 16]} />
              <meshStandardMaterial
                color="#1e293b"
                roughness={0.45}
                emissive={coilState.emissive}
                emissiveIntensity={coilState.emissiveIntensity}
              />
              <Edges color={edgeColor} threshold={25} />
            </mesh>
            <mesh position={[0, 0.24, 0]} castShadow>
              <boxGeometry args={[0.22, 0.08, 0.22]} />
              <meshStandardMaterial color="#dc2626" roughness={0.35} />
              <Edges color={edgeColor} threshold={20} />
            </mesh>
            <mesh
              ref={(el) => {
                sparkRefs.current[idx] = el;
              }}
              position={[0, -0.78, 0]}
              visible={false}
            >
              <octahedronGeometry args={[0.14, 0]} />
              <meshStandardMaterial
                color="#fef08a"
                emissive="#f59e0b"
                emissiveIntensity={2.8}
              />
            </mesh>
          </group>
        ))}
      </SelectablePart>

      {/* 6. Composite Intake Manifold & Hot-Wire MAF */}
      <SelectablePart partId="nz-intake-maf" explodedOffset={PARTS_MAP['nz-intake-maf'].explodedOffset}>
        <group position={[0, 0.98, 0.95]}>
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.2, 0.2, 2.55, 22]} />
            <meshStandardMaterial
              color="#1e293b"
              roughness={0.55}
              bumpMap={textures?.rubberGrain}
              bumpScale={0.01}
              emissive={intakeState.emissive}
              emissiveIntensity={intakeState.emissiveIntensity}
            />
            <Edges color={edgeColor} threshold={22} />
          </mesh>
          {CYL_X.map((x, idx) => (
            <mesh
              key={idx}
              position={[x, 0.05, -0.32]}
              rotation={[Math.PI / 2.2, 0, 0]}
              castShadow
            >
              <cylinderGeometry args={[0.09, 0.09, 0.54, 14]} />
              <meshStandardMaterial color="#334155" roughness={0.5} />
            </mesh>
          ))}
          {/* MAF Sensor Pod on Inlet Snout */}
          <mesh position={[-1.42, 0.04, 0.08]} castShadow>
            <boxGeometry args={[0.28, 0.24, 0.24]} />
            <meshStandardMaterial color="#0284c7" roughness={0.35} />
            <Edges color={edgeColor} threshold={20} />
          </mesh>
        </group>

        {/* Exhaust Header Rear */}
        <group position={[0, 0.95, -0.82]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.12, 0.12, 2.4, 18]} />
            <meshStandardMaterial
              color="#78716c"
              metalness={0.72}
              roughness={0.42}
            />
          </mesh>
        </group>
      </SelectablePart>
    </group>
  );
}
