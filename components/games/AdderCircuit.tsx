"use client";
import { useState } from "react";

/**
 * A 2-bit ripple-carry adder, the Signal Relay way: flip input bits, watch
 * current flow through real gates, then package the gates into chips.
 *
 *   bit 0 (half adder):  S0 = A0 ⊕ B0,  C0 = A0 · B0
 *   bit 1 (full adder):  S1 = A1 ⊕ B1 ⊕ C0,  S2 = A1·B1 + (A1 ⊕ B1)·C0
 */

type Bit = "A1" | "B1" | "A0" | "B0";
type GateKind = "AND" | "OR" | "XOR";

const INPUTS: { key: Bit; y: number }[] = [
  { key: "A1", y: 60 },
  { key: "B1", y: 120 },
  { key: "A0", y: 240 },
  { key: "B0", y: 300 },
];

function Wire({ d, on }: { d: string; on: boolean }) {
  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke="var(--ink)"
        strokeOpacity={on ? 0 : 0.22}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <path
        d={d}
        fill="none"
        stroke="var(--accent-2)"
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="7 7"
        className="wire-flow"
        style={{ opacity: on ? 1 : 0, transition: "opacity .25s" }}
      />
    </g>
  );
}

function Junction({ x, y, on }: { x: number; y: number; on: boolean }) {
  return (
    <circle
      cx={x}
      cy={y}
      r={4}
      fill={on ? "var(--accent-2)" : "var(--muted)"}
    />
  );
}

function Gate({
  kind,
  x,
  y,
  on,
}: {
  kind: GateKind;
  x: number;
  y: number;
  on: boolean;
}) {
  const body =
    kind === "AND"
      ? `M${x} ${y} H${x + 35} A25 25 0 0 1 ${x + 35} ${y + 50} H${x} Z`
      : `M${x} ${y} Q${x + 15} ${y + 25} ${x} ${y + 50} Q${x + 40} ${y + 50} ${x + 60} ${y + 25} Q${x + 40} ${y} ${x} ${y} Z`;
  return (
    <g>
      {kind === "XOR" && (
        <path
          d={`M${x - 8} ${y} Q${x + 7} ${y + 25} ${x - 8} ${y + 50}`}
          fill="none"
          stroke="var(--ink)"
          strokeWidth={2}
        />
      )}
      <path
        d={body}
        fill={
          on
            ? "color-mix(in srgb, var(--sun) 55%, var(--paper))"
            : "var(--paper)"
        }
        stroke="var(--ink)"
        strokeWidth={2}
        style={{ transition: "fill .25s" }}
      />
      <text
        x={x + (kind === "AND" ? 26 : 28)}
        y={y + 29}
        textAnchor="middle"
        className="fill-ink font-mono text-[10px]"
      >
        {kind}
      </text>
    </g>
  );
}

function Chip({
  x,
  y,
  w,
  h,
  name,
  inside,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  name: string;
  inside: string;
}) {
  return (
    <g>
      <rect
        x={x + 5}
        y={y + 5}
        width={w}
        height={h}
        rx={10}
        fill="var(--ink)"
      />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={10}
        fill="var(--paper-deep)"
        stroke="var(--ink)"
        strokeWidth={2}
      />
      <text
        x={x + w / 2}
        y={y + h / 2 - 2}
        textAnchor="middle"
        className="fill-ink font-mono text-[12px] tracking-[0.12em]"
      >
        {name}
      </text>
      <text
        x={x + w / 2}
        y={y + h / 2 + 16}
        textAnchor="middle"
        className="fill-muted font-mono text-[10px]"
      >
        {inside}
      </text>
    </g>
  );
}

function Led({ y, on, label }: { y: number; on: boolean; label: string }) {
  return (
    <g>
      <circle
        cx={690}
        cy={y}
        r={16}
        fill={on ? "var(--sun)" : "var(--paper-deep)"}
        stroke="var(--ink)"
        strokeWidth={2}
        style={{
          filter: on ? "drop-shadow(0 0 10px var(--sun))" : "none",
          transition: "fill .25s, filter .25s",
        }}
      />
      <text x={716} y={y + 4} className="fill-muted font-mono text-[11px]">
        {label}
      </text>
    </g>
  );
}

export default function AdderCircuit() {
  const [bits, setBits] = useState<Record<Bit, boolean>>({
    A1: true,
    B1: false,
    A0: true,
    B0: true,
  });
  const [chips, setChips] = useState(false);
  const { A1, B1, A0, B0 } = bits;

  const x1 = A1 !== B1;
  const s0 = A0 !== B0;
  const c0 = A0 && B0;
  const and1 = A1 && B1;
  const s1 = x1 !== c0;
  const and2 = x1 && c0;
  const s2 = and1 || and2;

  const a = (A1 ? 2 : 0) + (A0 ? 1 : 0);
  const b = (B1 ? 2 : 0) + (B0 ? 1 : 0);
  const sum = a + b;
  const flip = (k: Bit) => setBits((p) => ({ ...p, [k]: !p[k] }));
  const fade = (visible: boolean) => ({
    opacity: visible ? 1 : 0,
    transition: "opacity .45s ease",
    pointerEvents: visible ? ("auto" as const) : ("none" as const),
  });

  return (
    <div>
      <svg
        viewBox="0 0 760 360"
        className="w-full select-none"
        role="group"
        aria-label="Two-bit adder circuit"
      >
        {/* ---- Gate view ---- */}
        <g style={fade(!chips)} aria-hidden={chips}>
          <Wire d="M62 60 H120 V80 H220" on={A1} />
          <Wire d="M120 80 V155 H220" on={A1} />
          <Wire d="M62 120 H150 V100 H220" on={B1} />
          <Wire d="M150 120 V175 H220" on={B1} />
          <Wire d="M62 240 H220" on={A0} />
          <Wire d="M120 240 V315 H220" on={A0} />
          <Wire d="M62 300 H150 V260 H220" on={B0} />
          <Wire d="M150 300 V335 H220" on={B0} />
          <Wire d="M280 90 H380" on={x1} />
          <Wire d="M310 90 V165 H380" on={x1} />
          <Wire d="M280 325 H330 V110 H380" on={c0} />
          <Wire d="M330 185 H380" on={c0} />
          <Wire d="M280 165 H295 V215 H485 V185 H500" on={and1} />
          <Wire d="M440 175 H465 V165 H500" on={and2} />
          <Wire d="M440 100 H674" on={s1} />
          <Wire d="M560 175 H674" on={s2} />
          <Wire d="M280 250 H674" on={s0} />

          <Junction x={120} y={80} on={A1} />
          <Junction x={150} y={120} on={B1} />
          <Junction x={120} y={240} on={A0} />
          <Junction x={150} y={300} on={B0} />
          <Junction x={310} y={90} on={x1} />
          <Junction x={330} y={185} on={c0} />

          <Gate kind="XOR" x={220} y={65} on={x1} />
          <Gate kind="AND" x={220} y={140} on={and1} />
          <Gate kind="XOR" x={220} y={225} on={s0} />
          <Gate kind="AND" x={220} y={300} on={c0} />
          <Gate kind="XOR" x={380} y={75} on={s1} />
          <Gate kind="AND" x={380} y={150} on={and2} />
          <Gate kind="OR" x={500} y={150} on={s2} />
        </g>

        {/* ---- Chip view ---- */}
        <g style={fade(chips)} aria-hidden={!chips}>
          <Wire d="M62 60 H120 V80 H360" on={A1} />
          <Wire d="M62 120 H360" on={B1} />
          <Wire d="M62 240 H200" on={A0} />
          <Wire d="M62 300 H200" on={B0} />
          <Wire d="M300 250 H674" on={s0} />
          <Wire d="M300 325 H340 V190 H360" on={c0} />
          <Wire d="M520 100 H674" on={s1} />
          <Wire d="M520 175 H674" on={s2} />
          <Chip
            x={200}
            y={225}
            w={100}
            h={120}
            name="HALF ADD"
            inside="2 gates"
          />
          <Chip
            x={360}
            y={60}
            w={160}
            h={150}
            name="FULL ADDER"
            inside="5 gates inside"
          />
        </g>

        {/* ---- Outputs ---- */}
        <Led y={100} on={s1} label="×2" />
        <Led y={175} on={s2} label="×4" />
        <Led y={250} on={s0} label="×1" />

        {/* ---- Input switches ---- */}
        {INPUTS.map(({ key, y }) => (
          <g
            key={key}
            role="switch"
            aria-checked={bits[key]}
            aria-label={`Input ${key}`}
            tabIndex={0}
            onClick={() => flip(key)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                flip(key);
              }
            }}
            className="cursor-pointer outline-none [&:focus-visible>rect]:stroke-accent"
          >
            <text
              x={0}
              y={y + 5}
              className="fill-ink font-serif text-[15px] italic"
            >
              {key}
            </text>
            <rect
              x={22}
              y={y - 13}
              width={40}
              height={26}
              rx={13}
              fill={bits[key] ? "var(--accent-2)" : "var(--paper-deep)"}
              stroke="var(--ink)"
              strokeWidth={2}
              style={{ transition: "fill .2s" }}
            />
            <circle
              cx={bits[key] ? 49 : 35}
              cy={y}
              r={8}
              fill="var(--paper)"
              stroke="var(--ink)"
              strokeWidth={2}
              style={{ transition: "cx .2s" }}
            />
          </g>
        ))}
      </svg>

      <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
        <div aria-live="polite">
          <p className="font-serif text-5xl leading-none text-ink md:text-6xl">
            {a} <span className="text-muted">+</span> {b}{" "}
            <span className="text-muted">=</span>{" "}
            <em className="text-accent">{sum}</em>
          </p>
          <p className="mt-2 font-mono text-[12px] text-muted">
            {a.toString(2).padStart(2, "0")} + {b.toString(2).padStart(2, "0")}{" "}
            ={" "}
            <span className="text-accent-2">
              {sum.toString(2).padStart(3, "0")}
            </span>
          </p>
        </div>
        <button
          type="button"
          onClick={() => setChips(!chips)}
          className="sticker bg-sun px-4 py-2 transition hover:-rotate-2"
        >
          {chips ? "Open the chips ↓" : "Package into chips ↑"}
        </button>
      </div>
    </div>
  );
}
