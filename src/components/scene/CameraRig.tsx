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

  const desiredPosRef = useRef(new THREE.Vector3(5.4, 3.1, 6.2));
  const desiredTargetRef = useRef(new THREE.Vector3(0, 0.55, 0));
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    const activeMod = MODULES_BY_ID[activeModuleId];
    const part = getPartById(activeModuleId, selectedPartId);

    const nextCamPos = part ? part.cameraPos : activeMod.defaultCameraPos;
    const nextTargetPos = part ? part.targetPos : activeMod.defaultTargetPos;

    desiredPosRef.current.set(nextCamPos[0], nextCamPos[1], nextCamPos[2]);
    desiredTargetRef.current.set(
      nextTargetPos[0],
      nextTargetPos[1],
      nextTargetPos[2]
    );
    isTransitioningRef.current = true;
  }, [activeModuleId, selectedPartId, cameraResetTick]);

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
