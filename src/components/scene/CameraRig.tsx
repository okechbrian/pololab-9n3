'use client';

import { useEffect, useRef, type ComponentRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { MODULES_BY_ID, getPartById } from '@/data/modules';
import { usePoloStore } from '@/store/usePoloStore';

export default function CameraRig() {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const { camera } = useThree();

  const activeModuleId = usePoloStore((s) => s.activeModuleId);
  const selectedPartId = usePoloStore((s) => s.selectedPartId);
  const cameraResetTick = usePoloStore((s) => s.cameraResetTick);
  const cameraZoomTick = usePoloStore((s) => s.cameraZoomTick);
  const cameraZoomDir = usePoloStore((s) => s.cameraZoomDir);
  const cameraQuarterTurnTick = usePoloStore((s) => s.cameraQuarterTurnTick);
  const zoomToPartTick = usePoloStore((s) => s.zoomToPartTick);

  const desiredPosRef = useRef(new THREE.Vector3(5.4, 3.1, 6.2));
  const desiredTargetRef = useRef(new THREE.Vector3(0, 0.55, 0));
  const isTransitioningRef = useRef(false);
  const offsetVecRef = useRef(new THREE.Vector3());

  // Reset to module default when module changes or Reset button pressed
  useEffect(() => {
    const activeMod = MODULES_BY_ID[activeModuleId];
    desiredPosRef.current.set(...activeMod.defaultCameraPos);
    desiredTargetRef.current.set(...activeMod.defaultTargetPos);
    isTransitioningRef.current = true;
  }, [activeModuleId, cameraResetTick]);

  // Smoothly focus when Zoom-to-Part is requested (or part selected from sidebar)
  useEffect(() => {
    if (zoomToPartTick === 0) return;
    const part = getPartById(activeModuleId, selectedPartId);
    if (!part) return;
    desiredPosRef.current.set(...part.cameraPos);
    desiredTargetRef.current.set(...part.targetPos);
    isTransitioningRef.current = true;
  }, [zoomToPartTick, activeModuleId, selectedPartId]);

  // Zoom +/- segmented control buttons
  useEffect(() => {
    if (cameraZoomTick === 0 || !controlsRef.current) return;
    const target = controlsRef.current.target;
    offsetVecRef.current.copy(camera.position).sub(target);
    const scale = cameraZoomDir === 'in' ? 0.78 : 1.28;
    const nextLen = THREE.MathUtils.clamp(
      offsetVecRef.current.length() * scale,
      2.2,
      14
    );
    offsetVecRef.current.setLength(nextLen);
    desiredPosRef.current.copy(target).add(offsetVecRef.current);
    desiredTargetRef.current.copy(target);
    isTransitioningRef.current = true;
  }, [cameraZoomTick, cameraZoomDir, camera]);

  // Quarter-turn (90°) azimuth rotation around target
  useEffect(() => {
    if (cameraQuarterTurnTick === 0 || !controlsRef.current) return;
    const target = controlsRef.current.target;
    offsetVecRef.current.copy(camera.position).sub(target);
    offsetVecRef.current.applyAxisAngle(
      THREE.Object3D.DEFAULT_UP,
      Math.PI / 2
    );
    desiredPosRef.current.copy(target).add(offsetVecRef.current);
    desiredTargetRef.current.copy(target);
    isTransitioningRef.current = true;
  }, [cameraQuarterTurnTick, camera]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls || !isTransitioningRef.current) return;

    const alpha = 1 - Math.exp(-5.5 * Math.min(delta, 0.05));
    camera.position.lerp(desiredPosRef.current, alpha);
    controls.target.lerp(desiredTargetRef.current, alpha);
    controls.update();

    const posDist = camera.position.distanceTo(desiredPosRef.current);
    const targetDist = controls.target.distanceTo(desiredTargetRef.current);
    if (posDist < 0.015 && targetDist < 0.015) {
      camera.position.copy(desiredPosRef.current);
      controls.target.copy(desiredTargetRef.current);
      controls.update();
      isTransitioningRef.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      minDistance={2.2}
      maxDistance={14}
      maxPolarAngle={Math.PI * 0.85}
      onStart={() => {
        isTransitioningRef.current = false;
      }}
    />
  );
}
