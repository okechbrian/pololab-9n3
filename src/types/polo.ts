export type ModuleId =
  | 'bts-engine'
  | 'gearbox-09g'
  | 'sensor-map'
  | 'steering-suspension'
  | 'cooling-charging';

export type Vec3 = [number, number, number];

export interface SensorReadoutSpec {
  label: string;
  pid: string;
  unit: string;
  nominal: number;
  amplitude: number;
  speedScale?: number;
  decimals?: number;
  normalRange: string;
}

export interface PoloPart {
  id: string;
  name: string;
  vwCode?: string;
  category: string;
  cameraPos: Vec3;
  targetPos: Vec3;
  pinPos: Vec3;
  explodedOffset: Vec3;
  summary: string;
  howItWorks: string;
  failureSymptoms: string[];
  maintenanceNote?: string;
  obdCodes?: string[];
  liveReadouts?: SensorReadoutSpec[];
}

export interface ModuleSpec {
  label: string;
  value: string;
}

export interface PoloModule {
  id: ModuleId;
  title: string;
  shortTitle: string;
  subtitle: string;
  phase: number;
  status: 'ready' | 'coming-soon';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  specs: ModuleSpec[];
  defaultCameraPos: Vec3;
  defaultTargetPos: Vec3;
  parts: PoloPart[];
  plannedHighlights?: string[];
}
