'use client';

import { ContactShadows, Environment, Grid, Lightformer } from '@react-three/drei';
import { usePoloStore } from '@/store/usePoloStore';

export default function StudioLighting() {
  const theme = usePoloStore((s) => s.theme);
  const activeModuleId = usePoloStore((s) => s.activeModuleId);
  const isLight = theme === 'light';

  return (
    <>
      <hemisphereLight
        args={[
          isLight ? '#ffffff' : '#dbeafe',
          isLight ? '#cbd5e1' : '#0f172a',
          isLight ? 1.1 : 0.68,
        ]}
      />

      {/* Key Light — sculpted overhead studio softbox for crisp bevels & shadows */}
      <directionalLight
        position={[6.5, 11.5, 7.5]}
        intensity={isLight ? 2.2 : 2.8}
        color="#f8fafc"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={28}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.00035}
        shadow-radius={2.5}
      />

      {/* Cool Studio Fill Light */}
      <directionalLight
        position={[-9, 4.5, -5]}
        intensity={isLight ? 0.72 : 1.05}
        color={isLight ? '#dbeafe' : '#60a5fa'}
      />

      {/* Warm Machined Rim Accent Light */}
      <directionalLight
        position={[-2, 7.5, -9]}
        intensity={isLight ? 1.15 : 1.75}
        color={isLight ? '#fde68a' : '#fbbf24'}
      />

      {/* Bore & Under-Chassis Accent Light */}
      <pointLight
        position={[0, 0.7, 2.2]}
        intensity={isLight ? 0.8 : 1.6}
        distance={7}
        color="#e0f2fe"
      />
      {!isLight && (
        <pointLight
          position={[0, -1.1, 3.6]}
          intensity={0.75}
          distance={9}
          color="#38bdf8"
        />
      )}

      {/* Procedural offline studio softboxes */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={isLight ? 2.2 : 3.0}
            color="#f8fafc"
            position={[0, 7, -2]}
            scale={[14, 3.5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.8}
            color="#e2e8f0"
            position={[0, 5, 5]}
            rotation={[Math.PI / 3, 0, 0]}
            scale={[10, 2, 1]}
          />
          <Lightformer
            form="rect"
            intensity={isLight ? 1.1 : 1.8}
            color={isLight ? '#bae6fd' : '#38bdf8'}
            position={[-7, 2, 1]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[10, 3.5, 1]}
          />
          <Lightformer
            form="rect"
            intensity={isLight ? 1.0 : 1.6}
            color={isLight ? '#fde68a' : '#fbbf24'}
            position={[7, 2, -2]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[10, 3.5, 1]}
          />
        </group>
      </Environment>

      {/* Drafting-paper or dark engineering floor grid */}
      <Grid
        position={[0, -1.72, 0]}
        args={[28, 28]}
        cellSize={0.5}
        cellThickness={0.55}
        cellColor={isLight ? '#DCE5EE' : '#1e293b'}
        sectionSize={2.5}
        sectionThickness={1}
        sectionColor={isLight ? '#C0D0E0' : '#334155'}
        fadeDistance={18}
        fadeStrength={1.4}
        infiniteGrid
      />

      <ContactShadows
        key={`${activeModuleId}-${theme}`}
        frames={1}
        resolution={256}
        position={[0, -1.71, 0]}
        opacity={isLight ? 0.36 : 0.56}
        scale={12}
        blur={2.1}
        far={5}
        color={isLight ? '#334155' : '#020617'}
      />
    </>
  );
}
