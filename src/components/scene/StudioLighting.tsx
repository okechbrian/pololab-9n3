'use client';

import { ContactShadows, Environment, Grid, Lightformer } from '@react-three/drei';

export default function StudioLighting() {
  return (
    <>
      <hemisphereLight args={['#cbd5e1', '#1e293b', 0.65]} />

      {/* Key Light — crisp cool studio illumination */}
      <directionalLight
        position={[7, 10, 8]}
        intensity={2.2}
        color="#f0f7ff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={28}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0005}
      />

      {/* Fill Light — subtle VW cyan tint */}
      <directionalLight position={[-8, 5, -6]} intensity={0.9} color="#7dd3fc" />

      {/* Rim Light — warm diagnostic amber edge separation */}
      <directionalLight position={[0, 6, -10]} intensity={1.1} color="#fde68a" />

      {/* Bore Accent Light — reveals internal pistons & crank in cutaway */}
      <pointLight position={[0, 0.7, 2.2]} intensity={1.8} distance={7} color="#e0f2fe" />

      {/* Procedural offline studio reflections for metallic PBR surfaces */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#f8fafc"
            position={[0, 6, -4]}
            scale={[12, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#38bdf8"
            position={[-6, 2, 2]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[8, 3, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.3}
            color="#fbbf24"
            position={[6, 2, -2]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[8, 3, 1]}
          />
          <Lightformer
            form="ring"
            intensity={1.2}
            color="#cbd5e1"
            position={[0, -5, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[10, 10, 1]}
          />
        </group>
      </Environment>

      {/* Studio workshop floor reference grid */}
      <Grid
        position={[0, -1.72, 0]}
        args={[28, 28]}
        cellSize={0.5}
        cellThickness={0.5}
        cellColor="#1e293b"
        sectionSize={2.5}
        sectionThickness={1}
        sectionColor="#334155"
        fadeDistance={18}
        fadeStrength={1.5}
        infiniteGrid
      />

      <ContactShadows
        position={[0, -1.71, 0]}
        opacity={0.45}
        scale={12}
        blur={2.4}
        far={5}
        color="#020617"
      />
    </>
  );
}
