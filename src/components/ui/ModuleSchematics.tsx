'use client';

import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import type { ModuleId } from '@/types/polo';
import { livePhaseRef, usePoloStore } from '@/store/usePoloStore';

function CardShell({
  title,
  caption,
  badge,
  children,
}: {
  title: string;
  caption?: string;
  badge?: string;
  children: React.ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <div className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="font-display text-[11px] font-bold tracking-wider text-[var(--ink-primary)] uppercase">
            {title}
          </span>
          <div className="flex items-center gap-1.5">
            {badge && (
              <span className="rounded bg-[var(--accent-primary-soft)] px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-[var(--accent-primary)]">
                {badge}
              </span>
            )}
            <button
              type="button"
              onClick={() => setExpanded(true)}
              title="Expand schematic for classroom projector"
              aria-label={`Expand ${title}`}
              className="flex h-5 w-5 items-center justify-center rounded border border-[var(--border-card)] bg-[var(--bg-card)] text-[var(--ink-muted)] transition hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
            >
              <Maximize2 className="h-3 w-3" />
            </button>
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border-card)] bg-[var(--bg-card)] p-2.5">
          {children}
        </div>
        {caption && (
          <p className="mt-2 text-[11px] leading-snug text-[var(--ink-muted)]">
            {caption}
          </p>
        )}
      </div>

      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={() => setExpanded(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-5 shadow-2xl"
          >
            <div className="mb-3 flex items-center justify-between gap-2 border-b border-[var(--border-card)] pb-2.5">
              <div className="flex items-center gap-2">
                <span className="font-display text-sm font-bold tracking-wider text-[var(--ink-primary)] uppercase">
                  {title}
                </span>
                {badge && (
                  <span className="rounded bg-[var(--accent-primary-soft)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--accent-primary)]">
                    {badge}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Close expanded schematic"
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-card)] bg-[var(--bg-card-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card-subtle)] p-5 [&>svg]:h-auto [&>svg]:max-h-[420px]">
              {children}
            </div>
            {caption && (
              <p className="mt-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {caption}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default function ModuleSchematics({ moduleId }: { moduleId: ModuleId }) {
  const isPlaying = usePoloStore((s) => s.isPlaying);
  const selectPart = usePoloStore((s) => s.selectPart);
  const focusSelectedPart = usePoloStore((s) => s.focusSelectedPart);
  const [phase, setPhase] = useState({
    crankDeg: 0,
    firingCyl: 1,
    cvtRatio: 1.42,
  });

  useEffect(() => {
    const sync = () =>
      setPhase({
        crankDeg: livePhaseRef.crankDeg,
        firingCyl: livePhaseRef.firingCyl,
        cvtRatio: livePhaseRef.cvtRatio,
      });
    sync();
    if (!isPlaying) return;
    const id = window.setInterval(sync, 220);
    return () => window.clearInterval(id);
  }, [isPlaying, moduleId]);

  const pickPart = (partId: string) => {
    selectPart(partId);
    focusSelectedPart();
  };

  const activeCol = Math.floor(phase.crankDeg / 180) % 4;
  if (moduleId === 'bts-engine') {
    return (
      <div className="space-y-3">
        <CardShell
          title="TWO UP, TWO DOWN"
          caption="Crankpins 1 & 4 sit together at TDC while 2 & 3 sit 180° opposite at BDC; twin cams spin at half crank speed via a roller chain."
        >
          <svg viewBox="0 0 280 96" className="w-full h-24">
            {/* Crankshaft centerline */}
            <line
              x1="28"
              y1="68"
              x2="255"
              y2="68"
              stroke="var(--ink-muted)"
              strokeWidth="3"
            />
            {/* Chain sprocket left */}
            <circle
              cx="22"
              cy="68"
              r="11"
              fill="none"
              stroke="var(--accent-primary)"
              strokeWidth="2.5"
            />
            <text
              x="22"
              y="91"
              textAnchor="middle"
              fontSize="8"
              fill="var(--ink-muted)"
            >
              Chain
            </text>
            {/* Cylinders 1,2,3,4 */}
            {[
              { x: 65, up: true, label: '1' },
              { x: 118, up: false, label: '2' },
              { x: 171, up: false, label: '3' },
              { x: 224, up: true, label: '4' },
            ].map((cyl) => {
              const py = cyl.up ? 22 : 44;
              const pinY = cyl.up ? 58 : 78;
              return (
                <g key={cyl.label}>
                  <text
                    x={cyl.x}
                    y="12"
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="700"
                    fill="var(--ink-primary)"
                  >
                    {cyl.label}
                  </text>
                  <line
                    x1={cyl.x}
                    y1={py + 12}
                    x2={cyl.x}
                    y2={pinY}
                    stroke="#64748b"
                    strokeWidth="2.5"
                  />
                  <rect
                    x={cyl.x - 12}
                    y={py}
                    width="24"
                    height="14"
                    rx="2"
                    fill="#cbd5e1"
                    stroke="#1e293b"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx={cyl.x}
                    cy={pinY}
                    r="3.5"
                    fill={cyl.up ? 'var(--accent-primary)' : '#b83b28'}
                  />
                </g>
              );
            })}
            <text
              x="262"
              y="60"
              textAnchor="middle"
              fontSize="7.5"
              fill="var(--ink-muted)"
            >
              09G
            </text>
          </svg>
        </CardShell>

        <CardShell
          title="EACH IN ITS TURN (1 - 3 - 4 - 2)"
          badge={`CYL ${phase.firingCyl} FIRING · ${phase.crankDeg}°`}
        >
          <div className="space-y-1.5 text-[10px]">
            <div className="grid grid-cols-5 gap-1 font-semibold text-[var(--ink-muted)]">
              <span>CYL</span>
              <span className={`text-center ${activeCol === 0 ? 'text-[var(--accent-primary)] font-bold' : ''}`}>0°</span>
              <span className={`text-center ${activeCol === 1 ? 'text-[var(--accent-primary)] font-bold' : ''}`}>180°</span>
              <span className={`text-center ${activeCol === 2 ? 'text-[var(--accent-primary)] font-bold' : ''}`}>360°</span>
              <span className={`text-center ${activeCol === 3 ? 'text-[var(--accent-primary)] font-bold' : ''}`}>540°</span>
            </div>
            {[
              {
                cyl: 'CYL 1',
                strokes: ['Power', 'Exhaust', 'Intake', 'Comp'],
              },
              {
                cyl: 'CYL 2',
                strokes: ['Intake', 'Comp', 'Power', 'Exhaust'],
              },
              {
                cyl: 'CYL 3',
                strokes: ['Comp', 'Power', 'Exhaust', 'Intake'],
              },
              {
                cyl: 'CYL 4',
                strokes: ['Exhaust', 'Intake', 'Comp', 'Power'],
              },
            ].map((row) => (
              <div key={row.cyl} className="grid grid-cols-5 items-center gap-1">
                <span className="font-mono font-semibold text-[var(--ink-primary)]">
                  {row.cyl}
                </span>
                {row.strokes.map((s, idx) => {
                  const isLiveCol = idx === activeCol;
                  const style =
                    s === 'Power'
                      ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/40 font-bold'
                      : s === 'Exhaust'
                        ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'
                        : s === 'Intake'
                          ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30'
                          : 'bg-slate-500/15 text-[var(--ink-secondary)] border-slate-500/25';
                  return (
                    <span
                      key={idx}
                      className={`rounded border px-1 py-0.5 text-center text-[9px] transition ${style} ${
                        isLiveCol ? 'ring-1 ring-[var(--accent-primary)] scale-[1.03]' : 'opacity-75'
                      }`}
                    >
                      {s}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </CardShell>
      </div>
    );
  }

  if (moduleId === 'gearbox-09g') {
    return (
      <div className="space-y-3">
        <CardShell
          title="09G TORQUE & PLANETARY PATH"
          caption="Impeller slings ATF into the turbine; Lepelletier planetary clutches step 6 forward speeds before driving the differential."
        >
          <svg viewBox="0 0 280 78" className="w-full h-20">
            <rect
              x="8"
              y="18"
              width="68"
              height="40"
              rx="8"
              fill="#e0f2fe"
              stroke="#174e67"
              strokeWidth="1.4"
            />
            <text
              x="42"
              y="36"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#16222e"
            >
              Converter
            </text>
            <text
              x="42"
              y="48"
              textAnchor="middle"
              fontSize="7.5"
              fill="#174e67"
            >
              TCC Lockup
            </text>

            <line
              x1="76"
              y1="38"
              x2="96"
              y2="38"
              stroke="#174e67"
              strokeWidth="2"
            />

            <rect
              x="96"
              y="14"
              width="86"
              height="48"
              rx="8"
              fill="#f1f5f9"
              stroke="#334155"
              strokeWidth="1.4"
            />
            <text
              x="139"
              y="34"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#16222e"
            >
              Lepelletier
            </text>
            <text
              x="139"
              y="46"
              textAnchor="middle"
              fontSize="7.5"
              fill="#475569"
            >
              Sun • Planets • Ring
            </text>

            <line
              x1="182"
              y1="38"
              x2="202"
              y2="38"
              stroke="#174e67"
              strokeWidth="2"
            />

            <rect
              x="202"
              y="18"
              width="70"
              height="40"
              rx="8"
              fill="#fef3c7"
              stroke="#d97706"
              strokeWidth="1.4"
            />
            <text
              x="237"
              y="36"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#16222e"
            >
              Final Drive
            </text>
            <text
              x="237"
              y="48"
              textAnchor="middle"
              fontSize="7.5"
              fill="#92400e"
            >
              Front Axles
            </text>
          </svg>
        </CardShell>

        <CardShell
          title="09G BOTTOM STANDPIPE & 35–45°C LEVEL CHECK"
          badge="NO DIPSTICK"
          caption="With engine idling in Park at 35°C–45°C, excess JWS 3309 overflows down the green plastic standpipe until it slows to a steady drip. Torque plug to 27 Nm BEFORE shutting engine off."
        >
          <div className="space-y-2">
            <svg viewBox="0 0 280 96" className="w-full h-24">
              {/* Stamped Steel Sump Pan Outline */}
              <path
                d="M 20 18 L 20 72 L 166 72 L 166 80 L 182 80 L 182 72 L 260 72 L 260 18"
                fill="none"
                stroke="#334155"
                strokeWidth="2.4"
              />
              {/* Cherry-Red JWS 3309 ATF Level */}
              <rect
                x="22"
                y="38"
                width="236"
                height="33"
                fill="#e11d48"
                opacity="0.22"
              />
              <line
                x1="22"
                y1="38"
                x2="258"
                y2="38"
                stroke="#e11d48"
                strokeWidth="1.5"
                strokeDasharray="4 2"
              />
              {/* Green Threaded Plastic Standpipe */}
              <rect
                x="169"
                y="38"
                width="10"
                height="38"
                rx="1.5"
                fill="#10b981"
                stroke="#065f46"
                strokeWidth="1.2"
              />
              {/* Overflow Drip Line Down Center of Standpipe */}
              <line
                x1="174"
                y1="40"
                x2="174"
                y2="92"
                stroke="#e11d48"
                strokeWidth="1.8"
                strokeDasharray="3 3"
              />
              <text
                x="30"
                y="32"
                fontSize="8"
                fontWeight="700"
                fill="#be123c"
              >
                EXACT LEVEL @ 35–45°C (ENGINE ON)
              </text>
              <text
                x="190"
                y="54"
                fontSize="7.5"
                fontWeight="700"
                fill="#047857"
              >
                Green Standpipe
              </text>
              <text x="190" y="64" fontSize="7" fill="var(--ink-muted)">
                (5mm Hex · 2 Nm)
              </text>
              <text
                x="120"
                y="90"
                textAnchor="end"
                fontSize="7.5"
                fontWeight="700"
                fill="#be123c"
              >
                5mm Plug Removed → Steady Drip
              </text>
            </svg>
            <div className="space-y-1">
              <div className="flex justify-between font-mono text-[10px] text-[var(--ink-muted)]">
                <span>20°C Cold</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  35°C – 45°C SET
                </span>
                <span>85°C Hot</span>
              </div>
              <div className="flex h-2.5 overflow-hidden rounded-full border border-[var(--border-card)]">
                <div className="w-[28%] bg-sky-400/50" />
                <div className="w-[24%] bg-emerald-500" />
                <div className="w-[48%] bg-amber-500/60" />
              </div>
            </div>
          </div>
        </CardShell>
      </div>
    );
  }

  if (moduleId === 'sensor-map') {
    return (
      <div className="space-y-3">
        <CardShell
          title="J220 ECU DIAGNOSTIC BUS"
          caption="1.6L BTS uses speed-density (G71 MAP + G42 IAT) rather than a MAF sensor; G28 + G40 synchronize sequential spark."
        >
          <svg viewBox="0 0 280 105" className="w-full h-24">
            {/* Central J220 ECU */}
            <rect
              x="104"
              y="34"
              width="72"
              height="36"
              rx="6"
              fill="#174e67"
            />
            <text
              x="140"
              y="50"
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill="#ffffff"
            >
              J220 ECU
            </text>
            <text
              x="140"
              y="62"
              textAnchor="middle"
              fontSize="7"
              fill="#bae6fd"
            >
              K-Line / CAN
            </text>

            {/* Left input sensors */}
            {[
              { y: 12, label: 'G28 Crank' },
              { y: 44, label: 'G40 Cam' },
              { y: 76, label: 'G62 Temp' },
            ].map((item) => (
              <g key={item.label}>
                <rect
                  x="8"
                  y={item.y}
                  width="64"
                  height="20"
                  rx="4"
                  fill="#f1f5f9"
                  stroke="#94a3b8"
                />
                <text
                  x="40"
                  y={item.y + 13}
                  textAnchor="middle"
                  fontSize="8"
                  fontWeight="600"
                  fill="#16222e"
                >
                  {item.label}
                </text>
                <line
                  x1="72"
                  y1={item.y + 10}
                  x2="104"
                  y2="52"
                  stroke="#0284c7"
                  strokeWidth="1.2"
                  strokeDasharray="3 2"
                />
              </g>
            ))}

            {/* Right sensors/actuators */}
            {[
              { y: 12, label: 'G71/G42 MAP' },
              { y: 44, label: 'G39 Lambda' },
              { y: 76, label: 'J338 Throttle' },
            ].map((item) => (
              <g key={item.label}>
                <rect
                  x="208"
                  y={item.y}
                  width="64"
                  height="20"
                  rx="4"
                  fill="#f1f5f9"
                  stroke="#94a3b8"
                />
                <text
                  x="240"
                  y={item.y + 13}
                  textAnchor="middle"
                  fontSize="8"
                  fontWeight="600"
                  fill="#16222e"
                >
                  {item.label}
                </text>
                <line
                  x1="208"
                  y1={item.y + 10}
                  x2="176"
                  y2="52"
                  stroke="#0284c7"
                  strokeWidth="1.2"
                  strokeDasharray="3 2"
                />
              </g>
            ))}
          </svg>
        </CardShell>
      </div>
    );
  }

  if (moduleId === 'steering-suspension') {
    return (
      <div className="space-y-3">
        <CardShell
          title="RHD (6Q2) CHASSIS TOP VIEW"
          caption="Front ↑: Steering column & pinion sit on the driver's RIGHT side; EHPS pump sits forward on the LEFT rail."
        >
          <svg viewBox="0 0 280 96" className="w-full h-24">
            <text
              x="140"
              y="11"
              textAnchor="middle"
              fontSize="8"
              fontWeight="700"
              fill="var(--accent-primary)"
            >
              ▲ FRONT OF POLO 9N3 (RHD)
            </text>
            {/* Left & Right wheels */}
            <rect
              x="20"
              y="26"
              width="14"
              height="40"
              rx="3"
              fill="#334155"
            />
            <rect
              x="246"
              y="26"
              width="14"
              height="40"
              rx="3"
              fill="#334155"
            />
            {/* EHPS Pump on Front-Left */}
            <circle cx="62" cy="30" r="10" fill="#22c55e" stroke="#166534" />
            <text
              x="62"
              y="19"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="600"
              fill="var(--ink-primary)"
            >
              EHPS (L)
            </text>
            {/* Steering rack behind axle */}
            <line
              x1="34"
              y1="58"
              x2="246"
              y2="58"
              stroke="#475569"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Hydraulic line from FL pump to RHD pinion */}
            <path
              d="M 68 38 Q 120 46 188 56"
              fill="none"
              stroke="#16a34a"
              strokeWidth="1.6"
              strokeDasharray="3 2"
            />
            {/* RHD Steering Column & Wheel on RIGHT */}
            <line
              x1="194"
              y1="58"
              x2="206"
              y2="82"
              stroke="var(--accent-primary)"
              strokeWidth="3.5"
            />
            <ellipse
              cx="208"
              cy="84"
              rx="14"
              ry="4.5"
              fill="none"
              stroke="#b83b28"
              strokeWidth="2"
            />
            <text
              x="156"
              y="88"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="700"
              fill="#b83b28"
            >
              RHD Driver (R) →
            </text>
          </svg>
        </CardShell>

        <CardShell
          title="STOCK 2-WEB vs CUPRA SOLID BUSH"
          caption="Upgrading torn 2-web stock bushes (6Q0 407 183) to solid Cupra bushes (6LL 407 183) removes braking clunk."
        >
          <svg viewBox="0 0 280 76" className="w-full h-18">
            {/* Stock 2-Web Voided */}
            <g transform="translate(72, 34)">
              <circle
                cx="0"
                cy="0"
                r="22"
                fill="#fef3c7"
                stroke="#d97706"
                strokeWidth="2"
              />
              <circle cx="0" cy="-12" r="5.5" fill="#ffffff" stroke="#d97706" />
              <circle cx="0" cy="12" r="5.5" fill="#ffffff" stroke="#d97706" />
              <polygon
                points="-6,-3 0,-6 6,-3 6,3 0,6 -6,3"
                fill="#475569"
              />
              <text
                x="0"
                y="34"
                textAnchor="middle"
                fontSize="8"
                fontWeight="600"
                fill="var(--ink-primary)"
              >
                Stock 2-Web (Tears)
              </text>
            </g>

            {/* Cupra Solid */}
            <g transform="translate(206, 34)">
              <circle
                cx="0"
                cy="0"
                r="22"
                fill="#174e67"
                stroke="#0f172a"
                strokeWidth="2"
              />
              <polygon
                points="-6,-3 0,-6 6,-3 6,3 0,6 -6,3"
                fill="#e2e8f0"
              />
              <text
                x="0"
                y="34"
                textAnchor="middle"
                fontSize="8"
                fontWeight="600"
                fill="var(--accent-primary)"
              >
                6LL Cupra Solid ✓
              </text>
            </g>
          </svg>
        </CardShell>
      </div>
    );
  }

  if (moduleId === 'fielder-1nz-engine') {
    return (
      <div className="space-y-3">
        <CardShell
          title="VVT-i HYDRAULIC CAM PHASING"
          caption="OCV routes pressurized 5W-30 oil into the intake phaser drum—retarded for smooth idle, advanced for mid-range torque."
        >
          <svg viewBox="0 0 280 86" className="w-full h-22">
            <rect
              x="12"
              y="18"
              width="72"
              height="48"
              rx="8"
              fill="#e0f2fe"
              stroke="#0284c7"
              strokeWidth="1.4"
            />
            <text
              x="48"
              y="39"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#0c4a6e"
            >
              OCV Valve
            </text>
            <text
              x="48"
              y="52"
              textAnchor="middle"
              fontSize="7"
              fill="#0284c7"
            >
              Mesh Filter
            </text>

            <line
              x1="84"
              y1="42"
              x2="112"
              y2="42"
              stroke="#f59e0b"
              strokeWidth="2.5"
              strokeDasharray="4 2"
            />

            <circle
              cx="144"
              cy="42"
              r="26"
              fill="#ccfbf1"
              stroke="#0f766e"
              strokeWidth="2"
            />
            <text
              x="144"
              y="39"
              textAnchor="middle"
              fontSize="8"
              fontWeight="700"
              fill="#115e59"
            >
              VVT-i
            </text>
            <text
              x="144"
              y="50"
              textAnchor="middle"
              fontSize="7"
              fill="#0f766e"
            >
              0°–42° CA
            </text>

            <line
              x1="170"
              y1="42"
              x2="196"
              y2="42"
              stroke="var(--accent-primary)"
              strokeWidth="2.2"
            />

            <rect
              x="196"
              y="18"
              width="72"
              height="48"
              rx="8"
              fill="#fef3c7"
              stroke="#d97706"
              strokeWidth="1.4"
            />
            <text
              x="232"
              y="39"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#16222e"
            >
              Intake Cam
            </text>
            <text
              x="232"
              y="52"
              textAnchor="middle"
              fontSize="7"
              fill="#b45309"
            >
              1-3-4-2 Fire
            </text>
          </svg>
        </CardShell>
        <CardShell
          title="1NZ-FE UGANDA OIL & FUEL CARE"
          caption="Clean 5W-30 oil protects the hidden OCV mesh screen; change in-tank fuel filters every 40,000 km against upcountry petrol sediment."
        >
          <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
            <button
              type="button"
              onClick={() => pickPart('nz-vvti-phaser')}
              className="rounded-lg border border-amber-500/35 bg-amber-500/10 p-2 transition hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <div className="font-mono font-bold text-amber-700 dark:text-amber-300">OCV Filter</div>
              <div className="mt-0.5 text-[9px] text-[var(--ink-muted)]">Clean Sludge</div>
            </button>
            <button
              type="button"
              onClick={() => pickPart('nz-coils-injectors')}
              className="rounded-lg border border-sky-500/35 bg-sky-500/10 p-2 transition hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <div className="font-mono font-bold text-sky-700 dark:text-sky-300">Injectors</div>
              <div className="mt-0.5 text-[9px] text-[var(--ink-muted)]">40k Filter</div>
            </button>
            <button
              type="button"
              onClick={() => pickPart('nz-intake-maf')}
              className="rounded-lg border border-emerald-500/35 bg-emerald-500/10 p-2 transition hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <div className="font-mono font-bold text-emerald-700 dark:text-emerald-300">MAF Wire</div>
              <div className="mt-0.5 text-[9px] text-[var(--ink-muted)]">Red Dust</div>
            </button>
          </div>
        </CardShell>
      </div>
    );
  }

  if (moduleId === 'fielder-super-cvti') {
    return (
      <div className="space-y-3">
        <CardShell
          title="CVT CONICAL PULLEY RATIO SHIFT"
          badge={`LIVE ${phase.cvtRatio.toFixed(2)}:1`}
          caption="Low speed: narrow belt on Primary -> wide on Secondary (2.48:1). Highway: Primary squeezes wide -> Secondary opens (0.39:1)."
        >
          <svg viewBox="0 0 280 92" className="w-full h-24">
            {/* Low Ratio (Left) */}
            <text
              x="68"
              y="12"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="700"
              fill="var(--accent-primary)"
            >
              LOW (2.48:1 LAUNCH)
            </text>
            <circle cx="40" cy="48" r="11" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
            <circle cx="96" cy="48" r="22" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
            <line x1="40" y1="37" x2="96" y2="26" stroke="#f59e0b" strokeWidth="2.5" />
            <line x1="40" y1="59" x2="96" y2="70" stroke="#f59e0b" strokeWidth="2.5" />
            <text x="40" y="84" textAnchor="middle" fontSize="7" fill="var(--ink-muted)">Pri</text>
            <text x="96" y="84" textAnchor="middle" fontSize="7" fill="var(--ink-muted)">Sec</text>

            {/* Divider */}
            <line x1="140" y1="18" x2="140" y2="82" stroke="var(--border-card)" strokeDasharray="3 3" />

            {/* Overdrive Ratio (Right) */}
            <text
              x="212"
              y="12"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="700"
              fill="#b83b28"
            >
              OVERDRIVE (0.39:1)
            </text>
            <circle cx="184" cy="48" r="22" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
            <circle cx="240" cy="48" r="11" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
            <line x1="184" y1="26" x2="240" y2="37" stroke="#f59e0b" strokeWidth="2.5" />
            <line x1="184" y1="70" x2="240" y2="59" stroke="#f59e0b" strokeWidth="2.5" />
            <text x="184" y="84" textAnchor="middle" fontSize="7" fill="var(--ink-muted)">Pri</text>
            <text x="240" y="84" textAnchor="middle" fontSize="7" fill="var(--ink-muted)">Sec</text>
          </svg>
        </CardShell>

        <CardShell
          title="TOYOTA CVTF-FE THERMAL CHECK"
          caption="Use ONLY Toyota Genuine CVTF-FE / TC (never red Dexron ATF). Set overflow level idling in Park at 35°C–45°C."
        >
          <div className="space-y-1.5">
            <div className="flex justify-between font-mono text-[10px] text-[var(--ink-muted)]">
              <span>Cold</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">
                35°C – 45°C LEVEL
              </span>
              <span>105°C+ Jam Heat</span>
            </div>
            <div className="flex h-3 overflow-hidden rounded-full border border-[var(--border-card)]">
              <div className="w-[28%] bg-sky-400/50" />
              <div className="w-[24%] bg-emerald-500" />
              <div className="w-[48%] bg-rose-500/60" />
            </div>
          </div>
        </CardShell>
      </div>
    );
  }

  if (moduleId === 'fielder-rhd-eps') {
    return (
      <div className="space-y-3">
        <CardShell
          title="RHD DRY EPS vs HYDRAULIC (TOP VIEW)"
          caption="Front ↑: Electric assist motor sits directly on the RIGHT-hand steering column—zero power steering fluid, pump, or hoses."
        >
          <svg viewBox="0 0 280 96" className="w-full h-24">
            <text
              x="140"
              y="11"
              textAnchor="middle"
              fontSize="8"
              fontWeight="700"
              fill="var(--accent-primary)"
            >
              ▲ FRONT OF FIELDER / VITZ (RHD EPS)
            </text>
            <rect x="20" y="26" width="14" height="40" rx="3" fill="#334155" />
            <rect x="246" y="26" width="14" height="40" rx="3" fill="#334155" />
            <line
              x1="34"
              y1="56"
              x2="246"
              y2="56"
              stroke="#64748b"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <text
              x="86"
              y="44"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="600"
              fill="var(--ink-muted)"
            >
              No Hydraulic Pump / Fluid
            </text>
            {/* RHD Column + EPS Motor on RIGHT */}
            <line
              x1="194"
              y1="56"
              x2="206"
              y2="82"
              stroke="var(--accent-primary)"
              strokeWidth="3.5"
            />
            <rect
              x="206"
              y="60"
              width="24"
              height="12"
              rx="3"
              fill="#0ea5e9"
              stroke="#0369a1"
            />
            <text
              x="218"
              y="56"
              textAnchor="middle"
              fontSize="7"
              fontWeight="700"
              fill="#0284c7"
            >
              EPS Motor
            </text>
            <ellipse
              cx="208"
              cy="84"
              rx="14"
              ry="4.5"
              fill="none"
              stroke="#b83b28"
              strokeWidth="2"
            />
            <text
              x="154"
              y="88"
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="700"
              fill="#b83b28"
            >
              RHD Driver (R) →
            </text>
          </svg>
        </CardShell>
      </div>
    );
  }

  if (moduleId === 'aqua-ecvt-powersplit') {
    return (
      <div className="space-y-3">
        <CardShell
          title="PLANETARY POWER-SPLIT (ZERO BELTS)"
          caption="Petrol engine drives the Planet Carrier; ~72% torque goes straight to Ring/Wheels while ~28% spins MG1 (Sun) to power MG2 electrically."
        >
          <svg viewBox="0 0 280 90" className="w-full h-24">
            <rect x="8" y="24" width="62" height="42" rx="7" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
            <text x="39" y="42" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#92400e">MG1 Gen</text>
            <text x="39" y="54" textAnchor="middle" fontSize="7" fill="#b45309">Sun Gear</text>

            <line x1="70" y1="45" x2="96" y2="45" stroke="#f59e0b" strokeWidth="2.2" />

            <circle cx="140" cy="45" r="30" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2" />
            <text x="140" y="41" textAnchor="middle" fontSize="8" fontWeight="700" fill="#115e59">PSD Gears</text>
            <text x="140" y="53" textAnchor="middle" fontSize="7" fill="#0f766e">1NZ-FXE In</text>

            <line x1="170" y1="45" x2="200" y2="45" stroke="#0284c7" strokeWidth="2.2" />

            <rect x="200" y="24" width="72" height="42" rx="7" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
            <text x="236" y="42" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0c4a6e">MG2 Drive</text>
            <text x="236" y="54" textAnchor="middle" fontSize="7" fill="#0284c7">Ring → Axles</text>

            <path d="M 39 24 Q 140 2 236 24" fill="none" stroke="#ea580c" strokeWidth="2" strokeDasharray="4 2" />
            <text x="140" y="10" textAnchor="middle" fontSize="7" fontWeight="700" fill="#ea580c">500V AC Inverter Path</text>
          </svg>
        </CardShell>
      </div>
    );
  }

  if (moduleId === 'aqua-hv-battery-inverter') {
    return (
      <div className="space-y-3">
        <CardShell
          title="HV BATTERY RED-DUST COOLING PATH"
          caption="Clean the rear-seat mesh intake filter every 10,000 km in Uganda—blocked cabin air causes >50°C heat and premature P0A80 pack failure."
        >
          <svg viewBox="0 0 280 86" className="w-full h-22">
            <rect x="8" y="20" width="60" height="44" rx="6" fill="#fef3c7" stroke="#b45309" strokeWidth="1.5" />
            <text x="38" y="39" textAnchor="middle" fontSize="8" fontWeight="700" fill="#92400e">Dust Filter</text>
            <text x="38" y="51" textAnchor="middle" fontSize="7" fill="#b45309">10k Clean</text>

            <line x1="68" y1="42" x2="94" y2="42" stroke="#0ea5e9" strokeWidth="2.2" strokeDasharray="3 2" />

            <rect x="94" y="16" width="84" height="52" rx="7" fill="#ccfbf1" stroke="#0f766e" strokeWidth="1.5" />
            <text x="136" y="38" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#115e59">20× NiMH Pack</text>
            <text x="136" y="51" textAnchor="middle" fontSize="7" fill="#0f766e">144V · ΔV &lt; 0.3V</text>

            <line x1="178" y1="42" x2="206" y2="42" stroke="#ea580c" strokeWidth="2.5" />

            <rect x="206" y="20" width="66" height="44" rx="6" fill="#fce7f3" stroke="#db2777" strokeWidth="1.5" />
            <text x="239" y="39" textAnchor="middle" fontSize="8" fontWeight="700" fill="#831843">Inverter</text>
            <text x="239" y="51" textAnchor="middle" fontSize="7" fill="#db2777">Pink SLLC</text>
          </svg>
        </CardShell>

        <CardShell
          title="P0A80 MODULE VOLTAGE DELTA (ΔV)"
          badge="HEALTHY < 0.30V"
          caption="When red dust overheats center modules, one weak block drops >0.30V under load and triggers P0A80. Click to inspect pack."
        >
          <button
            type="button"
            onClick={() => pickPart('hv-nimh-pack')}
            className="flex h-16 w-full items-end justify-between gap-1 pt-2 cursor-pointer"
          >
            {[7.5, 7.5, 7.48, 7.45, 7.05, 7.12, 7.46, 7.49, 7.5, 7.52].map(
              (v, i) => {
                const weak = v < 7.25;
                const hPct = Math.max(25, Math.round(((v - 6.8) / 0.8) * 100));
                return (
                  <div key={i} className="flex flex-1 flex-col items-center gap-0.5">
                    <div
                      className={`w-full rounded-t ${weak ? 'bg-rose-500' : 'bg-emerald-500/80'}`}
                      style={{ height: `${hPct * 0.45}px` }}
                    />
                    <span className="font-mono text-[8px] text-[var(--ink-muted)]">
                      B{i + 1}
                    </span>
                  </div>
                );
              }
            )}
          </button>
        </CardShell>
      </div>
    );
  }

  if (moduleId === 'aqua-1nz-fxe-atkinson') {
    return (
      <div className="space-y-3">
        <CardShell
          title="BELTLESS HYBRID ENGINE ARCHITECTURE"
          caption="Zero serpentine belt: electric water pump, electric HV A/C (ND-11 POE oil only!), and cooled EGR cut parasitic drag for 25+ km/L."
        >
          <svg viewBox="0 0 280 84" className="w-full h-22">
            <rect x="10" y="18" width="76" height="46" rx="7" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.4" />
            <text x="48" y="38" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0c4a6e">Electric WP</text>
            <text x="48" y="50" textAnchor="middle" fontSize="7" fill="#0284c7">150k Prev.</text>

            <rect x="102" y="18" width="76" height="46" rx="7" fill="#ccfbf1" stroke="#0f766e" strokeWidth="1.4" />
            <text x="140" y="38" textAnchor="middle" fontSize="8" fontWeight="700" fill="#115e59">Cooled EGR</text>
            <text x="140" y="50" textAnchor="middle" fontSize="7" fill="#0f766e">100k Clean</text>

            <rect x="194" y="18" width="76" height="46" rx="7" fill="#ffedd5" stroke="#ea580c" strokeWidth="1.4" />
            <text x="232" y="38" textAnchor="middle" fontSize="8" fontWeight="700" fill="#9a3412">144V A/C</text>
            <text x="232" y="50" textAnchor="middle" fontSize="7" fill="#ea580c">ND-11 POE</text>
          </svg>
        </CardShell>
      </div>
    );
  }

  if (moduleId === 'prado-1kd-diesel') {
    return (
      <div className="space-y-3">
        <CardShell
          title="1,600-BAR D-4D DIESEL & VNT FLOW"
          caption="Clean filtered diesel pressurizes to 1,600 bar at the common rail while VNT vanes boost intake air through the top-mount intercooler."
        >
          <svg viewBox="0 0 280 86" className="w-full h-22">
            <rect x="8" y="20" width="66" height="44" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
            <text x="41" y="39" textAnchor="middle" fontSize="8" fontWeight="700" fill="#92400e">Water Trap</text>
            <text x="41" y="51" textAnchor="middle" fontSize="7" fill="#b45309">HP3 + SCV</text>

            <line x1="74" y1="42" x2="100" y2="42" stroke="#f59e0b" strokeWidth="2.5" />

            <rect x="100" y="18" width="80" height="48" rx="7" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
            <text x="140" y="39" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0c4a6e">Common Rail</text>
            <text x="140" y="51" textAnchor="middle" fontSize="7" fill="#0284c7">1,600 bar D-4D</text>

            <line x1="180" y1="42" x2="206" y2="42" stroke="#0f766e" strokeWidth="2.5" />

            <rect x="206" y="20" width="66" height="44" rx="6" fill="#ccfbf1" stroke="#0f766e" strokeWidth="1.5" />
            <text x="239" y="39" textAnchor="middle" fontSize="8" fontWeight="700" fill="#115e59">VNT Turbo</text>
            <text x="239" y="51" textAnchor="middle" fontSize="7" fill="#0f766e">Intercooler</text>
          </svg>
        </CardShell>

        <CardShell
          title="1KD-FTV OIL PICKUP STRAINER RISK"
          badge="100k WASHER CHECK"
          caption="Leaking copper injector washers blow carbon into the oil pan, clogging the pickup strainer. Click any stage to inspect in 3D."
        >
          <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
            <button
              type="button"
              onClick={() => pickPart('kd-common-rail')}
              className="rounded-lg border border-amber-500/35 bg-amber-500/10 p-2 transition hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <div className="font-mono font-bold text-amber-700 dark:text-amber-300">1. Washer</div>
              <div className="mt-0.5 text-[9px] text-[var(--ink-muted)]">Copper Seal</div>
            </button>
            <button
              type="button"
              onClick={() => pickPart('kd-iron-block')}
              className="rounded-lg border border-rose-500/35 bg-rose-500/10 p-2 transition hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <div className="font-mono font-bold text-rose-700 dark:text-rose-300">2. Strainer</div>
              <div className="mt-0.5 text-[9px] text-[var(--ink-muted)]">Sump Screen</div>
            </button>
            <button
              type="button"
              onClick={() => pickPart('kd-vnt-turbo')}
              className="rounded-lg border border-sky-500/35 bg-sky-500/10 p-2 transition hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <div className="font-mono font-bold text-sky-700 dark:text-sky-300">3. VNT Oil</div>
              <div className="mt-0.5 text-[9px] text-[var(--ink-muted)]">Turbo Feed</div>
            </button>
          </div>
        </CardShell>
      </div>
    );
  }

  if (moduleId === 'prado-4wd-transfer') {
    return (
      <div className="space-y-3">
        <CardShell
          title="4WD TRANSFER MODES (H4 vs L4 LOCK)"
          caption="Use H4 Unlocked on Kampala tarmac; engage Center Diff Lock and 2.56:1 L4 only on loose mud, gravel, or steep upcountry tracks."
        >
          <svg viewBox="0 0 280 86" className="w-full h-22">
            <rect x="10" y="18" width="76" height="48" rx="7" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.4" />
            <text x="48" y="38" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0c4a6e">H4 Open</text>
            <text x="48" y="51" textAnchor="middle" fontSize="7" fill="#0284c7">1:1 Tarmac</text>

            <rect x="102" y="18" width="76" height="48" rx="7" fill="#fef3c7" stroke="#d97706" strokeWidth="1.4" />
            <text x="140" y="38" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#92400e">H4 Locked</text>
            <text x="140" y="51" textAnchor="middle" fontSize="7" fill="#b45309">50:50 Murram</text>

            <rect x="194" y="18" width="76" height="48" rx="7" fill="#fee2e2" stroke="#b83b28" strokeWidth="1.4" />
            <text x="232" y="38" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#991b1b">L4 Crawl</text>
            <text x="232" y="51" textAnchor="middle" fontSize="7" fill="#b83b28">2.56× Torque</text>
          </svg>
        </CardShell>
      </div>
    );
  }

  if (moduleId === 'prado-double-wishbone') {
    return (
      <div className="space-y-3">
        <CardShell
          title="DOUBLE-WISHBONE LOAD PATH"
          caption="Twin A-arms keep camber flat over washouts while the lower ball joint carries full front weight—inspect for play every 10,000 km."
        >
          <svg viewBox="0 0 280 88" className="w-full h-22">
            <rect x="20" y="20" width="26" height="50" rx="4" fill="#334155" />
            <text x="33" y="48" textAnchor="middle" fontSize="7" fontWeight="700" fill="#ffffff">Frame</text>

            {/* Upper Wishbone */}
            <line x1="46" y1="26" x2="188" y2="26" stroke="#0f766e" strokeWidth="4" strokeLinecap="round" />
            <text x="118" y="18" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#0f766e">Upper Wishbone (UCA)</text>

            {/* Lower Wishbone */}
            <line x1="46" y1="64" x2="192" y2="64" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
            <text x="118" y="79" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="var(--ink-primary)">Lower Wishbone (LCA)</text>

            {/* Lower Ball Joint Highlight */}
            <circle cx="194" cy="64" r="6" fill="#f59e0b" stroke="#92400e" strokeWidth="1.5" />
            <text x="238" y="68" textAnchor="middle" fontSize="7" fontWeight="700" fill="#d97706">Lower BJ ★</text>

            {/* Tall Knuckle & Wheel */}
            <line x1="194" y1="26" x2="194" y2="64" stroke="#64748b" strokeWidth="5" />
            <rect x="206" y="20" width="16" height="50" rx="3" fill="#1e293b" />
          </svg>
        </CardShell>
      </div>
    );
  }

  if (moduleId === 'subaru-boxer-engine') {
    return (
      <div className="space-y-3">
        <CardShell
          title="180° OPPOSED BOXER LAYOUT"
          badge={`CYL ${phase.firingCyl} FIRING`}
          caption="Opposed left & right pistons punch outward together for zero primary vibration; horizontal side heads require clean Subaru Blue coolant."
        >
          <svg viewBox="0 0 280 86" className="w-full h-22">
            <rect x="12" y="16" width="52" height="52" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
            <text x="38" y="38" textAnchor="middle" fontSize="8" fontWeight="700" fill="#92400e">Left Head</text>
            <text x="38" y="50" textAnchor="middle" fontSize="7" fill="#b45309">Cyl 2 &amp; 4</text>

            <line x1="64" y1="42" x2="112" y2="42" stroke="#0284c7" strokeWidth="3" />
            <circle cx="140" cy="42" r="22" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
            <text x="140" y="45" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0c4a6e">Crank</text>
            <line x1="168" y1="42" x2="216" y2="42" stroke="#0284c7" strokeWidth="3" />

            <rect x="216" y="16" width="52" height="52" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
            <text x="242" y="38" textAnchor="middle" fontSize="8" fontWeight="700" fill="#92400e">Right Head</text>
            <text x="242" y="50" textAnchor="middle" fontSize="7" fill="#b45309">Cyl 1 &amp; 3</text>
          </svg>
        </CardShell>
      </div>
    );
  }

  if (moduleId === 'subaru-symmetrical-awd') {
    return (
      <div className="space-y-3">
        <CardShell
          title="SYMMETRICAL INLINE AWD LINE"
          badge="MATCH ALL 4 TIRES"
          caption="Boxer engine, Lineartronic chain CVT, and rear propshaft sit on one straight axis with equal-length front axles for wet-road stability."
        >
          <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
            <button
              type="button"
              onClick={() => pickPart('sub-front-equal-axles')}
              className="rounded-lg border border-sky-500/35 bg-sky-500/10 p-2 transition hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <div className="font-mono font-bold text-sky-700 dark:text-sky-300">Front Diff</div>
              <div className="mt-0.5 text-[9px] text-[var(--ink-muted)]">75W-90 Oil</div>
            </button>
            <button
              type="button"
              onClick={() => pickPart('sub-lineartronic-chain')}
              className="rounded-lg border border-emerald-500/35 bg-emerald-500/10 p-2 transition hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <div className="font-mono font-bold text-emerald-700 dark:text-emerald-300">Chain CVT</div>
              <div className="mt-0.5 text-[9px] text-[var(--ink-muted)]">Green CVTF-II</div>
            </button>
            <button
              type="button"
              onClick={() => pickPart('sub-center-transfer')}
              className="rounded-lg border border-rose-500/35 bg-rose-500/10 p-2 transition hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <div className="font-mono font-bold text-rose-700 dark:text-rose-300">ATS Clutch</div>
              <div className="mt-0.5 text-[9px] text-[var(--ink-muted)]">60:40 → 50:50</div>
            </button>
          </div>
        </CardShell>
      </div>
    );
  }

  if (moduleId === 'subaru-rhd-chassis') {
    return (
      <div className="space-y-3">
        <CardShell
          title="SUBARU UGANDA TOP WEAR POINTS"
          caption="Pressing in genuine vertical rear LCA bushes cures 80 km/h braking shake; bolt-in 5×100 hubs simplify AWD bearing service."
        >
          <div className="grid grid-cols-2 gap-2 text-center text-[10px]">
            <button
              type="button"
              onClick={() => pickPart('sub-lca-bush')}
              className="rounded-lg border border-amber-500/35 bg-amber-500/10 p-2.5 transition hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <div className="font-mono font-bold text-amber-700 dark:text-amber-300">Vertical LCA Bush</div>
              <div className="mt-0.5 text-[9px] text-[var(--ink-muted)]">Braking Shimmy</div>
            </button>
            <button
              type="button"
              onClick={() => pickPart('sub-awd-hubs')}
              className="rounded-lg border border-sky-500/35 bg-sky-500/10 p-2.5 transition hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <div className="font-mono font-bold text-sky-700 dark:text-sky-300">5×100 Bolt-In Hub</div>
              <div className="mt-0.5 text-[9px] text-[var(--ink-muted)]">Highway Hum</div>
            </button>
          </div>
        </CardShell>
      </div>
    );
  }

  if (moduleId === 'mazda-skyactiv-engine') {
    return (
      <div className="space-y-3">
        <CardShell
          title="UGANDA BUYER GUIDE: SKYACTIV-G vs D"
          badge="PETROL G SAFER"
          caption="SKYACTIV-G petrol avoids DPF soot clogs and diesel oil dilution in Kampala stop-start traffic. Click any block to inspect in 3D."
        >
          <div className="grid grid-cols-2 gap-2 text-center text-[10px]">
            <button
              type="button"
              onClick={() => pickPart('maz-sky-core')}
              className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-2.5 transition hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <div className="font-mono font-bold text-emerald-700 dark:text-emerald-300">SKYACTIV-G (Petrol)</div>
              <div className="mt-0.5 text-[9px] text-[var(--ink-muted)]">14:1 · 4-2-1 · No DPF</div>
            </button>
            <button
              type="button"
              onClick={() => pickPart('maz-421-header')}
              className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-2.5 transition hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <div className="font-mono font-bold text-amber-700 dark:text-amber-300">SKYACTIV-D (Diesel)</div>
              <div className="mt-0.5 text-[9px] text-[var(--ink-muted)]">DPF Regen + Sulfur</div>
            </button>
          </div>
        </CardShell>
      </div>
    );
  }

  if (moduleId === 'mazda-skyactiv-drive') {
    return (
      <div className="space-y-3">
        <CardShell
          title="89% FULL-RANGE LOCK-UP 6AT"
          badge="BLUE ATF FZ"
          caption="Zero CVT belt shudder—locks mechanically from 10 km/h using Mazda Blue ATF FZ (check at 50°C under airbox)."
        >
          <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
            <button
              type="button"
              onClick={() => pickPart('maz-lockup-tc')}
              className="rounded-lg border border-sky-500/35 bg-sky-500/10 p-2 cursor-pointer"
            >
              <div className="font-mono font-bold text-sky-700 dark:text-sky-300">89% Lock</div>
              <div className="mt-0.5 text-[9px] text-[var(--ink-muted)]">Direct Feel</div>
            </button>
            <button
              type="button"
              onClick={() => pickPart('maz-planetary-6at')}
              className="rounded-lg border border-amber-500/35 bg-amber-500/10 p-2 cursor-pointer"
            >
              <div className="font-mono font-bold text-amber-700 dark:text-amber-300">6-Speed</div>
              <div className="mt-0.5 text-[9px] text-[var(--ink-muted)]">Planetary</div>
            </button>
            <button
              type="button"
              onClick={() => pickPart('maz-mechatronic-tcm')}
              className="rounded-lg border border-indigo-500/35 bg-indigo-500/10 p-2 cursor-pointer"
            >
              <div className="font-mono font-bold text-indigo-700 dark:text-indigo-300">ATF FZ</div>
              <div className="mt-0.5 text-[9px] text-[var(--ink-muted)]">Blue 60k</div>
            </button>
          </div>
        </CardShell>
      </div>
    );
  }

  if (moduleId === 'mazda-rhd-chassis') {
    return (
      <div className="space-y-3">
        <CardShell
          title="MAZDA Q-85 EFB / i-STOP ALERT"
          badge="NO STD BATTERY"
          caption="Fitting a standard lead-acid battery instead of Q-85 EFB triggers flashing amber i-STOP lights and rapid battery failure."
        >
          <button
            type="button"
            onClick={() => pickPart('maz-ieloop-battery')}
            className="w-full rounded-lg border border-amber-500/40 bg-amber-500/10 p-2.5 text-center text-xs font-mono font-bold text-amber-700 dark:text-amber-300 cursor-pointer"
          >
            Inspect Q-85 EFB Battery &amp; BMS Reset in 3D →
          </button>
        </CardShell>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <CardShell
        title="87°C G12++ THERMAL CIRCUIT"
        caption="Cold coolant enters the belt-driven water pump, absorbs block heat, opens the 87°C thermostat, and cools across the radiator."
      >
        <svg viewBox="0 0 280 86" className="w-full h-22">
          <rect
            x="14"
            y="22"
            width="60"
            height="42"
            rx="6"
            fill="#e0f2fe"
            stroke="#0284c7"
            strokeWidth="1.5"
          />
          <text
            x="44"
            y="41"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            fill="#0c4a6e"
          >
            Radiator
          </text>
          <text
            x="44"
            y="53"
            textAnchor="middle"
            fontSize="7"
            fill="#0284c7"
          >
            F18 Fan
          </text>

          <rect
            x="110"
            y="22"
            width="68"
            height="42"
            rx="6"
            fill="#fef3c7"
            stroke="#d97706"
            strokeWidth="1.5"
          />
          <text
            x="144"
            y="41"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            fill="#16222e"
          >
            BTS Block
          </text>
          <text
            x="144"
            y="53"
            textAnchor="middle"
            fontSize="7"
            fill="#b45309"
          >
            87°C Valve
          </text>

          <rect
            x="208"
            y="22"
            width="58"
            height="42"
            rx="6"
            fill="#fce7f3"
            stroke="#db2777"
            strokeWidth="1.5"
          />
          <text
            x="237"
            y="41"
            textAnchor="middle"
            fontSize="8"
            fontWeight="700"
            fill="#831843"
          >
            G12++ Tank
          </text>
          <text
            x="237"
            y="53"
            textAnchor="middle"
            fontSize="7"
            fill="#db2777"
          >
            & 110A Alt
          </text>

          {/* Hot upper & Cold lower arrows */}
          <line
            x1="110"
            y1="29"
            x2="74"
            y2="29"
            stroke="#ef4444"
            strokeWidth="2.5"
          />
          <line
            x1="74"
            y1="57"
            x2="110"
            y2="57"
            stroke="#0ea5e9"
            strokeWidth="2.5"
          />
          <line
            x1="178"
            y1="43"
            x2="208"
            y2="43"
            stroke="#ec4899"
            strokeWidth="1.8"
            strokeDasharray="3 2"
          />
        </svg>
      </CardShell>
    </div>
  );
}
