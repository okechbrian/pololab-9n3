'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { gearbox09gModule } from '@/data/modules/gearbox09g';
import { usePoloStore } from '@/store/usePoloStore';
import SelectablePart, { usePartVisualState } from '../SelectablePart';
import { useStudioTextures } from '../proceduralTextures';
import { generateCircleBoltRing, generateRectBoltRing } from '../cadLibrary';

const CENTER_Y = 0.55;
const Z_SUN = 18;
const Z_PLANET = 12;
const Z_RING = 42;
const R_SUN = 0.25;
const R_PLANET = (R_SUN * Z_PLANET) / Z_SUN;
const R_RING = (R_SUN * Z_RING) / Z_SUN;
const CARRIER_R = R_SUN + R_PLANET;
const ATF_PARTICLE_COUNT = 26;

const PARTS_MAP = Object.fromEntries(
  gearbox09gModule.parts.map((part) => [part.id, part])
);

const SOLENOID_SPECS = [
  { id: 'N91', x: -0.45, y: -0.12, color: '#38bdf8' },
  { id: 'N92', x: -0.2, y: -0.12, color: '#f59e0b' },
  { id: 'N93', x: 0.05, y: -0.12, color: '#ef4444' },
  { id: 'N282', x: 0.3, y: -0.12, color: '#22c55e' },
  { id: 'N283', x: 0.55, y: -0.12, color: '#a855f7' },
  { id: 'N90', x: 0.8, y: -0.12, color: '#eab308' },
] as const;

function createExternalGearGeometry(
  pitchRadius: number,
  teeth: number,
  thickness: number,
  boreRadius: number
) {
  const shape = new THREE.Shape();
  const outerR = pitchRadius + 0.032;
  const rootR = pitchRadius - 0.025;
  const steps = teeth * 2;

  for (let i = 0; i <= steps; i++) {
    const angle = (i / steps) * Math.PI * 2;
    const r = i % 2 === 0 ? outerR : rootR;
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
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 1,
  });
  geo.center();
  return geo;
}

function createInternalRingGearGeometry(
  pitchRadius: number,
  outerRadius: number,
  teeth: number,
  thickness: number
) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerRadius, 0, Math.PI * 2, false);

  const innerHole = new THREE.Path();
  const tipR = pitchRadius - 0.026;
  const rootR = pitchRadius + 0.026;
  const steps = teeth * 2;

  for (let i = 0; i <= steps; i++) {
    const angle = (i / steps) * Math.PI * 2;
    const r = i % 2 === 0 ? tipR : rootR;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) innerHole.moveTo(x, y);
    else innerHole.lineTo(x, y);
  }
  innerHole.closePath();
  shape.holes.push(innerHole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 1,
  });
  geo.center();
  return geo;
}

function createTorqueConverterShellGeometry() {
  const pts = [
    new THREE.Vector2(0.18, -0.44),
    new THREE.Vector2(0.76, -0.42),
    new THREE.Vector2(0.92, -0.25),
    new THREE.Vector2(0.94, 0.0),
    new THREE.Vector2(0.9, 0.25),
    new THREE.Vector2(0.72, 0.42),
    new THREE.Vector2(0.24, 0.42),
  ];
  // 245-degree cutaway sweep so impeller/stator/turbine remain clearly visible
  return new THREE.LatheGeometry(pts, 32, Math.PI * 0.35, Math.PI * 1.38);
}

export default function Gearbox09gAssembly() {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const speed = usePoloStore((s) => s.speed);
  const cutawayMode = usePoloStore((s) => s.cutawayMode);
  const theme = usePoloStore((s) => s.theme);
  const gearboxSim = usePoloStore((s) => s.gearboxSim);
  const rightTab = usePoloStore((s) => s.rightTab);
  const textures = useStudioTextures();
  const inkColor = theme === 'light' ? '#1e293b' : '#38bdf8';

  // Visual selection states
  const caseVis = usePartVisualState('bellhousing-case');
  const tcVis = usePartVisualState('torque-converter');
  const planetVis = usePartVisualState('planetary-gearset');
  const valveVis = usePartVisualState('valve-body');
  const solenoidVis = usePartVisualState('shift-solenoids');
  const coolerVis = usePartVisualState('atf-cooler-loop');
  const diffVis = usePartVisualState('output-differential');

  // Animation refs
  const inputAngleRef = useRef(0);
  const impellerRef = useRef<THREE.Group>(null);
  const statorRef = useRef<THREE.Group>(null);
  const turbineRef = useRef<THREE.Group>(null);
  const sunGroupRef = useRef<THREE.Group>(null);
  const carrierGroupRef = useRef<THREE.Group>(null);
  const ringGroupRef = useRef<THREE.Group>(null);
  const planetGearRefs = useRef<(THREE.Group | null)[]>([]);
  const clutchDrumRef = useRef<THREE.Group>(null);
  const finalDriveRef = useRef<THREE.Group>(null);
  const pinionRef = useRef<THREE.Group>(null);
  const hotParticlesRef = useRef<THREE.InstancedMesh>(null);
  const coolParticlesRef = useRef<THREE.InstancedMesh>(null);
  const solenoidRingRefs = useRef<(THREE.Mesh | null)[]>([]);
  const fluidPoolRef = useRef<THREE.Mesh>(null);
  const standpipeGroupRef = useRef<THREE.Group>(null);
  const drainPlugGroupRef = useRef<THREE.Group>(null);
  const dripStreamRef = useRef<THREE.InstancedMesh>(null);
  const fillPulseRef = useRef<THREE.InstancedMesh>(null);
  const topFillPulseRef = useRef<THREE.InstancedMesh>(null);
  const dangerRingRef = useRef<THREE.Mesh>(null);
  const fluidLevelAnimRef = useRef(0.24);
  const serviceTimeRef = useRef(0);

  // Reusable scratch objects (zero per-frame allocations)
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const pt = useMemo(() => new THREE.Vector3(), []);

  const geometries = useMemo(() => {
    const tcShell = createTorqueConverterShellGeometry();
    const sunGear = createExternalGearGeometry(R_SUN, Z_SUN, 0.22, 0.085);
    const planetGear = createExternalGearGeometry(R_PLANET, Z_PLANET, 0.2, 0.05);
    const ringGear = createInternalRingGearGeometry(R_RING, 0.74, Z_RING, 0.24);
    const finalGear = createExternalGearGeometry(0.68, 36, 0.18, 0.14);
    const pinionGear = createExternalGearGeometry(0.32, 17, 0.2, 0.09);

    const hotCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.55, 0.05, -0.52),
      new THREE.Vector3(-1.42, 0.85, -0.78),
      new THREE.Vector3(-1.12, 1.54, -0.58),
      new THREE.Vector3(-0.72, 1.62, -0.18),
    ]);
    const hotTube = new THREE.TubeGeometry(hotCurve, 28, 0.042, 10, false);

    const coolCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.04, 1.62, -0.18),
      new THREE.Vector3(0.45, 1.48, -0.45),
      new THREE.Vector3(0.62, 0.72, -0.25),
      new THREE.Vector3(0.48, -0.12, 0.34),
    ]);
    const coolTube = new THREE.TubeGeometry(coolCurve, 28, 0.042, 10, false);

    const fillHoseCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.55, -1.52, 1.32),
      new THREE.Vector3(1.12, -1.32, 1.05),
      new THREE.Vector3(0.74, -1.06, 0.82),
      new THREE.Vector3(0.65, -0.82, 0.72),
    ]);
    const fillHoseTube = new THREE.TubeGeometry(
      fillHoseCurve,
      20,
      0.032,
      10,
      false,
    );

    const bellBolts = generateCircleBoltRing(1.34, 9, -2.68, CENTER_Y, Math.PI * 0.45, Math.PI * 1.15);
    const panBolts = generateRectBoltRing(1.96, 1.32, -0.36, 5, 3, true);

    return {
      tcShell,
      sunGear,
      planetGear,
      ringGear,
      finalGear,
      pinionGear,
      hotCurve,
      hotTube,
      coolCurve,
      coolTube,
      fillHoseCurve,
      fillHoseTube,
      bellBolts,
      panBolts,
    };
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    serviceTimeRef.current += dt;
    const isServiceMode = rightTab === 'service';
    const effectiveRun = isServiceMode ? gearboxSim.engineRunning : isPlaying;
    if (effectiveRun) {
      inputAngleRef.current += dt * speed * 3.4;
    }

    const inputAngle = inputAngleRef.current;
    // Realistic hydrodynamic slip across torque converter elements
    const turbineAngle = inputAngle * 0.78;
    const statorAngle = inputAngle * 0.28;

    if (impellerRef.current) impellerRef.current.rotation.x = inputAngle;
    if (statorRef.current) statorRef.current.rotation.x = statorAngle;
    if (turbineRef.current) turbineRef.current.rotation.x = turbineAngle;

    // Exact Willis planetary gear kinematics (Z_S=18, Z_P=12, Z_R=42)
    const ringAngle = -0.15 * turbineAngle;
    const carrierAngle =
      (Z_SUN * turbineAngle + Z_RING * ringAngle) / (Z_SUN + Z_RING);
    const planetSpin = -(Z_SUN / Z_PLANET) * (turbineAngle - carrierAngle);

    if (sunGroupRef.current) sunGroupRef.current.rotation.x = turbineAngle;
    if (carrierGroupRef.current) carrierGroupRef.current.rotation.x = carrierAngle;
    if (ringGroupRef.current) ringGroupRef.current.rotation.x = ringAngle;

    for (let i = 0; i < 4; i++) {
      const pGroup = planetGearRefs.current[i];
      if (pGroup) pGroup.rotation.x = planetSpin;
    }

    if (clutchDrumRef.current) clutchDrumRef.current.rotation.x = carrierAngle;
    if (finalDriveRef.current) finalDriveRef.current.rotation.x = carrierAngle;
    if (pinionRef.current) pinionRef.current.rotation.x = -2.1 * carrierAngle;

    // Animated JWS 3309 ATF fluid flow particles
    const flowPhase = (inputAngle * 0.075) % 1;
    if (hotParticlesRef.current) {
      for (let i = 0; i < ATF_PARTICLE_COUNT; i++) {
        const u = (i / ATF_PARTICLE_COUNT + flowPhase) % 1;
        geometries.hotCurve.getPointAt(u, pt);
        dummy.position.copy(pt);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        hotParticlesRef.current.setMatrixAt(i, dummy.matrix);
      }
      hotParticlesRef.current.instanceMatrix.needsUpdate = true;
    }

    if (coolParticlesRef.current) {
      for (let i = 0; i < ATF_PARTICLE_COUNT; i++) {
        const u = (i / ATF_PARTICLE_COUNT + flowPhase) % 1;
        geometries.coolCurve.getPointAt(u, pt);
        dummy.position.copy(pt);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        coolParticlesRef.current.setMatrixAt(i, dummy.matrix);
      }
      coolParticlesRef.current.instanceMatrix.needsUpdate = true;
    }

    // Subtle sequential solenoid modulation indicator
    for (let i = 0; i < SOLENOID_SPECS.length; i++) {
      const mesh = solenoidRingRefs.current[i];
      if (!mesh) continue;
      const pulse = 0.5 + 0.5 * Math.sin(inputAngle * 1.4 - i * 0.95);
      const mat = mesh.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.25 + pulse * 0.65;
    }

    // Interactive 09G Sump Pan Fluid, Standpipe, Drain Plug & Fill Hose animation
    const thermalExpansion = ((gearboxSim.atfTempC - 25) / 50) * 0.055;
    const converterDrainBack = gearboxSim.engineRunning ? 0 : 0.065;
    const rawHeight =
      Math.max(0.015, (gearboxSim.fluidLiters / 4.2) * 0.34) +
      thermalExpansion +
      converterDrainBack;
    const targetFluidHeight = Math.min(0.4, Math.max(0.015, rawHeight));
    fluidLevelAnimRef.current = THREE.MathUtils.lerp(
      fluidLevelAnimRef.current,
      targetFluidHeight,
      Math.min(1, dt * 6),
    );
    if (fluidPoolRef.current) {
      fluidPoolRef.current.scale.y = fluidLevelAnimRef.current;
      fluidPoolRef.current.position.y = -0.795 + fluidLevelAnimRef.current * 0.5;
    }

    if (standpipeGroupRef.current) {
      const targetY = gearboxSim.standpipeInstalled ? -0.68 : -1.24;
      const targetRotZ = gearboxSim.standpipeInstalled ? 0 : 0.22;
      standpipeGroupRef.current.position.y = THREE.MathUtils.lerp(
        standpipeGroupRef.current.position.y,
        targetY,
        Math.min(1, dt * 7),
      );
      standpipeGroupRef.current.rotation.z = THREE.MathUtils.lerp(
        standpipeGroupRef.current.rotation.z,
        targetRotZ,
        Math.min(1, dt * 7),
      );
    }

    if (drainPlugGroupRef.current) {
      const targetY = gearboxSim.drainPlugOpen ? -1.32 : -0.822;
      const targetX = gearboxSim.drainPlugOpen ? 0.96 : 0.65;
      const targetZ = gearboxSim.drainPlugOpen ? 0.95 : 0.72;
      drainPlugGroupRef.current.position.y = THREE.MathUtils.lerp(
        drainPlugGroupRef.current.position.y,
        targetY,
        Math.min(1, dt * 8),
      );
      drainPlugGroupRef.current.position.x = THREE.MathUtils.lerp(
        drainPlugGroupRef.current.position.x,
        targetX,
        Math.min(1, dt * 8),
      );
      drainPlugGroupRef.current.position.z = THREE.MathUtils.lerp(
        drainPlugGroupRef.current.position.z,
        targetZ,
        Math.min(1, dt * 8),
      );
    }

    // Drain / overflow drip droplets beneath standpipe
    const outletHeight = gearboxSim.standpipeInstalled ? 0.22 : 0.025;
    const isDraining =
      gearboxSim.drainPlugOpen &&
      !gearboxSim.fillHoseConnected &&
      fluidLevelAnimRef.current > outletHeight - 0.01;
    if (dripStreamRef.current) {
      for (let i = 0; i < 12; i++) {
        if (!isDraining) {
          dummy.position.set(0, -10, 0);
          dummy.scale.setScalar(0.001);
        } else {
          const u = (i / 12 + serviceTimeRef.current * 1.35) % 1;
          dummy.position.set(0.65, -0.84 - u * 0.78, 0.72);
          dummy.scale.set(
            gearboxSim.standpipeInstalled ? 0.75 : 1.35,
            1.3,
            gearboxSim.standpipeInstalled ? 0.75 : 1.35,
          );
        }
        dummy.updateMatrix();
        dripStreamRef.current.setMatrixAt(i, dummy.matrix);
      }
      dripStreamRef.current.instanceMatrix.needsUpdate = true;
    }

    // Upward fill-pump flow particles through M10x1.0 hose
    if (fillPulseRef.current) {
      for (let i = 0; i < 10; i++) {
        if (!gearboxSim.fillHoseConnected) {
          dummy.position.set(0, -10, 0);
          dummy.scale.setScalar(0.001);
        } else {
          const u = (i / 10 + serviceTimeRef.current * 0.9) % 1;
          geometries.fillHoseCurve.getPointAt(u, pt);
          dummy.position.copy(pt);
          dummy.scale.setScalar(1);
        }
        dummy.updateMatrix();
        fillPulseRef.current.setMatrixAt(i, dummy.matrix);
      }
      fillPulseRef.current.instanceMatrix.needsUpdate = true;
    }

    // Downward gravity flow particles through safe Top Breather / G38 shortcut port
    if (topFillPulseRef.current) {
      for (let i = 0; i < 8; i++) {
        if (!gearboxSim.topFillActive) {
          dummy.position.set(0, -10, 0);
          dummy.scale.setScalar(0.001);
        } else {
          const u = (i / 8 + serviceTimeRef.current * 1.15) % 1;
          dummy.position.set(0.68, 2.08 - u * 0.72, 0.16);
          dummy.scale.setScalar(0.95);
        }
        dummy.updateMatrix();
        topFillPulseRef.current.setMatrixAt(i, dummy.matrix);
      }
      topFillPulseRef.current.instanceMatrix.needsUpdate = true;
    }

    // Pulse the red NEVER-FILL Flywheel Inspection Window warning ring in Service mode
    if (dangerRingRef.current) {
      const mat = dangerRingRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity =
        rightTab === 'service'
          ? 0.45 + 0.45 * Math.sin(serviceTimeRef.current * 5.0)
          : 0.15;
    }
  });

  const cutRimColor = '#c84324';

  return (
    <group position={[0, 0, 0]}>
      {/* 1. MUSEUM-GRADE OPAQUE OPEN-SECTION BELLHOUSING, CASE & CONTOURED OIL PAN */}
      <SelectablePart
        partId="bellhousing-case"
        explodedOffset={PARTS_MAP['bellhousing-case'].explodedOffset}
      >
        <group>
          {/* Opaque Open-Section Bellhousing Flare (-X side, bolts to 1.6L BTS) */}
          <mesh
            position={[-2.02, CENTER_Y, 0]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
            receiveShadow
          >
            <cylinderGeometry
              args={[
                0.96,
                1.32,
                1.36,
                36,
                1,
                true,
                cutawayMode ? Math.PI * 0.55 : 0,
                cutawayMode ? Math.PI * 1.12 : Math.PI * 2,
              ]}
            />
            <meshStandardMaterial
              color="#94a3b8"
              metalness={0.7}
              roughness={0.36}
              bumpMap={textures?.castAluminum}
              bumpScale={0.016}
              side={THREE.DoubleSide}
              emissive={caseVis.emissive}
              emissiveIntensity={caseVis.emissiveIntensity}
            />
          </mesh>

          {/* M10 Bellhousing Mounting Flange Collar + Silver Hex Bolts */}
          <mesh
            position={[-2.68, CENTER_Y, 0]}
            rotation={[0, Math.PI / 2, 0]}
            castShadow
          >
            <torusGeometry
              args={[
                1.33,
                0.065,
                10,
                32,
                cutawayMode ? Math.PI * 1.15 : Math.PI * 2,
              ]}
            />
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.76}
              roughness={0.3}
            />
          </mesh>
          {geometries.bellBolts.map(([bx, by, bz], idx) => (
            <mesh
              key={`bell-bolt-${idx}`}
              position={[bx - 0.04, by, bz]}
              rotation={[0, 0, Math.PI / 2]}
            >
              <cylinderGeometry args={[0.042, 0.042, 0.07, 6]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.2} />
            </mesh>
          ))}

          {/* Opaque Open-Section Main Planetary Gearcase Barrel */}
          <mesh
            position={[0.32, CENTER_Y, 0]}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
            receiveShadow
          >
            <cylinderGeometry
              args={[
                0.92,
                0.96,
                3.32,
                36,
                1,
                true,
                cutawayMode ? Math.PI * 0.55 : 0,
                cutawayMode ? Math.PI * 1.12 : Math.PI * 2,
              ]}
            />
            <meshStandardMaterial
              color="#94a3b8"
              metalness={0.7}
              roughness={0.36}
              bumpMap={textures?.castAluminum}
              bumpScale={0.016}
              side={THREE.DoubleSide}
              emissive={caseVis.emissive}
              emissiveIntensity={caseVis.emissiveIntensity}
            />
          </mesh>

          {/* Vermilion Machined Section-Cut Edge Rails Along Sliced Housing */}
          {cutawayMode && (
            <>
              <mesh position={[0.32, CENTER_Y + 0.93, 0.14]}>
                <boxGeometry args={[3.32, 0.045, 0.045]} />
                <meshStandardMaterial color={cutRimColor} roughness={0.4} />
              </mesh>
              <mesh position={[0.32, CENTER_Y - 0.84, 0.42]}>
                <boxGeometry args={[3.32, 0.045, 0.045]} />
                <meshStandardMaterial color={cutRimColor} roughness={0.4} />
              </mesh>
            </>
          )}

          {/* Rear Cast End Cover Plate (Solid Machined Cap) */}
          <mesh position={[2.02, CENTER_Y, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.9, 0.9, 0.09, 32]} />
            <meshStandardMaterial
              color="#64748b"
              metalness={0.78}
              roughness={0.3}
              emissive={caseVis.emissive}
              emissiveIntensity={caseVis.emissiveIntensity}
            />
          </mesh>

          {/* Cast External Stiffening Ribs */}
          {[-0.85, 0.05, 0.95].map((rx, idx) => (
            <mesh key={`case-rib-${idx}`} position={[rx, CENTER_Y + 0.94, -0.25]}>
              <boxGeometry args={[0.09, 0.14, 0.72]} />
              <meshStandardMaterial
                color="#cbd5e1"
                metalness={0.75}
                roughness={0.32}
                emissive={caseVis.emissive}
                emissiveIntensity={caseVis.emissiveIntensity}
              />
            </mesh>
          ))}

          {/* Contoured Stamped Steel ATF Sump Pan (Open-Front in Cutaway — zero fog over red fluid & green standpipe!) */}
          {cutawayMode ? (
            <group>
              {/* Solid Sump Bottom Floor */}
              <mesh position={[0.25, -0.805, 0.38]} castShadow receiveShadow>
                <boxGeometry args={[2.08, 0.04, 1.4]} />
                <meshStandardMaterial
                  color="#1e293b"
                  metalness={0.55}
                  roughness={0.44}
                  bumpMap={textures?.stampedSteel}
                  bumpScale={0.012}
                />
              </mesh>
              {/* Solid Rear Sump Wall */}
              <mesh position={[0.25, -0.58, -0.3]} castShadow>
                <boxGeometry args={[2.08, 0.46, 0.04]} />
                <meshStandardMaterial
                  color="#1e293b"
                  metalness={0.55}
                  roughness={0.44}
                />
              </mesh>
              {/* Solid Left & Right Sump Side Cheeks + Vermilion Cut Edge */}
              {[-0.77, 1.27].map((sx, idx) => (
                <group key={`sump-side-${idx}`} position={[sx, -0.58, 0.38]}>
                  <mesh castShadow>
                    <boxGeometry args={[0.045, 0.46, 1.4]} />
                    <meshStandardMaterial
                      color="#1e293b"
                      metalness={0.55}
                      roughness={0.44}
                    />
                  </mesh>
                  <mesh position={[0, 0, 0.705]}>
                    <boxGeometry args={[0.045, 0.46, 0.018]} />
                    <meshStandardMaterial color={cutRimColor} roughness={0.42} />
                  </mesh>
                </group>
              ))}
              {/* Machined Bottom Front Cut Lip */}
              <mesh position={[0.25, -0.805, 1.085]}>
                <boxGeometry args={[2.08, 0.04, 0.018]} />
                <meshStandardMaterial color={cutRimColor} roughness={0.42} />
              </mesh>
            </group>
          ) : (
            <mesh position={[0.25, -0.58, 0.38]} castShadow receiveShadow>
              <boxGeometry args={[2.08, 0.46, 1.4]} />
              <meshStandardMaterial
                color="#1e293b"
                metalness={0.55}
                roughness={0.44}
                bumpMap={textures?.stampedSteel}
                bumpScale={0.012}
                emissive={caseVis.emissive}
                emissiveIntensity={caseVis.emissiveIntensity}
              />
              <Edges color={inkColor} threshold={24} />
            </mesh>
          )}

          {/* 10mm Silver Perimeter Sump Pan Bolts */}
          {geometries.panBolts.map(([bx, by, bz], idx) => (
            <mesh key={`pan-bolt-${idx}`} position={[0.25 + bx, by, 0.38 + bz]}>
              <cylinderGeometry args={[0.032, 0.032, 0.045, 6]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.2} />
            </mesh>
          ))}

          {/* LIVE INTERACTIVE 09G ATF FLUID POOL INSIDE SUMP PAN */}
          <mesh
            ref={fluidPoolRef}
            position={[0.25, -0.68, 0.38]}
            scale={[1, 0.24, 1]}
          >
            <boxGeometry args={[1.92, 1.0, 1.26]} />
            <meshStandardMaterial
              color={
                gearboxSim.fluidFreshness === 'old'
                  ? '#6b3a1e'
                  : gearboxSim.selectedFluid === 'dexron3'
                    ? '#f59e0b'
                    : '#e11d48'
              }
              roughness={0.18}
              metalness={0.1}
              transparent
              opacity={0.72}
              depthWrite={false}
            />
          </mesh>

          {/* INTERNAL THREADED GREEN PLASTIC STANDPIPE (SETS 35-45C FLUID LEVEL) */}
          <group ref={standpipeGroupRef} position={[0.65, -0.68, 0.72]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.042, 0.042, 0.22, 16]} />
              <meshStandardMaterial
                color="#10b981"
                roughness={0.35}
                metalness={0.12}
                emissive="#059669"
                emissiveIntensity={rightTab === 'service' ? 0.35 : 0.12}
              />
              <Edges color={inkColor} threshold={20} />
            </mesh>
            {/* Standpipe Top Overflow Rim */}
            <mesh position={[0, 0.11, 0]}>
              <torusGeometry args={[0.042, 0.01, 10, 18]} />
              <meshStandardMaterial color="#34d399" roughness={0.3} />
            </mesh>
          </group>

          {/* OUTER 5mm HEX DRAIN / LEVEL PLUG + CRUSH WASHER */}
          <group ref={drainPlugGroupRef} position={[0.65, -0.822, 0.72]}>
            {/* Aluminum Crush Washer */}
            <mesh position={[0, 0.022, 0]}>
              <cylinderGeometry args={[0.082, 0.082, 0.012, 18]} />
              <meshStandardMaterial
                color="#cbd5e1"
                metalness={0.9}
                roughness={0.22}
              />
            </mesh>
            {/* Steel 5mm Hex Drain Plug */}
            <mesh castShadow>
              <cylinderGeometry args={[0.068, 0.068, 0.036, 16]} />
              <meshStandardMaterial
                color="#475569"
                metalness={0.85}
                roughness={0.28}
              />
              <Edges color={inkColor} threshold={20} />
            </mesh>
          </group>

          {/* ATTACHABLE M10x1.0 BRASS FILL ADAPTER & PUMP HOSE */}
          {gearboxSim.fillHoseConnected && (
            <group>
              <mesh position={[0.65, -0.835, 0.72]}>
                <cylinderGeometry args={[0.052, 0.044, 0.075, 14]} />
                <meshStandardMaterial
                  color="#eab308"
                  metalness={0.88}
                  roughness={0.24}
                />
              </mesh>
              <mesh geometry={geometries.fillHoseTube}>
                <meshStandardMaterial
                  color="#f43f5e"
                  roughness={0.2}
                  metalness={0.1}
                  transparent
                  opacity={0.42}
                  depthWrite={false}
                />
              </mesh>
            </group>
          )}

          {/* ANIMATED DRAIN / OVERFLOW DRIP STREAM */}
          <instancedMesh ref={dripStreamRef} args={[undefined, undefined, 12]}>
            <sphereGeometry args={[0.026, 8, 8]} />
            <meshBasicMaterial
              color={
                gearboxSim.fluidFreshness === 'old'
                  ? '#78350f'
                  : gearboxSim.selectedFluid === 'dexron3'
                    ? '#f59e0b'
                    : '#f43f5e'
              }
            />
          </instancedMesh>

          {/* ANIMATED UPWARD FILL PUMP PULSES */}
          <instancedMesh ref={fillPulseRef} args={[undefined, undefined, 10]}>
            <sphereGeometry args={[0.024, 8, 8]} />
            <meshBasicMaterial
              color={
                gearboxSim.selectedFluid === 'dexron3' ? '#f59e0b' : '#fb7185'
              }
            />
          </instancedMesh>

          {/* RED "NEVER-FILL" DANGER ZONE: BELLHOUSING FLYWHEEL INSPECTION WINDOW */}
          <group position={[-1.92, CENTER_Y + 0.96, 0.12]}>
            <mesh
              ref={dangerRingRef}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <torusGeometry args={[0.14, 0.026, 12, 24]} />
              <meshStandardMaterial
                color="#ef4444"
                roughness={0.35}
                metalness={0.2}
                emissive="#dc2626"
                emissiveIntensity={0.45}
              />
            </mesh>
            {/* Dark dry bellhousing opening showing ring-gear cavity */}
            <mesh>
              <cylinderGeometry args={[0.115, 0.115, 0.04, 18]} />
              <meshStandardMaterial color="#18181b" roughness={0.85} />
            </mesh>
          </group>

          {/* SAFE TOP-FILL SHORTCUT PORT: TOP BREATHER VENT TUBE / G38 PORT */}
          <group position={[0.68, CENTER_Y + 0.96, 0.16]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.055, 0.062, 0.16, 16]} />
              <meshStandardMaterial
                color="#0ea5e9"
                roughness={0.32}
                metalness={0.25}
                emissive="#0284c7"
                emissiveIntensity={gearboxSim.topFillActive ? 0.65 : 0.2}
              />
              <Edges color={inkColor} threshold={20} />
            </mesh>
            {/* Gravity Funnel Cone when Top-Fill Shortcut is active */}
            {gearboxSim.topFillActive && (
              <mesh position={[0, 0.28, 0]}>
                <coneGeometry args={[0.18, 0.26, 18, 1, true]} />
                <meshStandardMaterial
                  color="#38bdf8"
                  side={THREE.DoubleSide}
                  transparent
                  opacity={0.72}
                  roughness={0.25}
                />
                <Edges color={inkColor} threshold={20} />
              </mesh>
            )}
          </group>

          {/* ANIMATED TOP-FILL GRAVITY FLOW PULSES */}
          <instancedMesh ref={topFillPulseRef} args={[undefined, undefined, 8]}>
            <sphereGeometry args={[0.026, 8, 8]} />
            <meshBasicMaterial
              color={
                gearboxSim.selectedFluid === 'dexron3' ? '#f59e0b' : '#f43f5e'
              }
            />
          </instancedMesh>

          {/* Brass Level-Check Drain Plug + Internal Standpipe Tube */}
          <mesh position={[0.55, -0.84, 0.45]}>
            <cylinderGeometry args={[0.06, 0.06, 0.08, 12]} />
            <meshStandardMaterial color="#d97706" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0.55, -0.68, 0.45]}>
            <cylinderGeometry args={[0.028, 0.028, 0.24, 12]} />
            <meshStandardMaterial color="#22c55e" roughness={0.45} />
          </mesh>
        </group>
      </SelectablePart>

      {/* 2. TORQUE CONVERTER (IMPELLER, TURBINE, STATOR & TCC) */}
      <SelectablePart
        partId="torque-converter"
        explodedOffset={PARTS_MAP['torque-converter'].explodedOffset}
      >
        <group position={[-2.05, CENTER_Y, 0]}>
          {/* Cutaway Outer Torus Shell */}
          <mesh
            geometry={geometries.tcShell}
            rotation={[0, 0, Math.PI / 2]}
            castShadow
          >
            <meshStandardMaterial
              color="#475569"
              metalness={0.84}
              roughness={0.3}
              bumpMap={textures?.brushedSteel}
              bumpScale={0.008}
              side={THREE.DoubleSide}
              emissive={tcVis.emissive}
              emissiveIntensity={tcVis.emissiveIntensity}
            />
            <Edges color={inkColor} threshold={22} />
          </mesh>

          {/* Flexplate Drive Lugs (-X Face) */}
          {[0, 1, 2, 3].map((k) => {
            const a = (k * Math.PI) / 2;
            return (
              <mesh
                key={`tc-lug-${k}`}
                position={[-0.47, Math.cos(a) * 0.54, Math.sin(a) * 0.54]}
                rotation={[0, 0, Math.PI / 2]}
              >
                <cylinderGeometry args={[0.06, 0.06, 0.08, 12]} />
                <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
              </mesh>
            );
          })}

          {/* Lock-Up Clutch (TCC) Friction Ring */}
          <mesh position={[-0.34, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[0.58, 0.04, 10, 32]} />
            <meshStandardMaterial
              color="#1e293b"
              metalness={0.3}
              roughness={0.7}
              emissive={tcVis.emissive}
              emissiveIntensity={tcVis.emissiveIntensity}
            />
          </mesh>

          {/* Impeller (Pump) — Crank Speed */}
          <group ref={impellerRef} position={[0.22, 0, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.19, 0.19, 0.14, 20]} />
              <meshStandardMaterial
                color="#cbd5e1"
                metalness={0.88}
                roughness={0.22}
                emissive={tcVis.emissive}
                emissiveIntensity={tcVis.emissiveIntensity}
              />
            </mesh>
            {Array.from({ length: 14 }).map((_, i) => {
              const a = (i / 14) * Math.PI * 2;
              return (
                <mesh
                  key={`imp-vane-${i}`}
                  position={[0, Math.cos(a) * 0.48, Math.sin(a) * 0.48]}
                  rotation={[a, 0.35, 0]}
                >
                  <boxGeometry args={[0.14, 0.46, 0.025]} />
                  <meshStandardMaterial
                    color="#94a3b8"
                    metalness={0.86}
                    roughness={0.25}
                    emissive={tcVis.emissive}
                    emissiveIntensity={tcVis.emissiveIntensity}
                  />
                </mesh>
              );
            })}
          </group>

          {/* Stator — Bronze Reactor Wheel */}
          <group ref={statorRef} position={[0, 0, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.2, 0.2, 0.12, 20]} />
              <meshStandardMaterial
                color="#d97706"
                metalness={0.85}
                roughness={0.26}
                emissive={tcVis.emissive}
                emissiveIntensity={tcVis.emissiveIntensity}
              />
            </mesh>
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i / 12) * Math.PI * 2;
              return (
                <mesh
                  key={`stator-vane-${i}`}
                  position={[0, Math.cos(a) * 0.38, Math.sin(a) * 0.38]}
                  rotation={[a, -0.45, 0]}
                >
                  <boxGeometry args={[0.11, 0.28, 0.03]} />
                  <meshStandardMaterial
                    color="#f59e0b"
                    metalness={0.82}
                    roughness={0.28}
                    emissive={tcVis.emissive}
                    emissiveIntensity={tcVis.emissiveIntensity}
                  />
                </mesh>
              );
            })}
          </group>

          {/* Turbine — Driven Output Wheel + Input Shaft */}
          <group ref={turbineRef} position={[-0.2, 0, 0]}>
            <mesh position={[0.95, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.08, 0.08, 2.35, 20]} />
              <meshStandardMaterial
                color="#e2e8f0"
                metalness={0.92}
                roughness={0.18}
                emissive={tcVis.emissive}
                emissiveIntensity={tcVis.emissiveIntensity}
              />
            </mesh>
            {Array.from({ length: 14 }).map((_, i) => {
              const a = (i / 14) * Math.PI * 2;
              return (
                <mesh
                  key={`turb-vane-${i}`}
                  position={[0, Math.cos(a) * 0.48, Math.sin(a) * 0.48]}
                  rotation={[a, -0.35, 0]}
                >
                  <boxGeometry args={[0.14, 0.44, 0.025]} />
                  <meshStandardMaterial
                    color="#38bdf8"
                    metalness={0.78}
                    roughness={0.28}
                    emissive={tcVis.emissive}
                    emissiveIntensity={tcVis.emissiveIntensity}
                  />
                </mesh>
              );
            })}
          </group>
        </group>
      </SelectablePart>

      {/* 3. LEPELLETIER 6-SPEED PLANETARY GEARSET */}
      <SelectablePart
        partId="planetary-gearset"
        explodedOffset={PARTS_MAP['planetary-gearset'].explodedOffset}
      >
        <group position={[0.15, CENTER_Y, 0]}>
          {/* Sun Gear */}
          <group ref={sunGroupRef}>
            <mesh
              geometry={geometries.sunGear}
              rotation={[0, Math.PI / 2, 0]}
              castShadow
            >
              <meshStandardMaterial
                color="#38bdf8"
                metalness={0.86}
                roughness={0.22}
                emissive={planetVis.emissive}
                emissiveIntensity={planetVis.emissiveIntensity}
              />
            </mesh>
          </group>

          {/* Planet Carrier + 4 Orbiting Planet Gears */}
          <group ref={carrierGroupRef}>
            {/* Carrier Spider Web */}
            <mesh position={[0.18, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.52, 0.52, 0.05, 24]} />
              <meshStandardMaterial
                color="#475569"
                metalness={0.85}
                roughness={0.32}
                emissive={planetVis.emissive}
                emissiveIntensity={planetVis.emissiveIntensity}
              />
            </mesh>

            {[0, 1, 2, 3].map((idx) => {
              const a = (idx * Math.PI) / 2;
              const py = Math.cos(a) * CARRIER_R;
              const pz = Math.sin(a) * CARRIER_R;
              return (
                <group key={`planet-${idx}`} position={[0, py, pz]}>
                  {/* Carrier Pin */}
                  <mesh rotation={[0, 0, Math.PI / 2]}>
                    <cylinderGeometry args={[0.045, 0.045, 0.34, 12]} />
                    <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
                  </mesh>
                  {/* Planet Gear */}
                  <group
                    ref={(el) => {
                      planetGearRefs.current[idx] = el;
                    }}
                  >
                    <mesh
                      geometry={geometries.planetGear}
                      rotation={[0, Math.PI / 2, 0]}
                      castShadow
                    >
                      <meshStandardMaterial
                        color="#e2e8f0"
                        metalness={0.9}
                        roughness={0.22}
                        emissive={planetVis.emissive}
                        emissiveIntensity={planetVis.emissiveIntensity}
                      />
                    </mesh>
                  </group>
                </group>
              );
            })}
          </group>

          {/* Outer Internal-Toothed Ring Gear (Annulus) */}
          <group ref={ringGroupRef}>
            <mesh
              geometry={geometries.ringGear}
              rotation={[0, Math.PI / 2, 0]}
              castShadow
            >
              <meshStandardMaterial
                color="#94a3b8"
                metalness={0.88}
                roughness={0.28}
                emissive={planetVis.emissive}
                emissiveIntensity={planetVis.emissiveIntensity}
              />
            </mesh>
          </group>
        </group>
      </SelectablePart>

      {/* 4. ELECTRO-HYDRAULIC VALVE BODY & G93 SENSOR */}
      <SelectablePart
        partId="valve-body"
        explodedOffset={PARTS_MAP['valve-body'].explodedOffset}
      >
        <group position={[0.25, -0.28, 0.58]}>
          {/* Cast Aluminum Lower Valve Body Casting */}
          <mesh castShadow>
            <boxGeometry args={[1.65, 0.44, 0.34]} />
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.78}
              roughness={0.32}
              emissive={valveVis.emissive}
              emissiveIntensity={valveVis.emissiveIntensity}
            />
          </mesh>

          {/* Steel Separator Plate */}
          <mesh position={[0, 0, -0.18]}>
            <boxGeometry args={[1.68, 0.46, 0.03]} />
            <meshStandardMaterial
              color="#475569"
              metalness={0.88}
              roughness={0.25}
              emissive={valveVis.emissive}
              emissiveIntensity={valveVis.emissiveIntensity}
            />
          </mesh>

          {/* Machined Fluid Labyrinth Channels */}
          {[-0.55, -0.15, 0.25, 0.6].map((lx, idx) => (
            <mesh key={`maze-${idx}`} position={[lx, 0.14, 0.19]}>
              <boxGeometry args={[0.28, 0.1, 0.05]} />
              <meshStandardMaterial
                color="#94a3b8"
                metalness={0.82}
                roughness={0.28}
                emissive={valveVis.emissive}
                emissiveIntensity={valveVis.emissiveIntensity}
              />
            </mesh>
          ))}

          {/* G93 ATF Temp Sensor + 14-Pin Harness Plug */}
          <group position={[-0.72, -0.14, 0.24]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.075, 0.075, 0.16, 16]} />
              <meshStandardMaterial color="#0f172a" roughness={0.6} />
            </mesh>
            <mesh position={[0, 0, 0.09]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.04, 0.04, 0.06, 12]} />
              <meshStandardMaterial color="#38bdf8" roughness={0.4} />
            </mesh>
          </group>
        </group>
      </SelectablePart>

      {/* 5. PRESSURE CONTROL & SHIFT SOLENOIDS (8x) */}
      <SelectablePart
        partId="shift-solenoids"
        explodedOffset={PARTS_MAP['shift-solenoids'].explodedOffset}
      >
        <group>
          {/* 6 Proportional PWM Linear Solenoids */}
          {SOLENOID_SPECS.map((sol, idx) => (
            <group
              key={sol.id}
              position={[sol.x, sol.y, 0.86]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              {/* Copper / Brass Solenoid Body */}
              <mesh castShadow>
                <cylinderGeometry args={[0.078, 0.078, 0.28, 18]} />
                <meshStandardMaterial
                  color="#b45309"
                  metalness={0.82}
                  roughness={0.28}
                  emissive={solenoidVis.emissive}
                  emissiveIntensity={solenoidVis.emissiveIntensity}
                />
              </mesh>
              {/* Steel Retaining Collar + Live PWM Pulse Ring */}
              <mesh
                ref={(el) => {
                  solenoidRingRefs.current[idx] = el;
                }}
                position={[0, 0.08, 0]}
              >
                <cylinderGeometry args={[0.084, 0.084, 0.045, 18]} />
                <meshStandardMaterial
                  color="#e2e8f0"
                  metalness={0.85}
                  roughness={0.2}
                  emissive={sol.color}
                  emissiveIntensity={0.45}
                />
              </mesh>
              {/* Color-Coded Electrical Connector Cap */}
              <mesh position={[0, 0.17, 0]}>
                <boxGeometry args={[0.11, 0.09, 0.11]} />
                <meshStandardMaterial
                  color={sol.color}
                  roughness={0.45}
                  emissive={solenoidVis.emissive}
                  emissiveIntensity={solenoidVis.emissiveIntensity}
                />
              </mesh>
            </group>
          ))}

          {/* 2 Compact On/Off Shift Solenoids (N88 / N89) */}
          {[-0.35, 0.5].map((sx, idx) => (
            <group
              key={`onoff-sol-${idx}`}
              position={[sx, -0.4, 0.84]}
              rotation={[Math.PI / 2, 0, 0]}
            >
              <mesh castShadow>
                <cylinderGeometry args={[0.06, 0.06, 0.22, 16]} />
                <meshStandardMaterial
                  color="#1e293b"
                  metalness={0.5}
                  roughness={0.45}
                  emissive={solenoidVis.emissive}
                  emissiveIntensity={solenoidVis.emissiveIntensity}
                />
              </mesh>
              <mesh position={[0, 0.13, 0]}>
                <boxGeometry args={[0.09, 0.07, 0.09]} />
                <meshStandardMaterial color="#f59e0b" roughness={0.5} />
              </mesh>
            </group>
          ))}
        </group>
      </SelectablePart>

      {/* 6. ATF HEAT EXCHANGER & ANIMATED JWS 3309 FLUID CIRCUIT */}
      <SelectablePart
        partId="atf-cooler-loop"
        explodedOffset={PARTS_MAP['atf-cooler-loop'].explodedOffset}
      >
        <group>
          {/* Top-Mounted Oil-to-Water Heat Exchanger Core */}
          <group position={[-0.35, 1.68, -0.15]}>
            <mesh castShadow>
              <boxGeometry args={[0.92, 0.24, 0.56]} />
              <meshStandardMaterial
                color="#cbd5e1"
                metalness={0.86}
                roughness={0.26}
                emissive={coolerVis.emissive}
                emissiveIntensity={coolerVis.emissiveIntensity}
              />
            </mesh>
            {/* Stacked Plate Fins */}
            {[-0.06, 0, 0.06].map((fy, idx) => (
              <mesh key={`fin-${idx}`} position={[0, fy, 0]}>
                <boxGeometry args={[0.96, 0.025, 0.59]} />
                <meshStandardMaterial
                  color="#94a3b8"
                  metalness={0.88}
                  roughness={0.24}
                  emissive={coolerVis.emissive}
                  emissiveIntensity={coolerVis.emissiveIntensity}
                />
              </mesh>
            ))}
            {/* Coolant Inlet / Outlet Spigots */}
            {[-0.24, 0.24].map((cz, idx) => (
              <mesh
                key={`coolant-spigot-${idx}`}
                position={[0.52, 0.02, cz * 0.7]}
                rotation={[0, 0, Math.PI / 2]}
              >
                <cylinderGeometry args={[0.045, 0.045, 0.2, 12]} />
                <meshStandardMaterial color="#1e293b" roughness={0.55} />
              </mesh>
            ))}
          </group>

          {/* Translucent ATF Lines */}
          <mesh geometry={geometries.hotTube}>
            <meshStandardMaterial
              color="#fb923c"
              metalness={0.35}
              roughness={0.25}
              transparent
              opacity={0.32}
              depthWrite={false}
              emissive={coolerVis.emissive}
              emissiveIntensity={coolerVis.emissiveIntensity}
            />
          </mesh>
          <mesh geometry={geometries.coolTube}>
            <meshStandardMaterial
              color="#38bdf8"
              metalness={0.35}
              roughness={0.25}
              transparent
              opacity={0.32}
              depthWrite={false}
              emissive={coolerVis.emissive}
              emissiveIntensity={coolerVis.emissiveIntensity}
            />
          </mesh>

          {/* Hot ATF Fluid Particles (Converter -> Cooler) */}
          <instancedMesh
            ref={hotParticlesRef}
            args={[undefined, undefined, ATF_PARTICLE_COUNT]}
          >
            <sphereGeometry args={[0.032, 10, 10]} />
            <meshBasicMaterial color="#f97316" />
          </instancedMesh>

          {/* Cooled ATF Fluid Particles (Cooler -> Valve Body/Gearset) */}
          <instancedMesh
            ref={coolParticlesRef}
            args={[undefined, undefined, ATF_PARTICLE_COUNT]}
          >
            <sphereGeometry args={[0.032, 10, 10]} />
            <meshBasicMaterial color="#38bdf8" />
          </instancedMesh>
        </group>
      </SelectablePart>

      {/* 7. MULTI-PLATE CLUTCH DRUM & FINAL DRIVE GEAR */}
      <SelectablePart
        partId="output-differential"
        explodedOffset={PARTS_MAP['output-differential'].explodedOffset}
      >
        <group>
          {/* Multi-Plate K1/K2 Clutch Drum */}
          <group ref={clutchDrumRef} position={[1.18, CENTER_Y, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.56, 0.56, 0.42, 24, 1, true]} />
              <meshStandardMaterial
                color="#64748b"
                metalness={0.86}
                roughness={0.3}
                side={THREE.DoubleSide}
                emissive={diffVis.emissive}
                emissiveIntensity={diffVis.emissiveIntensity}
              />
            </mesh>
            {/* Interleaved Friction & Steel Clutch Discs */}
            {[-0.14, -0.07, 0, 0.07, 0.14].map((dx, idx) => (
              <mesh
                key={`disc-${idx}`}
                position={[dx, 0, 0]}
                rotation={[0, 0, Math.PI / 2]}
              >
                <cylinderGeometry args={[0.5, 0.5, 0.024, 24]} />
                <meshStandardMaterial
                  color={idx % 2 === 0 ? '#b45309' : '#cbd5e1'}
                  metalness={idx % 2 === 0 ? 0.35 : 0.88}
                  roughness={idx % 2 === 0 ? 0.65 : 0.22}
                  emissive={diffVis.emissive}
                  emissiveIntensity={diffVis.emissiveIntensity}
                />
              </mesh>
            ))}
          </group>

          {/* Final Drive Differential Ring Gear */}
          <group ref={finalDriveRef} position={[1.72, CENTER_Y, 0]}>
            <mesh
              geometry={geometries.finalGear}
              rotation={[0, Math.PI / 2, 0]}
              castShadow
            >
              <meshStandardMaterial
                color="#94a3b8"
                metalness={0.88}
                roughness={0.25}
                emissive={diffVis.emissive}
                emissiveIntensity={diffVis.emissiveIntensity}
              />
            </mesh>
            {/* Axle Output Flange */}
            <mesh position={[0.18, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.16, 0.16, 0.22, 20]} />
              <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.3} />
            </mesh>
          </group>

          {/* Meshed Differential Pinion Gear */}
          <group ref={pinionRef} position={[1.72, CENTER_Y - 1.0, 0]}>
            <mesh
              geometry={geometries.pinionGear}
              rotation={[0, Math.PI / 2, 0]}
              castShadow
            >
              <meshStandardMaterial
                color="#cbd5e1"
                metalness={0.9}
                roughness={0.22}
                emissive={diffVis.emissive}
                emissiveIntensity={diffVis.emissiveIntensity}
              />
            </mesh>
          </group>
        </group>
      </SelectablePart>
    </group>
  );
}
