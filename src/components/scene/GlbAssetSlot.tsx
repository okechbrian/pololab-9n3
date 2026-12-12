'use client';

import { Suspense, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface GlbAssetSlotProps {
  /** Path under /public/models/, e.g. '/models/ea111-block.glb' */
  url: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number | [number, number, number];
  castShadow?: boolean;
  receiveShadow?: boolean;
  fallback?: React.ReactNode;
}

function LoadedGlb({
  url,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  castShadow = true,
  receiveShadow = true,
}: Omit<GlbAssetSlotProps, 'fallback'>) {
  // Uses Draco-compressed GLB when present; automatic browser cache
  const { scene } = useGLTF(url, true);

  const cloned = useMemo(() => {
    const copy = scene.clone(true);
    copy.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = castShadow;
        mesh.receiveShadow = receiveShadow;
      }
    });
    return copy;
  }, [scene, castShadow, receiveShadow]);

  return (
    <primitive
      object={cloned}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  );
}

/**
 * Reusable Draco GLB CAD Drop-In Slot.
 * Drop any Blender/GrabCAD Draco-compressed .glb mesh into /public/models/
 * and wrap it inside <SelectablePart> to combine factory OEM castings with
 * SpannerLab's interactive 3D pins, exploded view, and service simulators.
 */
export default function GlbAssetSlot({
  fallback = null,
  ...props
}: GlbAssetSlotProps) {
  return (
    <Suspense fallback={fallback}>
      <LoadedGlb {...props} />
    </Suspense>
  );
}
