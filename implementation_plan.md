# Phase 1 Implementation Plan — PoloLab 9N3

## Scope
Build **PoloLab 9N3**, an interactive 3D mechanical explorer tailored to the **2006 Volkswagen Polo 9N3 (1.6L BTS 16V chain-driven engine, 09G 6-speed automatic)**.

## Deliverables
1. **Next.js + TypeScript + Tailwind + R3F + Zustand Architecture**
   - `transpilePackages: ['three']` and client-only dynamic import (`ssr: false`) for `<Canvas>`.
2. **Data-Driven Knowledge Base (`src/types/polo.ts`, `src/data/modules/*.ts`)**
   - Strongly typed `PoloModule` and `PoloPart` records for Module 1 (`bts-engine`) and Phase 2–5 placeholders (`gearbox-09g`, `sensor-map`, `steering-suspension`, `cooling-charging`).
3. **Reusable 3D Infrastructure (`src/components/scene/`)**
   - `SceneCanvas`, `StudioLighting` (three-point lighting + procedural `Lightformer` environment), `CameraRig` (smooth lerp + `OrbitControls` yield on user drag), `SelectablePart` (hover/select emissive highlight + exploded offset lerp), and `PartPins` (`<Html>` callouts).
4. **Module 1: 1.6L BTS 16V Procedural 3D Engine (`BtsEngineAssembly.tsx`)**
   - Accurate 1-3-4-2 four-stroke slider-crank kinematics, forged crankshaft, roller timing chain & sprockets (2:1 ratio), twin camshafts & 16 valves, 4x coil-on-plug ignition coils with timed combustion/spark pulses, composite intake manifold, and tubular exhaust manifold with `G39` O2 sensor.
5. **UI Shell (`src/components/ui/`)**
   - `TopBar`, collapsible `LeftSidebar`, `BottomControlDock`, `InspectorDrawer`, and `ComingSoonView`.
6. **Verification & Public GitHub Sync**
   - `npx tsc --noEmit`, `npm run build`, live browser verification, and push to public repo `okechbrian/pololab-9n3`.
