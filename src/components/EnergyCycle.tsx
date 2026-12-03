"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";

type Phase = { key: string; label: string; detail: string; color: string };

const PHASES: Record<string, Phase> = {
  charge: {
    key: "charge",
    label: "Charging",
    detail: "Banking surplus geothermal & off-peak energy",
    color: "#7fb3ea",
  },
  solar: {
    key: "solar",
    label: "Grid support",
    detail: "Solar feeds the grid; BESS stands by for frequency & voltage",
    color: "#f7b733",
  },
  discharge: {
    key: "discharge",
    label: "Discharging",
    detail: "200 MW firm power across the evening peak",
    color: "#2fc9a3",
  },
  idle: {
    key: "idle",
    label: "Standby",
    detail: "Reserve held for fast response",
    color: "#9fb3c6",
  },
};

function phaseAt(h: number): Phase {
  if (h < 5) return PHASES.charge;
  if (h >= 18 && h < 22) return PHASES.discharge;
  if (h >= 6 && h < 18) return PHASES.solar;
  return PHASES.idle;
}

function socAt(h: number) {
  if (h < 5) return 10 + (90 * h) / 5;
  if (h < 18) return 100;
  if (h < 22) return 100 - (90 * (h - 18)) / 4;
  return 10;
}

/** 0 at night, 1 at noon */
function daylight(h: number) {
  if (h < 6 || h > 19) return 0;
  return Math.sin(((h - 6) / 13) * Math.PI);
}

function mix(a: string, b: string, t: number) {
  const pa = a.match(/\w\w/g)!.map((x) => parseInt(x, 16));
  const pb = b.match(/\w\w/g)!.map((x) => parseInt(x, 16));
  return (
    "#" +
    pa
      .map((v, i) => Math.round(v + (pb[i] - v) * t))
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
  );
}

const fmt = (h: number) => {
  const hh = Math.floor(h) % 24;
  const mm = Math.floor((h % 1) * 60);
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
};

export function EnergyCycle() {
  const [hour, setHour] = useState(19.5);
  const reduce = useReducedMotion();
  const [userPlaying, setPlaying] = useState<boolean | null>(null);
  const playing = userPlaying ?? !reduce;
  const raf = useRef<number | null>(null);
  const last = useRef<number | null>(null);

  useEffect(() => {
    if (!playing) return;
    const tick = (t: number) => {
      if (last.current != null) {
        const dt = (t - last.current) / 1000;
        setHour((h) => (h + dt * 1.1) % 24); // ~22 s per simulated day
      }
      last.current = t;
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      last.current = null;
    };
  }, [playing]);

  const phase = phaseAt(hour);
  const soc = socAt(hour);
  const day = daylight(hour);
  const evening = hour >= 18 && hour < 22;
  const skyTop = mix("0a1f38", "4f9bd9", day);
  const skyBottom = mix("133353", "cfe8f5", day);
  const sunAngle = ((hour - 6) / 12) * Math.PI;
  const sunX = 300 - Math.cos(sunAngle) * 230;
  const sunY = 210 - Math.sin(sunAngle) * 150;
  const flowIn = phase.key === "charge";
  const flowOut = phase.key === "discharge";
  const solarFlow = day > 0.15;

  return (
    <figure className="relative overflow-hidden rounded-3xl bg-navy-950 shadow-2xl ring-1 ring-white/10">
      <svg viewBox="0 0 600 380" className="block w-full" role="img" aria-labelledby="ec-title ec-desc">
        <title id="ec-title">A day in the life of a grid-forming battery</title>
        <desc id="ec-desc">
          At {fmt(hour)} the battery is {phase.label.toLowerCase()} and holds {Math.round(soc)}% charge. It charges
          between midnight and 5 am and discharges between 6 pm and 10 pm.
        </desc>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={skyTop} />
            <stop offset="1" stopColor={skyBottom} />
          </linearGradient>
          <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={day > 0.2 ? "#2d6b4f" : "#0f2a24"} />
            <stop offset="1" stopColor={day > 0.2 ? "#1f4d39" : "#081a17"} />
          </linearGradient>
          <radialGradient id="sunGlow">
            <stop offset="0" stopColor="#ffd56b" stopOpacity="0.9" />
            <stop offset="1" stopColor="#ffd56b" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="600" height="380" fill="url(#sky)" />

        {/* stars */}
        {day < 0.2 &&
          [
            [40, 40],
            [120, 70],
            [210, 30],
            [330, 55],
            [420, 25],
            [520, 60],
            [560, 110],
            [80, 120],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.3" fill="white" opacity={0.7 - day * 3} />
          ))}

        {/* sun / moon */}
        {hour >= 6 && hour <= 18 ? (
          <g>
            <circle cx={sunX} cy={sunY} r="46" fill="url(#sunGlow)" />
            <circle cx={sunX} cy={sunY} r="16" fill="#ffd56b" />
          </g>
        ) : (
          <g>
            <circle cx="500" cy="62" r="13" fill="#e8eef5" />
            <circle cx="506" cy="57" r="12" fill={skyTop} />
          </g>
        )}

        {/* distant hills */}
        <path d="M0 260 Q120 200 240 245 T480 230 T600 240 V380 H0Z" fill={day > 0.2 ? "#5e9f7f" : "#12302a"} opacity="0.6" />
        <rect y="268" width="600" height="112" fill="url(#ground)" />

        {/* geothermal plant (left back) */}
        <g transform="translate(30 214)">
          <rect x="0" y="22" width="44" height="34" rx="2" fill="#c9d6df" />
          <rect x="10" y="0" width="10" height="26" fill="#b4c3cd" />
          <rect x="26" y="8" width="8" height="18" fill="#b4c3cd" />
          <g className="animate-pulse-soft">
            <circle cx="15" cy="-6" r="7" fill="white" opacity="0.55" />
            <circle cx="22" cy="-16" r="9" fill="white" opacity="0.4" />
          </g>
          <text x="22" y="72" textAnchor="middle" fontSize="9" fill="white" opacity="0.75">
            Geothermal
          </text>
        </g>

        {/* solar field */}
        <g transform="translate(90 284)">
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <g key={`${row}-${col}`} transform={`translate(${col * 34 + row * 10} ${row * 18})`}>
                <polygon
                  points="0,12 28,12 34,0 6,0"
                  fill={solarFlow ? "#1d5fa3" : "#163556"}
                  stroke="#8fb8de"
                  strokeWidth="0.8"
                />
                <line x1="17" y1="12" x2="17" y2="16" stroke="#8fa4b6" strokeWidth="1.2" />
              </g>
            ))
          )}
          <text x="78" y="72" textAnchor="middle" fontSize="9" fill="white" opacity="0.75">
            Solar PV
          </text>
        </g>

        {/* battery block */}
        <g transform="translate(262 262)">
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${i * 30} 0)`}>
              <rect width="26" height="52" rx="3" fill="#eef4f7" stroke="#9fb3c6" />
              <rect x="4" y={6 + 40 * (1 - soc / 100)} width="18" height={40 * (soc / 100)} rx="1.5" fill={phase.color} />
            </g>
          ))}
          <text x="58" y="70" textAnchor="middle" fontSize="9" fill="white" opacity="0.85">
            Grid-forming BESS
          </text>
        </g>

        {/* transmission tower */}
        <g transform="translate(420 196)" stroke="#d5e1e7" strokeWidth="1.6" fill="none">
          <path d="M14 0 L0 90 M14 0 L28 90 M4 60 L24 60 M7 38 L21 38 M2 20 L26 20 M6 60 L22 90 M22 60 L6 90" />
        </g>

        {/* city */}
        <g transform="translate(476 218)">
          {[
            [0, 34, 18],
            [20, 14, 22],
            [44, 40, 16],
            [62, 22, 20],
            [84, 46, 14],
          ].map(([x, y, w], i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height={70 - y} fill={day > 0.2 ? "#6f8aa3" : "#1b3552"} />
              {Array.from({ length: Math.floor((70 - y) / 10) }).map((_, r) => (
                <rect
                  key={r}
                  x={x + 4}
                  y={y + 5 + r * 10}
                  width={w - 8}
                  height="3"
                  fill={evening ? "#ffd56b" : day > 0.2 ? "#a9bccd" : "#33506f"}
                  opacity={evening ? 0.95 : 0.7}
                />
              ))}
            </g>
          ))}
          <text x="50" y="86" textAnchor="middle" fontSize="9" fill="white" opacity="0.75">
            Homes & industry
          </text>
        </g>

        {/* flows */}
        <g fill="none" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 6">
          {/* geothermal -> battery (charging) */}
          <path
            d="M74 250 C150 236 210 236 262 262"
            stroke="#7fb3ea"
            opacity={flowIn ? 1 : 0.08}
            className={flowIn ? "animate-flow" : ""}
          />
          {/* solar -> grid */}
          <path
            d="M210 290 C300 220 380 210 434 206"
            stroke="#f7b733"
            opacity={solarFlow ? 1 : 0.08}
            className={solarFlow ? "animate-flow" : ""}
          />
          {/* battery -> grid -> city */}
          <path
            d="M380 280 C400 250 415 226 434 206 C470 200 500 214 520 224"
            stroke="#2fc9a3"
            opacity={flowOut ? 1 : 0.08}
            className={flowOut ? "animate-flow" : ""}
          />
        </g>
      </svg>

      {/* status bar */}
      <figcaption className="grid gap-4 border-t border-white/10 bg-navy-950/95 p-5 text-white sm:grid-cols-[auto_1fr] sm:items-center">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
            aria-label={playing ? "Pause animation" : "Play animation"}
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
          <div>
            <p className="font-display text-2xl font-bold tabular-nums">{fmt(hour)}</p>
            <p className="text-xs text-white/50">Nairobi time</p>
          </div>
        </div>
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: phase.color }} />
            {phase.label}
            <span className="font-normal text-white/50">· {Math.round(soc)}% state of charge</span>
          </p>
          <p className="mt-0.5 truncate text-xs text-white/60">{phase.detail}</p>
          <label className="sr-only" htmlFor="ec-hour">
            Time of day
          </label>
          <input
            id="ec-hour"
            type="range"
            min={0}
            max={23.99}
            step={0.25}
            value={hour}
            onChange={(e) => {
              setPlaying(false);
              setHour(parseFloat(e.target.value));
            }}
            className="mt-3 w-full accent-brand-500"
          />
        </div>
      </figcaption>
    </figure>
  );
}
