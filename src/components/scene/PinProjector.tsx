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

interface ProjectedPin {
  id: string;
  el: HTMLButtonElement;
  x: number;
  y: number;
}

const MIN_DX = 118;
const MIN_DY = 31;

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

    const visiblePins: ProjectedPin[] = [];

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
      visiblePins.push({ id: part.id, el, x, y });
    }

    // 4-pass lightweight 2D anti-overlap repulsion so floating pills stay crisp
    const padX = Math.min(74, size.width * 0.16);
    const padYTop = 58;
    const padYBot = Math.max(62, size.height - 56);
    const maxX = Math.max(padX + 10, size.width - padX);

    for (let iter = 0; iter < 4; iter++) {
      for (let i = 0; i < visiblePins.length; i++) {
        for (let j = i + 1; j < visiblePins.length; j++) {
          const a = visiblePins[i];
          const b = visiblePins[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const overlapX = MIN_DX - Math.abs(dx);
          const overlapY = MIN_DY - Math.abs(dy);

          if (overlapX > 0 && overlapY > 0) {
            // Prefer gentle vertical nudge so horizontal 3D alignment stays intuitive
            const pushY = (overlapY * 0.54) * (dy >= 0 ? 1 : -1);
            const pushX = (overlapX * 0.12) * (dx >= 0 ? 1 : -1);
            a.y -= pushY;
            b.y += pushY;
            a.x -= pushX;
            b.x += pushX;
          }
        }
      }

      for (let i = 0; i < visiblePins.length; i++) {
        const p = visiblePins[i];
        p.x = Math.min(maxX, Math.max(padX, p.x));
        p.y = Math.min(padYBot, Math.max(padYTop, p.y));
      }
    }

    let selectedVisible = false;
    for (let i = 0; i < visiblePins.length; i++) {
      const p = visiblePins[i];
      p.el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      p.el.style.opacity = '1';
      p.el.style.pointerEvents = 'auto';

      if (p.id === selectedPartId && leaderLineRef.current) {
        leaderLineRef.current.setAttribute('x1', '280');
        leaderLineRef.current.setAttribute('y1', '104');
        leaderLineRef.current.setAttribute('x2', p.x.toFixed(1));
        leaderLineRef.current.setAttribute('y2', p.y.toFixed(1));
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
