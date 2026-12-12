export type ModuleId =
  | 'bts-engine'
  | 'gearbox-09g'
  | 'sensor-map'
  | 'steering-suspension'
  | 'cooling-charging'
  | 'fielder-1nz-engine'
  | 'fielder-super-cvti'
  | 'fielder-rhd-eps'
  | 'aqua-ecvt-powersplit'
  | 'aqua-hv-battery-inverter'
  | 'aqua-1nz-fxe-atkinson'
  | 'prado-1kd-diesel'
  | 'prado-4wd-transfer'
  | 'prado-double-wishbone'
  | 'subaru-boxer-engine'
  | 'subaru-symmetrical-awd'
  | 'subaru-rhd-chassis'
  | 'mazda-skyactiv-engine'
  | 'mazda-skyactiv-drive'
  | 'mazda-rhd-chassis';

export type Vec3 = [number, number, number];

export type ThemeMode = 'light' | 'dark';

export type RightPanelTab = 'overview' | 'diagnostics' | 'service' | 'quiz';

export type LearnSubTab = 'overview' | 'steps';

export type PricingModalTab = 'learners' | 'schools' | 'tools';

export interface QuizQuestion {
  id: string;
  uvtabUnit: string;
  scenario: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  obdHint?: string;
}

export interface GlossaryEntry {
  id: string;
  english: string;
  luganda: string;
  swahili: string;
  garageSlang: string;
  category:
    | 'Engine'
    | 'Transmission'
    | 'Hybrid & Electrical'
    | 'Chassis & RHD'
    | 'Fluids & Service';
  vehicleTags: string[];
  ugandaTip: string;
  obdHint?: string;
}

export interface UgandaLicense {
  code: string;
  plan: 'single' | 'all-access';
  vehicleId?: string;
  provider: 'mtn-momo' | 'airtel-money' | 'card';
  phone: string;
  amountUgx: number;
  activatedAt: string;
}

export interface GearboxSimState {
  drainPlugOpen: boolean;
  standpipeInstalled: boolean;
  fillHoseConnected: boolean;
  topFillActive: boolean;
  engineRunning: boolean;
  gearPosition: 'P' | 'R' | 'N' | 'D';
  atfTempC: number;
  selectedFluid: 'jws3309' | 'dexron3';
  fluidLiters: number; // 0.0 to 4.5 (pan fill target ~3.5L, exact level at standpipe = 3.2L engine running @ 40°C)
  fluidFreshness: 'old' | 'fresh';
}

export interface FillMethodOption {
  id: string;
  label: string;
  badge: string;
  difficulty: 'Easy Shortcut' | 'Factory OEM' | 'Manual Gearbox';
  needsBottomPump: boolean;
  summary: string;
  entryPort: string;
  caveat?: string;
  steps: string[];
  simMode?: 'bottom' | 'top' | 'manual';
}

export interface NeverFillTrap {
  name: string;
  looksLike: string;
  consequence: string;
}

export interface DashLightCause {
  rank: number;
  title: string;
  symptomTags: string[];
  likelihood: 'Very Common' | 'Common' | 'Critical Check';
  diyTest: string;
  fix: string;
  obdCodes: string[];
  estimatedUgx: string;
  targetModuleId: ModuleId;
  targetPartId?: string;
}

export interface DashWarningLight {
  id: string;
  vehicleId: string;
  code: string;
  name: string;
  color: 'amber' | 'red';
  urgency: 'STOP IMMEDIATELY' | 'DRIVE WITH CARE' | 'SERVICE SOON';
  whatItMeans: string;
  canDriveNote: string;
  symptoms: string[];
  causes: DashLightCause[];
}

export interface FielderCvtSimState {
  sideFillPlugOpen: boolean;
  bottomDrainOpen: boolean;
  overflowTubeIn: boolean;
  engineRunning: boolean;
  cvtTempC: number;
  selectedFluid: 'cvt-fe' | 'red-atf';
  fluidLiters: number;
  fluidFreshness: 'old' | 'fresh';
}

export interface SubaruPlugSimState {
  activeDrainPlug: 'none' | 'cvt-8mm' | 'diff-t70';
  sideFillOpen: boolean;
  cvtTempC: number;
  selectedFluid: 'cvtf-ii' | 'red-atf';
}

export interface ServiceToolItem {
  name: string;
  spec: string;
  ugandaNote?: string;
}

export interface ServiceStep {
  step: number;
  title: string;
  action: string;
  torqueOrSpec?: string;
  warning?: string;
  focusPartId?: string;
  simPreset?: Partial<GearboxSimState>;
}

export interface ServiceProcedure {
  id: string;
  vehicleId: string;
  moduleId: ModuleId;
  title: string;
  shortTitle: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  estimatedUgx: string;
  fluidOrPartSpec: string;
  kisekkaCounterName: string;
  hasInteractive3DSim?: boolean;
  simType?: 'polo-09g' | 'fielder-cvt' | 'subaru-awd';
  fillMethods?: FillMethodOption[];
  neverFillTraps?: NeverFillTrap[];
  manualVariantNote?: {
    title: string;
    summary: string;
    specs: string[];
  };
  tools: ServiceToolItem[];
  steps: ServiceStep[];
}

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

export interface LessonStep {
  step: number;
  title: string;
  subtitle: string;
  description: string;
  highlightPartId?: string;
}

export interface PoloPart {
  id: string;
  name: string;
  shortLabel?: string;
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

export interface VehicleProfile {
  id: string;
  make: string;
  model: string;
  year: string;
  code: string;
  drivetrain: string;
  orientation: 'RHD' | 'LHD';
  status: 'live' | 'upcoming';
  tier: string;
  ugandaNotes: string;
  keyFailures: string[];
  singlePassUgx: number;
  modules: PoloModule[];
}
