import { DASH_WARNING_LIGHTS } from '@/data/curriculum/dashLights';
import { UGANDA_GARAGE_GLOSSARY } from '@/data/curriculum/glossary';
import { SERVICE_PROCEDURES } from '@/data/curriculum/services';
import { VEHICLES } from '@/data/vehicles';
import type { ModuleId } from '@/types/polo';

export type ObdResultKind = 'dash-light' | 'part-3d' | 'service-lab' | 'glossary';

export interface UnifiedObdResult {
  id: string;
  kind: ObdResultKind;
  title: string;
  subtitle: string;
  codes: string[];
  vehicleLabel: string;
  vehicleId?: string;
  moduleId?: ModuleId;
  partId?: string;
  dashLightId?: string;
  diyOrTip: string;
  fixOrSpec?: string;
  estimatedUgx?: string;
  luganda?: string;
  swahili?: string;
  searchBlob: string;
}

export const POPULAR_UGANDA_CODES = [
  { code: 'P0571', label: 'Polo EPC (Brake Switch)' },
  { code: 'P0016', label: 'Polo BTS Timing Chain' },
  { code: '00566', label: 'Polo EHPS Steering' },
  { code: 'P0741', label: 'Polo 09G Hot Flare' },
  { code: 'P0011', label: 'Fielder 1NZ VVT-i' },
  { code: 'P0841', label: 'Fielder CVT Shudder' },
  { code: 'P0A80', label: 'Aqua Hybrid HV Pack' },
  { code: 'P0087', label: 'Prado 1KD Fuel Rail' },
  { code: 'P2764', label: 'Subaru CVT Solenoid' },
  { code: 'P2458', label: 'Mazda DPF Dilution' },
];

export function decodeObdPrefix(rawQuery: string): {
  code: string;
  system: string;
  scope: string;
  subsystem: string;
} | null {
  const clean = rawQuery.trim().toUpperCase();
  const match = clean.match(/^([PCBU])([0-3])([0-9A-F])([0-9A-F]{2})$/);
  if (!match) return null;

  const [, letter, digit1, digit2] = match;
  const systemMap: Record<string, string> = {
    P: 'Powertrain (Engine, Gearbox & Emissions)',
    C: 'Chassis (ABS, Power Steering, Traction & Suspension)',
    B: 'Body (Airbag/SRS, Immobilizer, Cluster & Cabin)',
    U: 'Network / CAN-Bus Communication',
  };
  const scopeMap: Record<string, string> = {
    '0': 'SAE Generic Standard Code (All Makes)',
    '1': 'Manufacturer-Specific OEM Code (VW / Toyota / Subaru / Mazda)',
    '2': 'SAE / OEM Extended Code',
    '3': 'Reserved / Hybrid & Dual-Fuel Extended Code',
  };
  const subMap: Record<string, string> = {
    '0': 'Fuel & Air Metering / Auxiliary Emissions',
    '1': 'Fuel & Air Metering (MAF, MAP, O2, Temp)',
    '2': 'Injector Circuit & Throttle / Pedal Sensors',
    '3': 'Ignition System & Cylinder Misfire Detection',
    '4': 'Auxiliary Emissions (EGR, EVAP, Catalyst, DPF)',
    '5': 'Vehicle Speed, Idle Control & System Voltage',
    '6': 'ECU / Computer Output Circuits',
    '7': 'Transmission / Gearbox Mechanical & Solenoids',
    '8': 'Transmission Hydraulic Pressure & Switches',
    A: 'Hybrid / High-Voltage Propulsion & HV Battery',
  };

  return {
    code: clean,
    system: systemMap[letter] ?? 'Vehicle Control System',
    scope: scopeMap[digit1] ?? 'Diagnostic Trouble Code',
    subsystem: subMap[digit2] ?? 'System-Specific Circuit',
  };
}

let cachedIndex: UnifiedObdResult[] | null = null;

export function getUnifiedObdIndex(): UnifiedObdResult[] {
  if (cachedIndex) return cachedIndex;

  const items: UnifiedObdResult[] = [];
  const vehicleNameMap = new Map(
    VEHICLES.map((v) => [
      v.id,
      `${v.make === 'Volkswagen' ? 'VW' : v.make} ${v.model.split('/')[0].trim()}`,
    ]),
  );

  // 1. All 31 Dashboard Warning Lights & Every Ranked Cause
  for (const light of DASH_WARNING_LIGHTS) {
    const vLabel = vehicleNameMap.get(light.vehicleId) ?? light.vehicleId;
    for (const cause of light.causes) {
      items.push({
        id: `dash-${light.id}-${cause.rank}`,
        kind: 'dash-light',
        title: `${light.code}: ${cause.title}`,
        subtitle: `${light.name} · ${light.urgency}`,
        codes: cause.obdCodes,
        vehicleLabel: vLabel,
        vehicleId: light.vehicleId,
        moduleId: cause.targetModuleId,
        partId: cause.targetPartId,
        dashLightId: light.id,
        diyOrTip: cause.diyTest,
        fixOrSpec: cause.fix,
        estimatedUgx: cause.estimatedUgx,
        searchBlob: [
          light.code,
          light.name,
          light.whatItMeans,
          cause.title,
          cause.diyTest,
          cause.fix,
          ...cause.obdCodes,
          ...cause.symptomTags,
          vLabel,
        ]
          .join(' ')
          .toLowerCase(),
      });
    }
  }

  // 2. All 20 3D Modules & 100+ 3D Parts
  for (const vehicle of VEHICLES) {
    const vLabel = vehicleNameMap.get(vehicle.id) ?? vehicle.model;
    for (const mod of vehicle.modules) {
      for (const part of mod.parts) {
        const codes = part.obdCodes ?? [];
        items.push({
          id: `part-${vehicle.id}-${mod.id}-${part.id}`,
          kind: 'part-3d',
          title: part.name,
          subtitle: `${mod.shortTitle} · ${part.vwCode ?? part.category}`,
          codes,
          vehicleLabel: vLabel,
          vehicleId: vehicle.id,
          moduleId: mod.id,
          partId: part.id,
          diyOrTip: part.failureSymptoms[0] ?? part.summary,
          fixOrSpec: part.maintenanceNote ?? part.howItWorks,
          searchBlob: [
            part.name,
            part.shortLabel ?? '',
            part.vwCode ?? '',
            part.category,
            part.summary,
            part.maintenanceNote ?? '',
            ...part.failureSymptoms,
            ...codes,
            mod.title,
            vLabel,
          ]
            .join(' ')
            .toLowerCase(),
        });
      }
    }
  }

  // 3. All 7 Hands-On Service Labs
  for (const proc of SERVICE_PROCEDURES) {
    const vLabel = vehicleNameMap.get(proc.vehicleId) ?? proc.vehicleId;
    items.push({
      id: `svc-${proc.id}`,
      kind: 'service-lab',
      title: proc.title,
      subtitle: `Hands-On Service Lab · ${proc.duration}`,
      codes: [proc.hasInteractive3DSim ? 'LIVE 3D SIM' : 'DIY GUIDE'],
      vehicleLabel: vLabel,
      vehicleId: proc.vehicleId,
      moduleId: proc.moduleId,
      diyOrTip: proc.kisekkaCounterName,
      fixOrSpec: proc.fluidOrPartSpec,
      estimatedUgx: proc.estimatedUgx,
      searchBlob: [
        proc.title,
        proc.shortTitle,
        proc.fluidOrPartSpec,
        proc.kisekkaCounterName,
        ...(proc.neverFillTraps?.map((t) => `${t.name} ${t.consequence}`) ?? []),
        ...proc.steps.map((s) => `${s.title} ${s.action}`),
        vLabel,
      ]
        .join(' ')
        .toLowerCase(),
    });
  }

  // 4. All 22 English / Luganda / Swahili Garage Glossary Terms
  for (const entry of UGANDA_GARAGE_GLOSSARY) {
    items.push({
      id: `gloss-${entry.id}`,
      kind: 'glossary',
      title: entry.english,
      subtitle: `Garage Glossary · ${entry.category}`,
      codes: entry.obdHint ? [entry.obdHint] : [],
      vehicleLabel: entry.vehicleTags.slice(0, 2).join(', '),
      diyOrTip: entry.ugandaTip,
      luganda: entry.luganda,
      swahili: entry.swahili,
      searchBlob: [
        entry.english,
        entry.luganda,
        entry.swahili,
        entry.garageSlang,
        entry.ugandaTip,
        entry.obdHint ?? '',
        ...entry.vehicleTags,
      ]
        .join(' ')
        .toLowerCase(),
    });
  }

  cachedIndex = items;
  return items;
}

export function searchUnifiedObd(
  rawQuery: string,
  filterKind: 'all' | ObdResultKind = 'all',
  vehicleIdFilter: string | null = null,
): UnifiedObdResult[] {
  const index = getUnifiedObdIndex();
  const q = rawQuery.trim().toLowerCase();

  const filtered = index.filter((item) => {
    if (filterKind !== 'all' && item.kind !== filterKind) return false;
    if (vehicleIdFilter && item.vehicleId && item.vehicleId !== vehicleIdFilter) {
      return false;
    }
    if (!q) return item.kind === 'dash-light' || item.kind === 'service-lab';
    const tokens = q.split(/\s+/).filter(Boolean);
    return tokens.every((tok) => item.searchBlob.includes(tok));
  });

  // Rank exact OBD code matches first!
  if (!q) return filtered.slice(0, 18);

  return filtered
    .sort((a, b) => {
      const aExact = a.codes.some((c) => c.toLowerCase().includes(q)) ? 2 : 0;
      const bExact = b.codes.some((c) => c.toLowerCase().includes(q)) ? 2 : 0;
      const aTitle = a.title.toLowerCase().includes(q) ? 1 : 0;
      const bTitle = b.title.toLowerCase().includes(q) ? 1 : 0;
      return bExact + bTitle - (aExact + aTitle);
    })
    .slice(0, 30);
}
