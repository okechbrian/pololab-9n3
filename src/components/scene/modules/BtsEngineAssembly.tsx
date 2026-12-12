'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { btsEngineModule } from '@/data/modules/btsEngine';
import { livePhaseRef, usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';
import { useStudioTextures } from '../proceduralTextures';
import {
  createContouredSumpGeometry,
  createHelicalSpringGeometry,
  createMachinedPistonGeometry,
  createRibbedPulleyGeometry,
  createSteppedValveCoverGeometry,
  generateRectBoltRing,
} from '../cadLibrary';

const CYL_X = [-1.65, -0.55, 0.55, 1.65] as const;
const CRANK_Y = -0.75;
const CRANK_R = 0.42;
const ROD_L = 1.25;
const CAM_Y = 1.95;
const CAM_Z = 0.38;
const CHAIN_X = -2.42;
const CHAIN_LINK_COUNT = 48;

// 1-3-4-2 four-stroke firing order offsets across 0..4π
const THROW_PHASES = [0, Math.PI, Math.PI, 0] as const;
const FIRING_TDC = [0, 3 * Math.PI, Math.PI, 2 * Math.PI] as const;

const PARTS_MAP = Object.fromEntries(
  btsEngineModule.parts.map((part) => [part.id, part])
);

function createSprocketGeometry(
  radius: number,
  teeth: number,
  thickness: number,
  boreRadius: number
) {
  const shape = new THREE.Shape();
  const outerR = radius + 0.045;
  const innerR = radius - 0.025;
  const steps = teeth * 2;

  for (let i = 0; i <= steps; i++) {
    const angle = (i / steps) * Math.PI * 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, boreRadius, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

function createCounterweightGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-0.14, 0.06);
  shape.lineTo(0.14, 0.06);
  shape.lineTo(0.36, -0.34);
  shape.absarc(0, -0.34, 0.36, 0, Math.PI, true);
  shape.lineTo(-0.36, -0.34);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.09,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

function createCamLobeGeometry() {
  const shape = new THREE.Shape();
  const baseR = 0.09;
  const noseLift = 0.085;
  const segments = 28;
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    const nose = Math.max(0, Math.cos(a)) ** 2 * noseLift;
    const r = baseR + nose;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.065,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 1,
  });
  geo.center();
  return geo;
}

function createPistonGeometry() {
  const pts = [
    new THREE.Vector2(0.0, 0.22),
    new THREE.Vector2(0.36, 0.22),
    new THREE.Vector2(0.37, 0.19),
    new THREE.Vector2(0.34, 0.17),
    new THREE.Vector2(0.37, 0.15),
    new THREE.Vector2(0.34, 0.13),
    new THREE.Vector2(0.37, 0.11),
    new THREE.Vector2(0.34, 0.09),
    new THREE.Vector2(0.365, 0.07),
    new THREE.Vector2(0.365, -0.18),
    new THREE.Vector2(0.31, -0.18),
    new THREE.Vector2(0.31, 0.02),
    new THREE.Vector2(0.0, 0.02),
  ];
  return new THREE.LatheGeometry(pts, 28);
}

export default function BtsEngineAssembly() {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const cutawayMode = usePoloStore((s) => s.cutawayMode);
  const stepHoldMode = usePoloStore((s) => s.stepHoldMode);
  const stepAdvanceTick = usePoloStore((s) => s.stepAdvanceTick);
  const togglePlay = usePoloStore((s) => s.togglePlay);
  const theme = usePoloStore((s) => s.theme);
  const lastStepBucketRef = useRef(0);
  const lastAdvanceTickRef = useRef(0);
  const textures = useStudioTextures();
  const inkColor = theme === 'light' ? '#1e293b' : '#38bdf8';

  // Visual selection states per part
  const blockVis = usePartVisualState('engine-block');
  const crankVis = usePartVisualState('crankshaft');
  const pistonVis = usePartVisualState('pistons-rods');
  const chainVis = usePartVisualState('timing-chain');
  const camVis = usePartVisualState('camshafts');
  const coilVis = usePartVisualState('ignition-coils');
  const intakeVis = usePartVisualState('intake-manifold');
  const exhaustVis = usePartVisualState('exhaust-manifold');

  // Animation refs (updated inside useFrame with zero React state writes)
  const crankAngleRef = useRef(0);
  const crankGroupRef = useRef<THREE.Group>(null);
  const crankSprocketRef = useRef<THREE.Mesh>(null);
  const intakeCamRef = useRef<THREE.Group>(null);
  const exhaustCamRef = useRef<THREE.Group>(null);
  const intakeSprocketRef = useRef<THREE.Mesh>(null);
  const exhaustSprocketRef = useRef<THREE.Mesh>(null);
  const chainInstancedRef = useRef<THREE.InstancedMesh>(null);

  const pistonRefs = useRef<(THREE.Group | null)[]>([]);
  const rodRefs = useRef<(THREE.Group | null)[]>([]);
  const intakeValveRefs = useRef<(THREE.Group | null)[]>([]);
  const exhaustValveRefs = useRef<(THREE.Group | null)[]>([]);
  const sparkCoreRefs = useRef<(THREE.Mesh | null)[]>([]);
  const combustionDomeRefs = useRef<(THREE.Mesh | null)[]>([]);

  // Reusable scratch objects for chain link matrix updates
  const chainDummy = useMemo(() => new THREE.Object3D(), []);
  const chainPt = useMemo(() => new THREE.Vector3(), []);
  const chainTan = useMemo(() => new THREE.Vector3(), []);
  const chainUp = useMemo(() => new THREE.Vector3(1, 0, 0), []);

  // Procedural geometries (SpannerLab CAD Library)
  const geometries = useMemo(() => {
    const piston = createMachinedPistonGeometry(0.365, 0.44);
    const valveSpring = createHelicalSpringGeometry(0.062, 0.22, 4.5, 0.011, 48);
    const sumpCut = createContouredSumpGeometry(4.28, 0.68, 0.72);
    const sumpFull = createContouredSumpGeometry(4.28, 0.68, 1.38);
    const valveCoverCut = createSteppedValveCoverGeometry(4.36, 0.72);
    const valveCoverFull = createSteppedValveCoverGeometry(4.36, 1.44);
    const damperPulley = createRibbedPulleyGeometry(0.38, 0.22, 5);
    const counterweight = createCounterweightGeometry();
    const camLobe = createCamLobeGeometry();
    const crankSprocket = createSprocketGeometry(0.24, 16, 0.08, 0.08);
    const camSprocket = createSprocketGeometry(0.44, 32, 0.08, 0.11);
    const sumpBolts = generateRectBoltRing(4.12, 1.28, -0.84, 7, 3, !false);
    const coverBolts = generateRectBoltRing(4.18, 1.32, 2.02, 6, 3, true);

    // Closed timing chain path in YZ plane at x = CHAIN_X
    const chainCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(CHAIN_X, CRANK_Y - 0.25, 0.0),
        new THREE.Vector3(CHAIN_X, CRANK_Y + 0.05, 0.24),
        new THREE.Vector3(CHAIN_X, 0.65, 0.44),
        new THREE.Vector3(CHAIN_X, CAM_Y - 0.05, CAM_Z + 0.44),
        new THREE.Vector3(CHAIN_X, CAM_Y + 0.44, CAM_Z),
        new THREE.Vector3(CHAIN_X, CAM_Y + 0.36, 0.0),
        new THREE.Vector3(CHAIN_X, CAM_Y + 0.44, -CAM_Z),
        new THREE.Vector3(CHAIN_X, CAM_Y - 0.05, -CAM_Z - 0.44),
        new THREE.Vector3(CHAIN_X, 0.65, -0.38),
        new THREE.Vector3(CHAIN_X, CRANK_Y + 0.05, -0.24),
      ],
      true,
      'catmullrom',
      0.35
    );

    // Intake manifold 4 curved runners
    const intakeRunners = CYL_X.map((cx) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(cx, 1.38, 0.72),
        new THREE.Vector3(cx, 1.56, 1.12),
        new THREE.Vector3(cx * 0.88, 1.48, 1.5),
        new THREE.Vector3(cx * 0.72, 1.18, 1.62),
      ]);
      return new THREE.TubeGeometry(curve, 22, 0.115, 14, false);
    });

    // Exhaust manifold 4-into-1 tubular primaries
    const exhaustRunners = CYL_X.map((cx) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(cx, 1.32, -0.72),
        new THREE.Vector3(cx * 0.92, 1.24, -1.16),
        new THREE.Vector3(cx * 0.45, 0.85, -1.48),
        new THREE.Vector3(0, 0.45, -1.48),
      ]);
      return new THREE.TubeGeometry(curve, 24, 0.095, 14, false);
    });

    // Chain guide curved rails
    const guideCurveLeft = new THREE.CatmullRomCurve3([
      new THREE.Vector3(CHAIN_X, CRANK_Y + 0.25, -0.25),
      new THREE.Vector3(CHAIN_X, 0.65, -0.37),
      new THREE.Vector3(CHAIN_X, CAM_Y - 0.35, -CAM_Z - 0.36),
    ]);
    const guideGeoLeft = new THREE.TubeGeometry(guideCurveLeft, 18, 0.045, 8, false);

    const guideCurveRight = new THREE.CatmullRomCurve3([
      new THREE.Vector3(CHAIN_X, CRANK_Y + 0.25, 0.25),
      new THREE.Vector3(CHAIN_X, 0.65, 0.43),
      new THREE.Vector3(CHAIN_X, CAM_Y - 0.35, CAM_Z + 0.36),
    ]);
    const guideGeoRight = new THREE.TubeGeometry(guideCurveRight, 18, 0.045, 8, false);

    return {
      piston,
      valveSpring,
      sumpCut,
      sumpFull,
      valveCoverCut,
      valveCoverFull,
      damperPulley,
      sumpBolts,
      coverBolts,
      counterweight,
      camLobe,
      crankSprocket,
      camSprocket,
      chainCurve,
      intakeRunners,
      exhaustRunners,
      guideGeoLeft,
      guideGeoRight,
    };
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (stepAdvanceTick !== lastAdvanceTickRef.current) {
      lastAdvanceTickRef.current = stepAdvanceTick;
      crankAngleRef.current += 0.12;
      lastStepBucketRef.current = Math.floor(crankAngleRef.current / Math.PI);
    }
    if (isPlaying) {
      crankAngleRef.current += dt * speed * 3.8;
      if (stepHoldMode) {
        const nextBucket = Math.floor(crankAngleRef.current / Math.PI);
        if (nextBucket > lastStepBucketRef.current) {
          crankAngleRef.current = nextBucket * Math.PI;
          lastStepBucketRef.current = nextBucket;
          togglePlay();
        }
      }
    }

    const crankAngle = crankAngleRef.current;
    const deg720 =
      (((crankAngle * 180) / Math.PI) % 720 + 720) % 720;
    livePhaseRef.crankDeg = Math.round(deg720);
    const firingOrder: (1 | 2 | 3 | 4)[] = [1, 3, 4, 2];
    livePhaseRef.firingCyl = firingOrder[Math.floor(deg720 / 180) % 4];
    const camAngle = crankAngle * 0.5;

    if (crankGroupRef.current) {
      crankGroupRef.current.rotation.x = crankAngle;
    }
    if (crankSprocketRef.current) {
      crankSprocketRef.current.rotation.z = -crankAngle;
    }
    if (intakeCamRef.current) {
      intakeCamRef.current.rotation.x = camAngle;
    }
    if (exhaustCamRef.current) {
      exhaustCamRef.current.rotation.x = camAngle;
    }
    if (intakeSprocketRef.current) {
      intakeSprocketRef.current.rotation.z = -camAngle;
    }
    if (exhaustSprocketRef.current) {
      exhaustSprocketRef.current.rotation.z = -camAngle;
    }

    // Update pistons, connecting rods, valves, and 1-3-4-2 spark flashes
    for (let i = 0; i < 4; i++) {
      const theta = crankAngle + THROW_PHASES[i];
      const pinY = CRANK_Y + CRANK_R * Math.cos(theta);
      const pinZ = CRANK_R * Math.sin(theta);
      const wristY = pinY + Math.sqrt(ROD_L * ROD_L - pinZ * pinZ);

      const pistonGroup = pistonRefs.current[i];
      if (pistonGroup) {
        pistonGroup.position.y = wristY;
      }

      const rodGroup = rodRefs.current[i];
      if (rodGroup) {
        rodGroup.position.set(CYL_X[i], (pinY + wristY) * 0.5, pinZ * 0.5);
        rodGroup.rotation.x = Math.atan2(-pinZ, wristY - pinY);
      }

      // Four-stroke phase in [0, 4π) relative to this cylinder's firing TDC
      const cyclePhase =
        (((crankAngle - FIRING_TDC[i]) % (Math.PI * 4)) + Math.PI * 4) %
        (Math.PI * 4);

      // Exhaust stroke: π .. 2π
      const exhaustLift =
        cyclePhase > Math.PI && cyclePhase < Math.PI * 2
          ? Math.sin(cyclePhase - Math.PI) * 0.14
          : 0;

      // Intake stroke: 2π .. 3π
      const intakeLift =
        cyclePhase > Math.PI * 2 && cyclePhase < Math.PI * 3
          ? Math.sin(cyclePhase - Math.PI * 2) * 0.14
          : 0;

      const inValveGroup = intakeValveRefs.current[i];
      if (inValveGroup) {
        inValveGroup.position.y = 1.62 - intakeLift;
      }
      const exValveGroup = exhaustValveRefs.current[i];
      if (exValveGroup) {
        exValveGroup.position.y = 1.62 - exhaustLift;
      }

      // Ignition spark & combustion glow during early power stroke (0 .. 0.72 rad)
      const sparkFlash =
        cyclePhase < 0.35
          ? 1 - cyclePhase / 0.35
          : cyclePhase > Math.PI * 4 - 0.1
            ? (cyclePhase - (Math.PI * 4 - 0.1)) / 0.1
            : 0;
      const combustionGlow =
        cyclePhase < 0.85 ? Math.max(0, 1 - cyclePhase / 0.85) : 0;

      const sparkMesh = sparkCoreRefs.current[i];
      if (sparkMesh) {
        const s = 0.001 + sparkFlash * 1.15;
        sparkMesh.scale.setScalar(s);
        const mat = sparkMesh.material as THREE.MeshBasicMaterial;
        mat.opacity = sparkFlash;
      }

      const domeMesh = combustionDomeRefs.current[i];
      if (domeMesh) {
        const mat = domeMesh.material as THREE.MeshBasicMaterial;
        if (cyclePhase < Math.PI) {
          // Power stroke (Amber)
          mat.color.set('#f59e0b');
          mat.opacity = 0.28 + combustionGlow * 0.55;
        } else if (cyclePhase < Math.PI * 2) {
          // Exhaust stroke (Terracotta Red)
          mat.color.set('#ef4444');
          mat.opacity = 0.32;
        } else if (cyclePhase < Math.PI * 3) {
          // Intake stroke (Sky Blue)
          mat.color.set('#38bdf8');
          mat.opacity = 0.34;
        } else {
          // Compression stroke (Cool Slate)
          mat.color.set('#94a3b8');
          mat.opacity = 0.24;
        }
        const strokeProgress = (cyclePhase % Math.PI) / Math.PI;
        domeMesh.scale.set(1, 0.45 + strokeProgress * 0.55, 1);
      }
    }

    // Update instanced roller timing chain links along closed curve
    const chainMesh = chainInstancedRef.current;
    if (chainMesh) {
      const chainProgress = (crankAngle * 0.042) % 1;
      for (let i = 0; i < CHAIN_LINK_COUNT; i++) {
        const u = (((i / CHAIN_LINK_COUNT) - chainProgress) % 1 + 1) % 1;
        geometries.chainCurve.getPointAt(u, chainPt);
        geometries.chainCurve.getTangentAt(u, chainTan);

        chainDummy.position.copy(chainPt);
        // Align link along chain tangent in YZ plane
        const angleX = Math.atan2(chainTan.z, chainTan.y);
        chainDummy.rotation.set(angleX, 0, 0);
        chainDummy.scale.set(1, 1, 1);
        chainDummy.updateMatrix();
        chainMesh.setMatrixAt(i, chainDummy.matrix);
      }
      chainMesh.instanceMatrix.needsUpdate = true;
    }

    // Suppress unused vector warning while keeping zero-alloc reference
    void chainUp;
  });

  const cutFaceColor = '#c84324'; // Museum cutaway machined section-rim vermilion

  return (
    <group position={[0, 0, 0]}>
      {/* 1. MUSEUM-GRADE OPAQUE OPEN-SECTION CYLINDER BLOCK, HEAD & CONTOURED SUMP */}
      <SelectablePart
        partId="engine-block"
        explodedOffset={PARTS_MAP['engine-block'].explodedOffset}
      >
        <group>
          {/* Rear Solid Cast-Aluminum Block Half (100% OPAQUE in Cutaway — zero fog in front of pistons!) */}
          <mesh
            position={[0, 0.25, cutawayMode ? -0.39 : 0]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[4.45, 1.75, cutawayMode ? 0.72 : 1.48]} />
            <meshStandardMaterial
              color="#94a3b8"
              metalness={0.68}
              roughness={0.38}
              bumpMap={textures?.castAluminum}
              bumpScale={0.016}
              emissive={blockVis.emissive}
              emissiveIntensity={blockVis.emissiveIntensity}
            />
            <Edges color={inkColor} threshold={28} />
          </mesh>

          {/* Left & Right Cutaway Side Wall Cheeks + Vermilion Section-Cut Rims */}
          {cutawayMode && (
            <>
              {[-2.14, 2.14].map((wx, idx) => (
                <group key={`block-cheek-${idx}`} position={[wx, 0.25, 0.34]}>
                  <mesh castShadow receiveShadow>
                    <boxGeometry args={[0.16, 1.75, 0.76]} />
                    <meshStandardMaterial
                      color="#94a3b8"
                      metalness={0.68}
                      roughness={0.38}
                      bumpMap={textures?.castAluminum}
                      bumpScale={0.016}
                    />
                  </mesh>
                  {/* Machined Cutaway Rim Face */}
                  <mesh position={[0, 0, 0.385]}>
                    <boxGeometry args={[0.145, 1.72, 0.016]} />
                    <meshStandardMaterial
                      color={cutFaceColor}
                      metalness={0.25}
                      roughness={0.45}
                    />
                  </mesh>
                </group>
              ))}

              {/* Pink G12+ Water-Jacket Coolant Cavities Between Cylinder Bores */}
              {[-1.1, 0, 1.1].map((jx, idx) => (
                <mesh key={`water-jacket-${idx}`} position={[jx, 0.56, -0.02]}>
                  <boxGeometry args={[0.16, 0.88, 0.045]} />
                  <meshStandardMaterial
                    color="#ec4899"
                    emissive="#be185d"
                    emissiveIntensity={0.28}
                    roughness={0.25}
                  />
                </mesh>
              ))}
            </>
          )}

          {/* 4 Honed Steel Cylinder Liners (Rear Open Half-Barrels in Cutaway — razor-sharp piston visibility!) */}
          {CYL_X.map((cx, idx) => (
            <group key={`liner-${idx}`} position={[cx, 0.52, 0]}>
              <mesh>
                <cylinderGeometry
                  args={[
                    0.425,
                    0.425,
                    1.24,
                    32,
                    1,
                    true,
                    cutawayMode ? Math.PI : 0,
                    cutawayMode ? Math.PI : Math.PI * 2,
                  ]}
                />
                <meshStandardMaterial
                  color="#475569"
                  metalness={0.88}
                  roughness={0.22}
                  bumpMap={textures?.brushedSteel}
                  bumpScale={0.006}
                  side={THREE.DoubleSide}
                />
              </mesh>
              {/* Machined Liner Lip Rim */}
              {cutawayMode && (
                <>
                  <mesh position={[-0.425, 0, 0]}>
                    <boxGeometry args={[0.032, 1.24, 0.035]} />
                    <meshStandardMaterial color={cutFaceColor} roughness={0.4} />
                  </mesh>
                  <mesh position={[0.425, 0, 0]}>
                    <boxGeometry args={[0.032, 1.24, 0.035]} />
                    <meshStandardMaterial color={cutFaceColor} roughness={0.4} />
                  </mesh>
                </>
              )}
            </group>
          ))}

          {/* 5 Cast Main Bearing Bulkhead Caps Beneath Crankshaft */}
          {[-2.15, -1.1, 0, 1.1, 2.15].map((bx, idx) => (
            <mesh key={`main-cap-${idx}`} position={[bx, -0.78, -0.18]} castShadow>
              <boxGeometry args={[0.16, 0.42, 0.62]} />
              <meshStandardMaterial
                color="#64748b"
                metalness={0.78}
                roughness={0.34}
              />
            </mesh>
          ))}

          {/* Multi-Layer Steel (MLS) Head Gasket Deck Plate */}
          <mesh position={[0, 1.14, cutawayMode ? -0.36 : 0]}>
            <boxGeometry args={[4.5, 0.055, cutawayMode ? 0.78 : 1.52]} />
            <meshStandardMaterial
              color="#0284c7"
              metalness={0.72}
              roughness={0.28}
            />
          </mesh>

          {/* Opaque Rear Cylinder Head Casting + Machined Cut Rim */}
          <mesh
            position={[0, 1.56, cutawayMode ? -0.39 : 0]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[4.48, 0.78, cutawayMode ? 0.72 : 1.5]} />
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.62}
              roughness={0.36}
              bumpMap={textures?.castAluminum}
              bumpScale={0.015}
              emissive={blockVis.emissive}
              emissiveIntensity={blockVis.emissiveIntensity}
            />
            <Edges color={inkColor} threshold={28} />
          </mesh>
          {cutawayMode && (
            <mesh position={[0, 1.56, -0.022]}>
              <boxGeometry args={[4.46, 0.08, 0.02]} />
              <meshStandardMaterial color={cutFaceColor} roughness={0.42} />
            </mesh>
          )}

          {/* Contoured Stepped Composite DOHC Valve Cover + 5W-40 Oil Filler Cap */}
          <mesh
            geometry={
              cutawayMode ? geometries.valveCoverCut : geometries.valveCoverFull
            }
            position={[0, 1.97, cutawayMode ? -0.74 : -0.72]}
            castShadow
          >
            <meshStandardMaterial
              color="#1e293b"
              metalness={0.28}
              roughness={0.58}
              bumpMap={textures?.rubberGrain}
              bumpScale={0.012}
              emissive={blockVis.emissive}
              emissiveIntensity={blockVis.emissiveIntensity}
            />
          </mesh>
          {/* Oil Filler Cap (Top-Left of Valve Cover) */}
          <group position={[-1.72, 2.38, -0.35]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.17, 0.16, 0.11, 20]} />
              <meshStandardMaterial color="#0f172a" roughness={0.45} metalness={0.25} />
            </mesh>
            <mesh position={[0, 0.06, 0]}>
              <boxGeometry args={[0.24, 0.035, 0.065]} />
              <meshStandardMaterial color="#f59e0b" roughness={0.4} />
            </mesh>
          </group>

          {/* Contoured Finned Cast-Aluminum Deep-Sump Oil Pan */}
          <mesh
            geometry={cutawayMode ? geometries.sumpCut : geometries.sumpFull}
            position={[0, -1.16, cutawayMode ? -0.34 : 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial
              color="#1e293b"
              metalness={0.58}
              roughness={0.42}
              bumpMap={textures?.stampedSteel}
              bumpScale={0.012}
              emissive={blockVis.emissive}
              emissiveIntensity={blockVis.emissiveIntensity}
            />
          </mesh>
          {/* External Sump Cooling Fins & 19mm Brass Sump Drain Plug */}
          {[-0.22, 0, 0.22].map((fz, idx) => (
            <mesh key={`sump-fin-${idx}`} position={[0.92, -1.56, -0.34 + fz]}>
              <boxGeometry args={[1.65, 0.04, 0.035]} />
              <meshStandardMaterial color="#334155" metalness={0.65} roughness={0.35} />
            </mesh>
          ))}
          <mesh position={[1.75, -1.53, -0.25]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.075, 0.075, 0.09, 6]} />
            <meshStandardMaterial color="#d97706" metalness={0.85} roughness={0.25} />
          </mesh>

          {/* Rich Amber 5W-40 Engine Oil Pool Visible in Sump Cutaway */}
          {cutawayMode && (
            <mesh position={[0.15, -1.34, 0.02]}>
              <boxGeometry args={[3.95, 0.22, 0.56]} />
              <meshStandardMaterial
                color="#d97706"
                emissive="#b45309"
                emissiveIntensity={0.24}
                roughness={0.18}
                transparent
                opacity={0.72}
                depthWrite={false}
              />
            </mesh>
          )}

          {/* Perimeter M6 / M8 Silver Hex Flange Bolts (Oil Pan & Valve Cover Rails) */}
          {geometries.sumpBolts.map(([bx, by, bz], idx) => (
            <mesh
              key={`sump-bolt-${idx}`}
              position={[bx, by, cutawayMode && bz > 0 ? -0.02 : bz]}
            >
              <cylinderGeometry args={[0.036, 0.036, 0.05, 6]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.2} />
            </mesh>
          ))}
          {geometries.coverBolts.map(([bx, by, bz], idx) => (
            <mesh
              key={`cover-bolt-${idx}`}
              position={[bx, by, cutawayMode && bz > 0 ? -0.04 : bz]}
            >
              <cylinderGeometry args={[0.032, 0.032, 0.045, 6]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.2} />
            </mesh>
          ))}

          {/* Rear & Side Cast Structural Webbing Ribs */}
          {[-1.65, -0.55, 0.55, 1.65].map((rx, idx) => (
            <mesh key={`rear-rib-${idx}`} position={[rx, 0.25, -0.77]}>
              <boxGeometry args={[0.09, 1.48, 0.06]} />
              <meshStandardMaterial
                color="#64748b"
                metalness={0.72}
                roughness={0.36}
              />
            </mesh>
          ))}
        </group>
      </SelectablePart>

      {/* 2. FORGED CRANKSHAFT & FLYWHEEL RING */}
      <SelectablePart
        partId="crankshaft"
        explodedOffset={PARTS_MAP['crankshaft'].explodedOffset}
      >
        <group position={[0, CRANK_Y, 0]}>
          <group ref={crankGroupRef}>
            {/* Main centerline journal shaft */}
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.13, 0.13, 4.95, 24]} />
              <meshStandardMaterial
                color="#cbd5e1"
                metalness={0.9}
                roughness={0.2}
                emissive={crankVis.emissive}
                emissiveIntensity={crankVis.emissiveIntensity}
              />
            </mesh>

            {/* 5 Main bearing journals */}
            {[-2.15, -1.1, 0, 1.1, 2.15].map((jx, idx) => (
              <mesh
                key={`main-j-${idx}`}
                position={[jx, 0, 0]}
                rotation={[0, 0, Math.PI / 2]}
              >
                <cylinderGeometry args={[0.18, 0.18, 0.14, 24]} />
                <meshStandardMaterial
                  color="#e2e8f0"
                  metalness={0.92}
                  roughness={0.16}
                  emissive={crankVis.emissive}
                  emissiveIntensity={crankVis.emissiveIntensity}
                />
              </mesh>
            ))}

            {/* 4 Offset crankpins + paired counterweight webs */}
            {CYL_X.map((cx, i) => {
              const phase = THROW_PHASES[i];
              const pinY = CRANK_R * Math.cos(phase);
              const pinZ = CRANK_R * Math.sin(phase);
              const webAngle = phase === 0 ? 0 : Math.PI;
              return (
                <group key={`throw-${i}`}>
                  {/* Crankpin */}
                  <mesh
                    position={[cx, pinY, pinZ]}
                    rotation={[0, 0, Math.PI / 2]}
                    castShadow
                  >
                    <cylinderGeometry args={[0.11, 0.11, 0.24, 20]} />
                    <meshStandardMaterial
                      color="#f1f5f9"
                      metalness={0.92}
                      roughness={0.18}
                      emissive={crankVis.emissive}
                      emissiveIntensity={crankVis.emissiveIntensity}
                    />
                  </mesh>

                  {/* Left & right counterweight webs */}
                  {[-0.2, 0.2].map((dx, wi) => (
                    <mesh
                      key={`web-${i}-${wi}`}
                      geometry={geometries.counterweight}
                      position={[cx + dx, 0, 0]}
                      rotation={[webAngle, Math.PI / 2, 0]}
                      castShadow
                    >
                      <meshStandardMaterial
                        color="#64748b"
                        metalness={0.85}
                        roughness={0.34}
                        bumpMap={textures?.brushedSteel}
                        bumpScale={0.008}
                        emissive={crankVis.emissive}
                        emissiveIntensity={crankVis.emissiveIntensity}
                      />
                      <Edges color={inkColor} threshold={22} />
                    </mesh>
                  ))}
                </group>
              );
            })}

            {/* Front 6PK Ribbed Harmonic Damper Crank Pulley */}
            <mesh
              geometry={geometries.damperPulley}
              position={[-2.62, 0, 0]}
              rotation={[0, 0, Math.PI / 2]}
              castShadow
            >
              <meshStandardMaterial
                color="#1e293b"
                metalness={0.72}
                roughness={0.35}
                emissive={crankVis.emissive}
                emissiveIntensity={crankVis.emissiveIntensity}
              />
            </mesh>

            {/* Rear Flywheel / 09G Flexplate & Ring Gear */}
            <group position={[2.42, 0, 0]}>
              <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
                <cylinderGeometry args={[0.72, 0.72, 0.08, 36]} />
                <meshStandardMaterial
                  color="#475569"
                  metalness={0.85}
                  roughness={0.32}
                  emissive={crankVis.emissive}
                  emissiveIntensity={crankVis.emissiveIntensity}
                />
              </mesh>
              <mesh rotation={[0, Math.PI / 2, 0]}>
                <torusGeometry args={[0.72, 0.035, 10, 40]} />
                <meshStandardMaterial
                  color="#94a3b8"
                  metalness={0.88}
                  roughness={0.25}
                  emissive={crankVis.emissive}
                  emissiveIntensity={crankVis.emissiveIntensity}
                />
              </mesh>
            </group>
          </group>
        </group>
      </SelectablePart>

      {/* 3. PISTONS & CONNECTING RODS (1-3-4-2) */}
      <SelectablePart
        partId="pistons-rods"
        explodedOffset={PARTS_MAP['pistons-rods'].explodedOffset}
      >
        <group>
          {CYL_X.map((cx, i) => (
            <group key={`piston-rod-${i}`}>
              {/* Piston Assembly */}
              <group
                ref={(el) => {
                  pistonRefs.current[i] = el;
                }}
                position={[cx, 0.5, 0]}
              >
                <mesh geometry={geometries.piston} castShadow>
                  <meshStandardMaterial
                    color="#e2e8f0"
                    metalness={0.86}
                    roughness={0.22}
                    bumpMap={textures?.brushedSteel}
                    bumpScale={0.008}
                    emissive={pistonVis.emissive}
                    emissiveIntensity={pistonVis.emissiveIntensity}
                  />
                  <Edges color={inkColor} threshold={24} />
                </mesh>
                {/* 2 Compression rings + 1 oil ring */}
                {[0.18, 0.14, 0.1].map((ry, ri) => (
                  <mesh
                    key={`ring-${i}-${ri}`}
                    position={[0, ry, 0]}
                    rotation={[Math.PI / 2, 0, 0]}
                  >
                    <torusGeometry args={[0.368, 0.008, 8, 28]} />
                    <meshStandardMaterial
                      color={ri === 2 ? '#f59e0b' : '#1e293b'}
                      metalness={0.8}
                      roughness={0.25}
                    />
                  </mesh>
                ))}
                {/* Wrist pin */}
                <mesh rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.075, 0.075, 0.56, 16]} />
                  <meshStandardMaterial
                    color="#94a3b8"
                    metalness={0.9}
                    roughness={0.2}
                  />
                </mesh>
              </group>

              {/* Connecting Rod Assembly */}
              <group
                ref={(el) => {
                  rodRefs.current[i] = el;
                }}
                position={[cx, -0.1, 0]}
              >
                {/* Tapered H-beam shank */}
                <mesh castShadow>
                  <boxGeometry args={[0.11, ROD_L - 0.14, 0.14]} />
                  <meshStandardMaterial
                    color="#94a3b8"
                    metalness={0.84}
                    roughness={0.32}
                    emissive={pistonVis.emissive}
                    emissiveIntensity={pistonVis.emissiveIntensity}
                  />
                </mesh>
                {/* Big-end crank journal housing */}
                <mesh
                  position={[0, -ROD_L * 0.5, 0]}
                  rotation={[0, 0, Math.PI / 2]}
                >
                  <cylinderGeometry args={[0.17, 0.17, 0.18, 20]} />
                  <meshStandardMaterial
                    color="#64748b"
                    metalness={0.85}
                    roughness={0.3}
                    emissive={pistonVis.emissive}
                    emissiveIntensity={pistonVis.emissiveIntensity}
                  />
                </mesh>
                {/* Bronze small-end wrist bushing */}
                <mesh
                  position={[0, ROD_L * 0.5, 0]}
                  rotation={[0, 0, Math.PI / 2]}
                >
                  <cylinderGeometry args={[0.105, 0.105, 0.16, 16]} />
                  <meshStandardMaterial
                    color="#d97706"
                    metalness={0.82}
                    roughness={0.28}
                  />
                </mesh>
              </group>
            </group>
          ))}
        </group>
      </SelectablePart>

      {/* 4. TIMING CHAIN, SPROCKETS & HYDRAULIC TENSIONER */}
      <SelectablePart
        partId="timing-chain"
        explodedOffset={PARTS_MAP['timing-chain'].explodedOffset}
      >
        <group>
          {/* Crankshaft drive sprocket (small, 1x speed) */}
          <mesh
            ref={crankSprocketRef}
            geometry={geometries.crankSprocket}
            position={[CHAIN_X, CRANK_Y, 0]}
            rotation={[0, Math.PI / 2, 0]}
            castShadow
          >
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.9}
              roughness={0.22}
              emissive={chainVis.emissive}
              emissiveIntensity={chainVis.emissiveIntensity}
            />
          </mesh>

          {/* Intake cam sprocket (2x size, 0.5x speed) */}
          <mesh
            ref={intakeSprocketRef}
            geometry={geometries.camSprocket}
            position={[CHAIN_X, CAM_Y, CAM_Z]}
            rotation={[0, Math.PI / 2, 0]}
            castShadow
          >
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.88}
              roughness={0.24}
              emissive={chainVis.emissive}
              emissiveIntensity={chainVis.emissiveIntensity}
            />
          </mesh>

          {/* Exhaust cam sprocket (2x size, 0.5x speed) */}
          <mesh
            ref={exhaustSprocketRef}
            geometry={geometries.camSprocket}
            position={[CHAIN_X, CAM_Y, -CAM_Z]}
            rotation={[0, Math.PI / 2, 0]}
            castShadow
          >
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.88}
              roughness={0.24}
              emissive={chainVis.emissive}
              emissiveIntensity={chainVis.emissiveIntensity}
            />
          </mesh>

          {/* Instanced moving steel roller timing chain links */}
          <instancedMesh
            ref={chainInstancedRef}
            args={[undefined, undefined, CHAIN_LINK_COUNT]}
            castShadow
          >
            <boxGeometry args={[0.11, 0.135, 0.075]} />
            <meshStandardMaterial
              color="#94a3b8"
              metalness={0.9}
              roughness={0.25}
              emissive={chainVis.emissive}
              emissiveIntensity={chainVis.emissiveIntensity}
            />
          </instancedMesh>

          {/* Nylon Timing Chain Guides */}
          <mesh geometry={geometries.guideGeoLeft}>
            <meshStandardMaterial
              color="#b45309"
              metalness={0.15}
              roughness={0.65}
              emissive={chainVis.emissive}
              emissiveIntensity={chainVis.emissiveIntensity}
            />
          </mesh>
          <mesh geometry={geometries.guideGeoRight}>
            <meshStandardMaterial
              color="#b45309"
              metalness={0.15}
              roughness={0.65}
              emissive={chainVis.emissive}
              emissiveIntensity={chainVis.emissiveIntensity}
            />
          </mesh>

          {/* Hydraulic Chain Tensioner body + plunger */}
          <group position={[CHAIN_X, 0.58, 0.62]} rotation={[Math.PI / 2, 0, 0]}>
            <mesh>
              <cylinderGeometry args={[0.09, 0.09, 0.32, 16]} />
              <meshStandardMaterial
                color="#e2e8f0"
                metalness={0.85}
                roughness={0.25}
                emissive={chainVis.emissive}
                emissiveIntensity={chainVis.emissiveIntensity}
              />
            </mesh>
            <mesh position={[0, -0.2, 0]}>
              <cylinderGeometry args={[0.045, 0.045, 0.18, 12]} />
              <meshStandardMaterial
                color="#38bdf8"
                metalness={0.8}
                roughness={0.2}
              />
            </mesh>
          </group>
        </group>
      </SelectablePart>

      {/* 5. TWIN OVERHEAD CAMSHAFTS & 16V VALVETRAIN */}
      <SelectablePart
        partId="camshafts"
        explodedOffset={PARTS_MAP['camshafts'].explodedOffset}
      >
        <group>
          {/* Intake Camshaft (+Z) */}
          <group ref={intakeCamRef} position={[0, CAM_Y, CAM_Z]}>
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.075, 0.075, 4.75, 20]} />
              <meshStandardMaterial
                color="#cbd5e1"
                metalness={0.9}
                roughness={0.2}
                emissive={camVis.emissive}
                emissiveIntensity={camVis.emissiveIntensity}
              />
            </mesh>
            {CYL_X.map((cx, i) =>
              [-0.14, 0.14].map((dx, vi) => (
                <mesh
                  key={`in-lobe-${i}-${vi}`}
                  geometry={geometries.camLobe}
                  position={[cx + dx, 0, 0]}
                  rotation={[0, Math.PI / 2, -FIRING_TDC[i] * 0.5 + Math.PI * 1.25]}
                >
                  <meshStandardMaterial
                    color="#e2e8f0"
                    metalness={0.92}
                    roughness={0.18}
                    emissive={camVis.emissive}
                    emissiveIntensity={camVis.emissiveIntensity}
                  />
                </mesh>
              ))
            )}
          </group>

          {/* Exhaust Camshaft (-Z) */}
          <group ref={exhaustCamRef} position={[0, CAM_Y, -CAM_Z]}>
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.075, 0.075, 4.75, 20]} />
              <meshStandardMaterial
                color="#cbd5e1"
                metalness={0.9}
                roughness={0.2}
                emissive={camVis.emissive}
                emissiveIntensity={camVis.emissiveIntensity}
              />
            </mesh>
            {CYL_X.map((cx, i) =>
              [-0.14, 0.14].map((dx, vi) => (
                <mesh
                  key={`ex-lobe-${i}-${vi}`}
                  geometry={geometries.camLobe}
                  position={[cx + dx, 0, 0]}
                  rotation={[0, Math.PI / 2, -FIRING_TDC[i] * 0.5 + Math.PI * 0.75]}
                >
                  <meshStandardMaterial
                    color="#e2e8f0"
                    metalness={0.92}
                    roughness={0.18}
                    emissive={camVis.emissive}
                    emissiveIntensity={camVis.emissiveIntensity}
                  />
                </mesh>
              ))
            )}
          </group>

          {/* 16 Animated Valves (2 Intake + 2 Exhaust per cylinder) */}
          {CYL_X.map((cx, i) => (
            <group key={`valves-cyl-${i}`}>
              {/* Intake valve pair */}
              <group
                ref={(el) => {
                  intakeValveRefs.current[i] = el;
                }}
                position={[cx, 1.62, 0.22]}
                rotation={[0.2, 0, 0]}
              >
                {[-0.14, 0.14].map((dx, vi) => (
                  <group key={`iv-${i}-${vi}`} position={[dx, 0, 0]}>
                    <mesh>
                      <cylinderGeometry args={[0.02, 0.02, 0.44, 10]} />
                      <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.2} />
                    </mesh>
                    <mesh position={[0, 0.12, 0]} geometry={geometries.valveSpring}>
                      <meshStandardMaterial color="#334155" metalness={0.88} roughness={0.22} />
                    </mesh>
                    <mesh position={[0, -0.22, 0]}>
                      <cylinderGeometry args={[0.025, 0.1, 0.04, 14]} />
                      <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.25} />
                    </mesh>
                  </group>
                ))}
              </group>

              {/* Exhaust valve pair */}
              <group
                ref={(el) => {
                  exhaustValveRefs.current[i] = el;
                }}
                position={[cx, 1.62, -0.22]}
                rotation={[-0.2, 0, 0]}
              >
                {[-0.14, 0.14].map((dx, vi) => (
                  <group key={`ev-${i}-${vi}`} position={[dx, 0, 0]}>
                    <mesh>
                      <cylinderGeometry args={[0.02, 0.02, 0.44, 10]} />
                      <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.2} />
                    </mesh>
                    <mesh position={[0, 0.12, 0]} geometry={geometries.valveSpring}>
                      <meshStandardMaterial color="#334155" metalness={0.88} roughness={0.22} />
                    </mesh>
                    <mesh position={[0, -0.22, 0]}>
                      <cylinderGeometry args={[0.025, 0.095, 0.04, 14]} />
                      <meshStandardMaterial color="#d97706" metalness={0.8} roughness={0.3} />
                    </mesh>
                  </group>
                ))}
              </group>
            </group>
          ))}
        </group>
      </SelectablePart>

      {/* 6. COIL-ON-PLUG IGNITION COILS & 1-3-4-2 SPARK PULSES */}
      <SelectablePart
        partId="ignition-coils"
        explodedOffset={PARTS_MAP['ignition-coils'].explodedOffset}
      >
        <group>
          {/* Longitudinal ignition harness loom */}
          <mesh position={[0, 2.66, 0.14]}>
            <boxGeometry args={[3.7, 0.06, 0.08]} />
            <meshStandardMaterial
              color="#1e293b"
              metalness={0.2}
              roughness={0.75}
              emissive={coilVis.emissive}
              emissiveIntensity={coilVis.emissiveIntensity}
            />
          </mesh>

          {CYL_X.map((cx, i) => (
            <group key={`coil-${i}`} position={[cx, 0, 0]}>
              {/* Red-top VW coil cap */}
              <mesh position={[0, 2.68, 0]} castShadow>
                <boxGeometry args={[0.24, 0.1, 0.24]} />
                <meshStandardMaterial
                  color="#dc2626"
                  metalness={0.25}
                  roughness={0.45}
                  emissive={coilVis.emissive}
                  emissiveIntensity={coilVis.emissiveIntensity}
                />
              </mesh>
              {/* Pencil coil stalk */}
              <mesh position={[0, 2.2, 0]}>
                <cylinderGeometry args={[0.07, 0.06, 0.88, 14]} />
                <meshStandardMaterial
                  color="#0f172a"
                  metalness={0.3}
                  roughness={0.6}
                  emissive={coilVis.emissive}
                  emissiveIntensity={coilVis.emissiveIntensity}
                />
              </mesh>
              {/* White ceramic spark plug insulator + electrode tip */}
              <mesh position={[0, 1.66, 0]}>
                <cylinderGeometry args={[0.045, 0.045, 0.26, 12]} />
                <meshStandardMaterial color="#f8fafc" roughness={0.3} />
              </mesh>
              <mesh position={[0, 1.48, 0]}>
                <cylinderGeometry args={[0.025, 0.015, 0.12, 10]} />
                <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
              </mesh>

              {/* Timed Electric Spark Core */}
              <mesh
                ref={(el) => {
                  sparkCoreRefs.current[i] = el;
                }}
                position={[0, 1.38, 0]}
              >
                <sphereGeometry args={[0.09, 12, 12]} />
                <meshBasicMaterial color="#7dd3fc" transparent opacity={0} />
              </mesh>

              {/* Timed Combustion Flame Dome */}
              <mesh
                ref={(el) => {
                  combustionDomeRefs.current[i] = el;
                }}
                position={[0, 1.15, 0]}
              >
                <cylinderGeometry args={[0.34, 0.36, 0.34, 20]} />
                <meshBasicMaterial
                  color="#f97316"
                  transparent
                  opacity={0}
                  depthWrite={false}
                />
              </mesh>
            </group>
          ))}
        </group>
      </SelectablePart>

      {/* 7. COMPOSITE INTAKE MANIFOLD & PLENUM */}
      <SelectablePart
        partId="intake-manifold"
        explodedOffset={PARTS_MAP['intake-manifold'].explodedOffset}
      >
        <group>
          {/* Head mounting flange */}
          <mesh position={[0, 1.38, 0.76]} castShadow>
            <boxGeometry args={[3.95, 0.24, 0.08]} />
            <meshStandardMaterial
              color="#334155"
              metalness={0.4}
              roughness={0.55}
              emissive={intakeVis.emissive}
              emissiveIntensity={intakeVis.emissiveIntensity}
            />
          </mesh>

          {/* 4 Tuned polyamide runners */}
          {geometries.intakeRunners.map((geo, idx) => (
            <mesh key={`in-run-${idx}`} geometry={geo} castShadow>
              <meshStandardMaterial
                color="#1e293b"
                metalness={0.18}
                roughness={0.68}
                emissive={intakeVis.emissive}
                emissiveIntensity={intakeVis.emissiveIntensity}
              />
            </mesh>
          ))}

          {/* Main Intake Plenum Chamber */}
          <mesh
            position={[0, 1.12, 1.64]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
          >
            <capsuleGeometry args={[0.28, 2.35, 12, 24]} />
            <meshStandardMaterial
              color="#0f172a"
              metalness={0.18}
              roughness={0.72}
              emissive={intakeVis.emissive}
              emissiveIntensity={intakeVis.emissiveIntensity}
            />
          </mesh>

          {/* J338 Electronic Throttle Body Flange + Brass Butterfly */}
          <group position={[-1.65, 1.12, 1.64]} rotation={[0, 0, Math.PI / 2]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.24, 0.24, 0.34, 24]} />
              <meshStandardMaterial
                color="#cbd5e1"
                metalness={0.85}
                roughness={0.28}
                emissive={intakeVis.emissive}
                emissiveIntensity={intakeVis.emissiveIntensity}
              />
            </mesh>
            <mesh position={[0, -0.15, 0]}>
              <cylinderGeometry args={[0.17, 0.17, 0.02, 20]} />
              <meshStandardMaterial
                color="#d97706"
                metalness={0.85}
                roughness={0.25}
              />
            </mesh>
          </group>
        </group>
      </SelectablePart>

      {/* 8. TUBULAR EXHAUST MANIFOLD & PRE-CAT COLLECTOR */}
      <SelectablePart
        partId="exhaust-manifold"
        explodedOffset={PARTS_MAP['exhaust-manifold'].explodedOffset}
      >
        <group>
          {/* Exhaust head flange */}
          <mesh position={[0, 1.32, -0.76]} castShadow>
            <boxGeometry args={[3.9, 0.22, 0.07]} />
            <meshStandardMaterial
              color="#78716c"
              metalness={0.8}
              roughness={0.38}
              emissive={exhaustVis.emissive}
              emissiveIntensity={exhaustVis.emissiveIntensity}
            />
          </mesh>

          {/* 4-into-1 Heat-tinted exhaust primaries */}
          {geometries.exhaustRunners.map((geo, idx) => (
            <mesh key={`ex-run-${idx}`} geometry={geo} castShadow>
              <meshStandardMaterial
                color="#a16207"
                metalness={0.82}
                roughness={0.32}
                emissive={exhaustVis.emissive}
                emissiveIntensity={exhaustVis.emissiveIntensity}
              />
            </mesh>
          ))}

          {/* Close-coupled Pre-Cat Collector Body */}
          <mesh position={[0, 0.02, -1.48]} castShadow>
            <cylinderGeometry args={[0.28, 0.24, 0.85, 24]} />
            <meshStandardMaterial
              color="#94a3b8"
              metalness={0.85}
              roughness={0.3}
              emissive={exhaustVis.emissive}
              emissiveIntensity={exhaustVis.emissiveIntensity}
            />
          </mesh>

          {/* Downstream Collector Pipe */}
          <mesh position={[0, -0.58, -1.48]}>
            <cylinderGeometry args={[0.12, 0.12, 0.45, 18]} />
            <meshStandardMaterial
              color="#78716c"
              metalness={0.82}
              roughness={0.35}
              emissive={exhaustVis.emissive}
              emissiveIntensity={exhaustVis.emissiveIntensity}
            />
          </mesh>

          {/* G39 Upstream Lambda / O2 Sensor Probe */}
          <group position={[0.25, 0.56, -1.52]} rotation={[0.45, 0, -0.65]}>
            <mesh>
              <cylinderGeometry args={[0.045, 0.045, 0.26, 12]} />
              <meshStandardMaterial
                color="#e2e8f0"
                metalness={0.88}
                roughness={0.22}
                emissive={exhaustVis.emissive}
                emissiveIntensity={exhaustVis.emissiveIntensity}
              />
            </mesh>
            <mesh position={[0, 0.16, 0]}>
              <cylinderGeometry args={[0.032, 0.032, 0.1, 10]} />
              <meshStandardMaterial color="#38bdf8" roughness={0.5} />
            </mesh>
          </group>
        </group>
      </SelectablePart>
    </group>
  );
}
