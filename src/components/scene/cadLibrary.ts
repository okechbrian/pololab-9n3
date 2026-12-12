import * as THREE from 'three';

/**
 * SpannerLab Precision Mechanical CAD Geometry Library
 * Reusable procedural engineering primitives for museum-grade opaque cutaways:
 * - True 3D coiled helical valve springs
 * - Machined 3-ring slipper pistons (LatheGeometry)
 * - Tapered & chamfered deep-well oil sumps (ExtrudeGeometry)
 * - Contoured stepped DOHC valve covers
 * - Hex flange bolts & machined cross-section rim builders
 */

/**
 * Generates a true 3D helical coil spring (e.g. engine valve spring or suspension coil)
 */
export function createHelicalSpringGeometry(
  radius = 0.062,
  height = 0.24,
  turns = 4.5,
  wireRadius = 0.011,
  tubularSegments = 56,
): THREE.TubeGeometry {
  const pts: THREE.Vector3[] = [];
  const totalPts = 64;
  for (let i = 0; i <= totalPts; i++) {
    const t = i / totalPts;
    const angle = t * turns * Math.PI * 2;
    const y = (t - 0.5) * height;
    pts.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, tubularSegments, wireRadius, 8, false);
}

/**
 * Generates a real contoured automotive slipper piston with crown dish and 3 recessed ring grooves
 */
export function createMachinedPistonGeometry(
  radius = 0.365,
  height = 0.44,
): THREE.LatheGeometry {
  const h2 = height / 2;
  const grooveDepth = 0.028;
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, h2 - 0.025), // Slight combustion bowl dish in center
    new THREE.Vector2(radius * 0.62, h2 - 0.022),
    new THREE.Vector2(radius * 0.78, h2),
    new THREE.Vector2(radius - 0.012, h2),
    new THREE.Vector2(radius, h2 - 0.014), // Top land bevel
    // Ring 1 (Top compression)
    new THREE.Vector2(radius, h2 - 0.052),
    new THREE.Vector2(radius - grooveDepth, h2 - 0.052),
    new THREE.Vector2(radius - grooveDepth, h2 - 0.072),
    new THREE.Vector2(radius, h2 - 0.072),
    // Ring 2 (Scraper)
    new THREE.Vector2(radius, h2 - 0.106),
    new THREE.Vector2(radius - grooveDepth, h2 - 0.106),
    new THREE.Vector2(radius - grooveDepth, h2 - 0.126),
    new THREE.Vector2(radius, h2 - 0.126),
    // Ring 3 (Oil control)
    new THREE.Vector2(radius, h2 - 0.162),
    new THREE.Vector2(radius - grooveDepth * 1.15, h2 - 0.162),
    new THREE.Vector2(radius - grooveDepth * 1.15, h2 - 0.19),
    new THREE.Vector2(radius, h2 - 0.19),
    // Skirt
    new THREE.Vector2(radius - 0.004, -h2 + 0.02),
    new THREE.Vector2(radius - 0.02, -h2),
    new THREE.Vector2(radius * 0.72, -h2),
    new THREE.Vector2(radius * 0.72, h2 - 0.22),
    new THREE.Vector2(0.0, h2 - 0.22),
  ];
  return new THREE.LatheGeometry(pts, 32);
}

/**
 * Generates a realistic contoured, chamfered cast-aluminum deep-sump oil pan
 * (shallow front clearance step + deep oil pickup bowl)
 */
export function createContouredSumpGeometry(
  length = 4.28,
  depth = 0.66,
  width = 1.38,
): THREE.ExtrudeGeometry {
  const halfL = length / 2;
  const shape = new THREE.Shape();
  // Cross-section in XY plane (X = engine length, Y = height)
  shape.moveTo(-halfL, 0.3);
  shape.lineTo(halfL, 0.3);
  shape.lineTo(halfL - 0.08, -0.05);
  shape.lineTo(halfL - 0.25, -depth * 0.55);
  // Deep sump pickup well on right/rear half
  shape.lineTo(0.25, -depth * 0.55);
  shape.lineTo(0.05, -depth * 0.28);
  // Shallow front clearance step
  shape.lineTo(-halfL + 0.22, -depth * 0.28);
  shape.lineTo(-halfL + 0.06, -0.04);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.03,
    bevelSegments: 3,
  });
  geo.translate(0, 0, -width / 2);
  return geo;
}

/**
 * Generates a multi-groove 6PK serpentine harmonic damper pulley via LatheGeometry
 */
export function createRibbedPulleyGeometry(
  outerR = 0.38,
  width = 0.22,
  grooves = 5,
): THREE.LatheGeometry {
  const halfW = width / 2;
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.11, -halfW),
    new THREE.Vector2(outerR, -halfW),
    new THREE.Vector2(outerR, -halfW + 0.025),
  ];
  const grooveSpan = width - 0.05;
  const step = grooveSpan / grooves;
  for (let i = 0; i < grooves; i++) {
    const y0 = -halfW + 0.025 + i * step;
    pts.push(new THREE.Vector2(outerR - 0.026, y0 + step * 0.5));
    pts.push(new THREE.Vector2(outerR, y0 + step));
  }
  pts.push(new THREE.Vector2(outerR, halfW));
  pts.push(new THREE.Vector2(0.11, halfW));
  pts.push(new THREE.Vector2(0.11, -halfW));
  return new THREE.LatheGeometry(pts, 32);
}

/**
 * Generates a chamfered stepped DOHC composite valve cover profile
 */
export function createSteppedValveCoverGeometry(
  length = 4.38,
  depth = 0.72,
): THREE.ExtrudeGeometry {
  const halfL = length / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-halfL, 0);
  shape.lineTo(halfL, 0);
  shape.lineTo(halfL - 0.06, 0.24);
  shape.lineTo(halfL - 0.24, 0.34);
  shape.lineTo(-halfL + 0.24, 0.34);
  shape.lineTo(-halfL + 0.06, 0.24);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  return geo;
}

/**
 * Generates an M8/M10 hex flange bolt array positions around a rectangular perimeter
 */
export function generateRectBoltRing(
  widthX: number,
  depthZ: number,
  y: number,
  countX: number,
  countZ: number,
  includeFront = true,
): [number, number, number][] {
  const pts: [number, number, number][] = [];
  const hx = widthX / 2;
  const hz = depthZ / 2;

  for (let i = 0; i < countX; i++) {
    const x = -hx + (i / Math.max(1, countX - 1)) * widthX;
    pts.push([x, y, -hz]); // Back rail
    if (includeFront) {
      pts.push([x, y, hz]); // Front rail
    }
  }
  for (let j = 1; j < countZ - 1; j++) {
    const z = -hz + (j / Math.max(1, countZ - 1)) * depthZ;
    pts.push([-hx, y, z]);
    pts.push([hx, y, z]);
  }
  return pts;
}

/**
 * Generates circular flange bolt coordinates (e.g., gearbox bellhousing ring)
 */
export function generateCircleBoltRing(
  radius: number,
  count: number,
  x: number,
  centerY: number,
  startAngle = Math.PI * 0.35,
  sweep = Math.PI * 1.35,
): [number, number, number][] {
  const pts: [number, number, number][] = [];
  for (let i = 0; i < count; i++) {
    const a = startAngle + (i / Math.max(1, count - 1)) * sweep;
    pts.push([x, centerY + Math.cos(a) * radius, Math.sin(a) * radius]);
  }
  return pts;
}
