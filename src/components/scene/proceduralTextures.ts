'use client';

import { useMemo } from 'react';
import * as THREE from 'three';

export interface StudioTextures {
  castAluminum: THREE.CanvasTexture;
  brushedSteel: THREE.CanvasTexture;
  rubberGrain: THREE.CanvasTexture;
  stampedSteel: THREE.CanvasTexture;
}

let cachedTextures: StudioTextures | null = null;

function createNoiseTexture(
  draw: (ctx: CanvasRenderingContext2D, size: number) => void,
  repeatX: number,
  repeatY: number
): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    draw(ctx, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.needsUpdate = true;
  return tex;
}

// Deterministic pseudo-random helper so procedural textures never shimmer across reloads
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getOrCreateTextures(): StudioTextures | null {
  if (typeof document === 'undefined') return null;
  if (cachedTextures) return cachedTextures;

  // 1. Sand-cast aluminum grain
  const castAluminum = createNoiseTexture(
    (ctx, size) => {
      const img = ctx.createImageData(size, size);
      const rand = mulberry32(101);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = Math.floor(110 + rand() * 90);
        img.data[i] = v;
        img.data[i + 1] = v;
        img.data[i + 2] = v;
        img.data[i + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
    },
    3,
    3
  );

  // 2. Directional brushed / machined forged steel
  const brushedSteel = createNoiseTexture(
    (ctx, size) => {
      ctx.fillStyle = '#808080';
      ctx.fillRect(0, 0, size, size);
      const rand = mulberry32(202);
      for (let y = 0; y < size; y++) {
        const lum = Math.floor(95 + rand() * 85);
        ctx.fillStyle = `rgb(${lum},${lum},${lum})`;
        ctx.fillRect(0, y, size, 1);
      }
      for (let i = 0; i < 420; i++) {
        const x = rand() * size;
        const y = rand() * size;
        const w = 24 + rand() * 90;
        const lum = Math.floor(70 + rand() * 140);
        ctx.fillStyle = `rgba(${lum},${lum},${lum},0.35)`;
        ctx.fillRect(x, y, w, 1);
      }
    },
    2,
    2
  );

  // 3. Fine matte EPDM rubber grain
  const rubberGrain = createNoiseTexture(
    (ctx, size) => {
      const img = ctx.createImageData(size, size);
      const rand = mulberry32(303);
      for (let i = 0; i < img.data.length; i += 4) {
        const v = Math.floor(100 + rand() * 75);
        img.data[i] = v;
        img.data[i + 1] = v;
        img.data[i + 2] = v;
        img.data[i + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
    },
    4,
    4
  );

  // 4. Stamped sheet steel micro-texture
  const stampedSteel = createNoiseTexture(
    (ctx, size) => {
      ctx.fillStyle = '#7c7c7c';
      ctx.fillRect(0, 0, size, size);
      const rand = mulberry32(404);
      for (let i = 0; i < 1600; i++) {
        const x = rand() * size;
        const y = rand() * size;
        const r = 1 + rand() * 2;
        const lum = Math.floor(95 + rand() * 65);
        ctx.fillStyle = `rgba(${lum},${lum},${lum},0.3)`;
        ctx.fillRect(x, y, r, r);
      }
    },
    2,
    2
  );

  cachedTextures = {
    castAluminum,
    brushedSteel,
    rubberGrain,
    stampedSteel,
  };
  return cachedTextures;
}

export function useStudioTextures(): StudioTextures | null {
  return useMemo(() => getOrCreateTextures(), []);
}
