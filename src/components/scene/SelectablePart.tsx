'use client';

import { useRef, type ReactNode } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import type { Vec3 } from '@/types/polo';
import { usePoloStore } from '@/store/usePoloStore';

interface SelectablePartProps {
  partId: string;
  explodedOffset: Vec3;
  children: ReactNode;
}

export function usePartVisualState(partId: string) {
  const selectedPartId = usePoloStore((s) => s.selectedPartId);
  const hoveredPartId = usePoloStore((s) => s.hoveredPartId);
  const theme = usePoloStore((s) => s.theme);

  const isSelected = selectedPartId === partId;
  const isHovered = hoveredPartId === partId;
  const isDimmed = Boolean(selectedPartId && selectedPartId !== partId);

  const highlightHex = theme === 'light' ? '#0284c7' : '#38BDF8';
  const emissive = isSelected || isHovered ? highlightHex : '#000000';
  const emissiveIntensity = isSelected ? 0.35 : isHovered ? 0.18 : 0;

  return {
    isSelected,
    isHovered,
    isDimmed,
    emissive,
    emissiveIntensity,
  };
}

export default function SelectablePart({
  partId,
  explodedOffset,
  children,
}: SelectablePartProps) {
  const groupRef = useRef<THREE.Group>(null);
  const targetVecRef = useRef(new THREE.Vector3());

  const explodedView = usePoloStore((s) => s.explodedView);
  const selectPart = usePoloStore((s) => s.selectPart);
  const setHoveredPart = usePoloStore((s) => s.setHoveredPart);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    if (explodedView) {
      targetVecRef.current.set(
        explodedOffset[0],
        explodedOffset[1],
        explodedOffset[2]
      );
    } else {
      targetVecRef.current.set(0, 0, 0);
    }

    const alpha = 1 - Math.exp(-7 * Math.min(delta, 0.05));
    group.position.lerp(targetVecRef.current, alpha);
  });

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    selectPart(partId);
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHoveredPart(partId);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (usePoloStore.getState().hoveredPartId === partId) {
      setHoveredPart(null);
    }
    document.body.style.cursor = 'auto';
  };

  return (
    <group
      ref={groupRef}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {children}
    </group>
  );
}
