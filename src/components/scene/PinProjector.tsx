'use client';

import { useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { MODULES_BY_ID } from '@/data/modules';
import { usePoloStore } from '@/store/usePoloStore';

interface PinProjectorProps {
  pinElsRef: MutableRefObject<Record<string, HTMLButtonElement | null>>;
  leaderLineRef: MutableRefObject<SVGLineElement | null>;
}

export default function PinProjector({
  pinElsRef,
  leaderLineRef,
}: PinProjectorProps) {
  const { camera, size } = useThree();
  const activeModuleId = usePoloStore((s) => s.activeModuleId);
  const selectedPartId = usePoloStore((s) => s.selectedPartId);
  const explodedView = usePoloStore((s) => s.explodedView);
  const showLabels = usePoloStore((s) => s.showLabels);

  const activeModule = MODULES_BY_ID[activeModuleId];

  const smoothedOffsetsRef = useRef<Record<string, THREE.Vector3>>({});
  const worldVec = useMemo(() => new THREE.Vector3(), []);
  const projVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const parts = activeModule.parts;
    if (!parts.length) return;

    const alpha = 1 - Math.exp(-7 * Math.min(delta, 0.05));
    const halfW = size.width * 0.5;
    const halfH = size.height * 0.5;

    let selectedVisible = false;

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const el = pinElsRef.current[part.id];
      if (!el) continue;

      let curOffset = smoothedOffsetsRef.current[part.id];
      if (!curOffset) {
        curOffset = new THREE.Vector3(0, 0, 0);
        smoothedOffsetsRef.current[part.id] = curOffset;
      }

      const targetX = explodedView ? part.explodedOffset[0] : 0;
      const targetY = explodedView ? part.explodedOffset[1] : 0;
      const targetZ = explodedView ? part.explodedOffset[2] : 0;

      curOffset.x += (targetX - curOffset.x) * alpha;
      curOffset.y += (targetY - curOffset.y) * alpha;
      curOffset.z += (targetZ - curOffset.z) * alpha;

      if (!showLabels) {
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
        continue;
      }

      worldVec.set(
        part.pinPos[0] + curOffset.x,
        part.pinPos[1] + curOffset.y,
        part.pinPos[2] + curOffset.z
      );

      projVec.copy(worldVec).project(camera);

      if (projVec.z > 1 || projVec.z < -1) {
        el.style.opacity = '0';
        el.style.pointerEvents = 'none';
        continue;
      }

      const x = projVec.x * halfW + halfW;
      const y = -projVec.y * halfH + halfH;

      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      el.style.opacity = '1';
      el.style.pointerEvents = 'auto';

      if (part.id === selectedPartId && leaderLineRef.current) {
        leaderLineRef.current.setAttribute('x1', '280');
        leaderLineRef.current.setAttribute('y1', '104');
        leaderLineRef.current.setAttribute('x2', x.toFixed(1));
        leaderLineRef.current.setAttribute('y2', y.toFixed(1));
        leaderLineRef.current.setAttribute('opacity', '0.85');
        selectedVisible = true;
      }
    }

    if (!selectedVisible && leaderLineRef.current) {
      leaderLineRef.current.setAttribute('opacity', '0');
    }
  });

  return null;
}
