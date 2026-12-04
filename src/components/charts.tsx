"use client";

import { useState } from "react";
import { resources, supplyGap } from "@/lib/content";

/* Shared bits ------------------------------------------------------------ */

const INK = "#0a2b4c";
const MUTED = "#556c83";
const GRID = "#e3ebf0";
const CHARGE = "#3d7fc4";
const DISCHARGE = "#009f82";
const DEFICIT = "#d9711c";

function Tooltip({ x, y, children, width }: { x: number; y: number | string; children: React.ReactNode; width: number }) {
  // Keep inside the plot horizontally
  const left = Math.min(Math.max(x, 70), width - 70);
  return (
    <div
      className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-lg bg-navy-950 px-3 py-2 text-xs text-white shadow-lg"
      style={{ left: `${(left / width) * 100}%`, top: y }}
    >
      {children}
    </div>
  );
}

function DataTable({ caption, head, rows }: { caption: string; head: string[]; rows: (string | number)[][] }) {
  return (
    <details className="mt-4 text-sm">
      <summary className="cursor-pointer font-medium text-brand-700 hover:underline">View data table</summary>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-left">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-line text-ink-500">
              {head.map((h) => (
                <th key={h} className="py-2 pr-4 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-line/60">
                {r.map((c, j) => (
                  <td key={j} className="py-1.5 pr-4 tabular-nums">
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

function Legend({ items }: { items: { label: string; color: string; dashed?: boolean }[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-navy-700">
      {items.map((i) => (
        <li key={i.label} className="flex items-center gap-2">
          {i.dashed ? (
            <svg width="18" height="4" aria-hidden="true">
              <line x1="0" y1="2" x2="18" y2="2" stroke={i.color} strokeWidth="2" strokeDasharray="4 3" />
            </svg>
          ) : (
            <span className="h-2.5 w-2.5 rounded-sm" style={{ background: i.color }} />
          )}
          {i.label}
        </li>
      ))}
    </ul>
  );
}

/* 1. Daily load profile with BESS shifting -------------------------------- */

// Illustrative hourly national demand shaped to the Jul–Oct 2026 envelope
// (minimum 1,395 MW, peak 2,549 MW). Not metered data.
const LOAD = [
  1560, 1480, 1430, 1400, 1395, 1450, 1650, 1850, 1950, 2000, 2020, 2030, 2010, 2000, 1990, 1980, 2000, 2120, 2380,
  2520, 2549, 2460, 2200, 1850,
];
const bess = (h: number) => (h < 5 ? -178 : h >= 18 && h < 22 ? 200 : 0);

export function LoadProfileChart() {
  const [withBess, setWithBess] = useState(true);
  const [hover, setHover] = useState<number | null>(null);

  const W = 720;
  const H = 260;
  const B = 130; // bess panel height
  const m = { l: 52, r: 16, t: 34, b: 28 };
  const iw = W - m.l - m.r;
  const ih = H - m.t - m.b;
  const yMin = 1200;
  const yMax = 2700;
  const x = (h: number) => m.l + (h / 23) * iw;
  const y = (v: number) => m.t + ih - ((v - yMin) / (yMax - yMin)) * ih;
  const net = LOAD.map((v, h) => v + (withBess ? -bess(h) : 0));
  const line = (arr: number[]) => arr.map((v, h) => `${h ? "L" : "M"}${x(h)},${y(v)}`).join(" ");
  const area = `${line(LOAD)} L${x(23)},${m.t + ih} L${x(0)},${m.t + ih} Z`;

  const by0 = H + 44;
  const bScale = 40 / 200;
  const bw = (iw / 23) * 0.62;

  const onMove = (e: React.PointerEvent<SVGRectElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    setHover(Math.max(0, Math.min(23, Math.round(((px - m.l) / iw) * 23))));
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <Legend
          items={[
            { label: "National demand", color: INK },
            ...(withBess ? [{ label: "Load on other generation, with BESS", color: DISCHARGE, dashed: true }] : []),
            { label: "BESS charging", color: CHARGE },
            { label: "BESS discharging", color: DISCHARGE },
          ]}
        />
        <div role="group" aria-label="Scenario" className="inline-flex rounded-full bg-mist p-1 text-xs font-semibold">
          {[
            [false, "Today"],
            [true, "With 200 MW BESS"],
          ].map(([v, label]) => (
            <button
              key={String(v)}
              type="button"
              aria-pressed={withBess === v}
              onClick={() => setWithBess(v as boolean)}
              className={`rounded-full px-3.5 py-1.5 transition ${
                withBess === v ? "bg-white text-navy-900 shadow-sm" : "text-ink-500 hover:text-navy-900"
              }`}
            >
              {label as string}
            </button>
          ))}
        </div>
      </div>
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H + B}`} className="w-full" role="img" aria-label="Illustrative 24-hour national demand curve with battery charging overnight and discharging in the evening peak">
          {/* peak band */}
          <rect x={x(18)} y={m.t - 26} width={x(22) - x(18)} height={ih + B + 4} fill="#eaf4f2" />
          <text x={(x(18) + x(22)) / 2} y={m.t - 12} textAnchor="middle" fontSize="10" fill={DISCHARGE} fontWeight="600">
            EVENING PEAK
          </text>
          {[1400, 1800, 2200, 2600].map((v) => (
            <g key={v}>
              <line x1={m.l} x2={W - m.r} y1={y(v)} y2={y(v)} stroke={GRID} />
              <text x={m.l - 8} y={y(v) + 3} textAnchor="end" fontSize="10" fill={MUTED}>
                {v.toLocaleString()}
              </text>
            </g>
          ))}
          <text x={12} y={m.t + ih / 2} fontSize="10" fill={MUTED} transform={`rotate(-90 12 ${m.t + ih / 2})`} textAnchor="middle">
            MW
          </text>
          <path d={area} fill={INK} opacity="0.06" />
          <path d={line(LOAD)} fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          {withBess && (
            <path d={line(net)} fill="none" stroke={DISCHARGE} strokeWidth="2" strokeDasharray="5 4" strokeLinejoin="round" />
          )}
          {/* direct label on peak */}
          <text x={x(20) + 10} y={y(2549) - 6} textAnchor="start" fontSize="10" fill={INK} fontWeight="600">
            2,549 MW
          </text>

          {/* BESS panel */}
          <line x1={m.l} x2={W - m.r} y1={by0} y2={by0} stroke="#b8c7d2" />
          <text x={m.l - 8} y={by0 - 36} textAnchor="end" fontSize="10" fill={MUTED}>
            +200
          </text>
          <text x={m.l - 8} y={by0 + 40} textAnchor="end" fontSize="10" fill={MUTED}>
            −178
          </text>
          {LOAD.map((_, h) => {
            const v = bess(h);
            if (!v) return null;
            const hgt = Math.abs(v) * bScale;
            return (
              <rect
                key={h}
                x={x(h) - bw / 2}
                y={v > 0 ? by0 - hgt : by0 + 1}
                width={bw}
                height={hgt}
                rx="3"
                fill={v > 0 ? DISCHARGE : CHARGE}
                opacity={withBess ? 1 : 0.25}
              />
            );
          })}
          <text x={x(5) - 6} y={by0 + 22} textAnchor="start" fontSize="10" fill={MUTED}>
            Charge 00–05
          </text>
          <text x={x(18) - 14} y={by0 - 16} textAnchor="end" fontSize="10" fill={MUTED}>
            Discharge 18–22
          </text>

          {/* x axis */}
          {[0, 3, 6, 9, 12, 15, 18, 21, 23].map((h) => (
            <text key={h} x={x(h)} y={H + B - 4} textAnchor="middle" fontSize="10" fill={MUTED}>
              {String(h).padStart(2, "0")}:00
            </text>
          ))}

          {hover != null && (
            <g>
              <line x1={x(hover)} x2={x(hover)} y1={m.t} y2={H + B - 16} stroke={INK} strokeOpacity="0.3" />
              <circle cx={x(hover)} cy={y(LOAD[hover])} r="4" fill={INK} stroke="white" strokeWidth="2" />
              {withBess && bess(hover) !== 0 && (
                <circle cx={x(hover)} cy={y(net[hover])} r="4" fill={DISCHARGE} stroke="white" strokeWidth="2" />
              )}
            </g>
          )}
          <rect
            x={m.l}
            y={0}
            width={iw}
            height={H + B}
            fill="transparent"
            onPointerMove={onMove}
            onPointerLeave={() => setHover(null)}
          />
        </svg>
        {hover != null && (
          <Tooltip x={x(hover)} y={`${((y(LOAD[hover]) - 8) / (H + B)) * 100}%`} width={W}>
            <p className="font-semibold">{String(hover).padStart(2, "0")}:00</p>
            <p>Demand: {LOAD[hover].toLocaleString()} MW</p>
            {bess(hover) !== 0 && (
              <p>
                BESS: {bess(hover) > 0 ? "+" : ""}
                {bess(hover)} MW {bess(hover) > 0 ? "(discharging)" : "(charging)"}
              </p>
            )}
            {withBess && <p>Other generation: {net[hover].toLocaleString()} MW</p>}
          </Tooltip>
        )}
      </div>
      <DataTable
        caption="Illustrative hourly demand and BESS dispatch"
        head={["Hour", "Demand (MW)", "BESS (MW)", "Load on other generation (MW)"]}
        rows={LOAD.map((v, h) => [`${String(h).padStart(2, "0")}:00`, v, bess(h), v - bess(h)])}
      />
    </div>
  );
}

/* 2. Supply–demand gap (MTP reference scenario) --------------------------- */

export function SupplyGapChart() {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640;
  const H = 280;
  const m = { l: 52, r: 16, t: 24, b: 32 };
  const iw = W - m.l - m.r;
  const ih = H - m.t - m.b;
  const yMin = -360;
  const yMax = 160;
  const y = (v: number) => m.t + ((yMax - v) / (yMax - yMin)) * ih;
  const step = iw / supplyGap.length;
  const bw = step * 0.5;

  return (
    <div>
      <Legend
        items={[
          { label: "Deficit", color: DEFICIT },
          { label: "Surplus", color: DISCHARGE },
        ]}
      />
      <div className="relative mt-4">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Firm capacity minus peak demand plus reserve, 2024 to 2029">
          {[-300, -200, -100, 0, 100].map((v) => (
            <g key={v}>
              <line x1={m.l} x2={W - m.r} y1={y(v)} y2={y(v)} stroke={v === 0 ? "#8aa0b3" : GRID} />
              <text x={m.l - 8} y={y(v) + 3} textAnchor="end" fontSize="10" fill={MUTED}>
                {v}
              </text>
            </g>
          ))}
          {supplyGap.map((d, i) => {
            const cx = m.l + step * i + step / 2;
            const top = d.mw >= 0 ? y(d.mw) : y(0);
            const hgt = Math.abs(y(d.mw) - y(0));
            return (
              <g key={d.year} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)}>
                <rect x={cx - step / 2} y={m.t} width={step} height={ih} fill="transparent" />
                <rect
                  x={cx - bw / 2}
                  y={top}
                  width={bw}
                  height={hgt}
                  rx="4"
                  fill={d.mw < 0 ? DEFICIT : DISCHARGE}
                  opacity={hover == null || hover === i ? 1 : 0.45}
                />
                <text
                  x={cx}
                  y={d.mw < 0 ? y(d.mw) + 14 : y(d.mw) - 6}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  fill={INK}
                >
                  {d.mw > 0 ? "+" : ""}
                  {d.mw}
                </text>
                <text x={cx} y={H - 10} textAnchor="middle" fontSize="11" fill={MUTED}>
                  {d.year}
                </text>
              </g>
            );
          })}
        </svg>
        {hover != null && (
          <Tooltip x={m.l + step * hover + step / 2} y={8} width={W}>
            <p className="font-semibold">{supplyGap[hover].year}</p>
            <p>
              {supplyGap[hover].mw < 0 ? "Deficit" : "Surplus"}: {Math.abs(supplyGap[hover].mw)} MW
            </p>
          </Tooltip>
        )}
      </div>
      <DataTable
        caption="Supply-demand gap, MW"
        head={["Year", "Gap (MW)"]}
        rows={supplyGap.map((d) => [d.year, d.mw])}
      />
    </div>
  );
}

/* 3. Resource potential vs exploited ------------------------------------- */

export function ResourceChart() {
  const [hover, setHover] = useState<number | null>(null);
  const max = 18000;
  return (
    <div>
      <Legend
        items={[
          { label: "Installed (2024)", color: "#007d67" },
          { label: "Estimated potential", color: "#bfe6db" },
        ]}
      />
      <ul className="mt-5 space-y-4">
        {resources.map((r, i) => {
          const pct = (r.exploited / r.potential) * 100;
          return (
            <li
              key={r.name}
              className="relative"
              onPointerEnter={() => setHover(i)}
              onPointerLeave={() => setHover(null)}
            >
              <div className="flex items-baseline justify-between text-sm">
                <span className="font-semibold text-navy-900">{r.name}</span>
                <span className="tabular-nums text-ink-500">
                  {r.exploited.toLocaleString()} / {r.potential.toLocaleString()}
                  {r.name === "Hydropower" ? "+" : r.name === "Biomass" ? "+" : ""} MW
                </span>
              </div>
              <div className="mt-1.5 h-3.5 w-full overflow-hidden rounded-full bg-mist" aria-hidden="true">
                <div
                  className="relative h-full rounded-full bg-mint-200"
                  style={{ width: `${Math.max((r.potential / max) * 100, 2)}%` }}
                >
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-brand-700 ring-2 ring-white"
                    style={{ width: `${Math.max(pct, r.exploited ? 1.5 : 0)}%` }}
                  />
                </div>
              </div>
              {hover === i && (
                <p className="mt-1 text-xs text-ink-500">
                  {r.note} · {pct < 1 ? "<1" : Math.round(pct)}% harnessed
                </p>
              )}
            </li>
          );
        })}
      </ul>
      <DataTable
        caption="Kenya renewable resource potential and installed capacity, MW"
        head={["Resource", "Installed (MW)", "Potential (MW)", "Note"]}
        rows={resources.map((r) => [r.name, r.exploited, r.potential, r.note])}
      />
    </div>
  );
}
