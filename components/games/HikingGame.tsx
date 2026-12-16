"use client";
import { useMemo, useState } from "react";

/**
 * "Beat Dijkstra": hike across a generated topographic map from camp to the
 * summit, spending as little energy as possible. Every step costs 1, each
 * level climbed costs 3, each level descended costs 1.5, and lakes can't be
 * crossed. At the summit, the
 * optimal route (Dijkstra's algorithm) is revealed for comparison.
 */

const N = 9;

// Low → high: lake, meadows, forest, scrub, rock, snow.
const PALETTE = [
  "#5b86b0",
  "#7fb07a",
  "#6e9f5f",
  "#8fae63",
  "#b3b46b",
  "#c7a978",
  "#a8876a",
  "#8c7563",
  "#c9c0b6",
  "#f6f3ec",
];

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeMap(seed: number) {
  // Retry until the summit is reachable around the lakes.
  for (let attempt = 0; ; attempt++) {
    const rnd = mulberry32(seed * 31 + attempt);
    const bumps = [
      { x: 7, y: 1, a: 5, s: 2.6 },
      ...Array.from({ length: 10 }, () => ({
        x: rnd() * 8,
        y: rnd() * 8,
        a: (rnd() < 0.55 ? 1 : -1) * (2.5 + rnd() * 3.5),
        s: 0.7 + rnd() * 0.8,
      })),
    ];
    const raw = Array.from({ length: N * N }, (_, i) => {
      const r = Math.floor(i / N),
        c = i % N;
      return (
        bumps.reduce(
          (sum, b) =>
            sum +
            b.a * Math.exp(-((c - b.x) ** 2 + (r - b.y) ** 2) / (2 * b.s ** 2)),
          0,
        ) +
        rnd() * 1.2
      );
    });
    const lo = Math.min(...raw),
      hi = Math.max(...raw);
    const h = raw.map((v) =>
      Math.min(8, Math.round(((v - lo) / (hi - lo)) * 9)),
    );
    const start = (N - 1) * N;
    let summit = -1;
    for (let i = 0; i < N * N; i++) {
      if (
        Math.floor(i / N) <= 2 &&
        i % N >= 6 &&
        (summit < 0 || h[i] > h[summit])
      )
        summit = i;
    }
    h[summit] = 9;
    h[start] = Math.max(1, Math.min(h[start], 2));
    const best = dijkstra(h, start, summit);
    if (best) return { h, start, summit, best };
  }
}

const neighbors = (i: number) => {
  const r = Math.floor(i / N),
    c = i % N;
  const out: number[] = [];
  if (r > 0) out.push(i - N);
  if (r < N - 1) out.push(i + N);
  if (c > 0) out.push(i - 1);
  if (c < N - 1) out.push(i + 1);
  return out;
};

// Lakes (elevation 0) can't be crossed.
const stepCost = (h: number[], a: number, b: number) =>
  1 + 3 * Math.max(0, h[b] - h[a]) + 1.5 * Math.max(0, h[a] - h[b]);

function dijkstra(h: number[], start: number, goal: number) {
  const dist = Array(N * N).fill(Infinity);
  const prev = Array(N * N).fill(-1);
  const done = Array(N * N).fill(false);
  dist[start] = 0;
  for (;;) {
    let u = -1;
    for (let i = 0; i < N * N; i++)
      if (!done[i] && dist[i] < Infinity && (u < 0 || dist[i] < dist[u])) u = i;
    if (u < 0 || u === goal) break;
    done[u] = true;
    for (const v of neighbors(u)) {
      if (h[v] === 0) continue;
      const alt = dist[u] + stepCost(h, u, v);
      if (alt < dist[v]) {
        dist[v] = alt;
        prev[v] = u;
      }
    }
  }
  if (dist[goal] === Infinity) return null;
  const path = [goal];
  while (path[0] !== start) path.unshift(prev[path[0]]);
  return { cost: dist[goal] as number, path };
}

const center = (i: number) => `${(i % N) + 0.5},${Math.floor(i / N) + 0.5}`;

export default function HikingGame() {
  const [seed, setSeed] = useState(
    () => Math.floor(Math.random() * 9000) + 1000,
  );
  const map = useMemo(() => makeMap(seed), [seed]);
  const best = map.best;
  const [path, setPath] = useState<number[]>([map.start]);

  const here = path[path.length - 1];
  const done = here === map.summit;
  const spent = path
    .slice(1)
    .reduce((s, b, k) => s + stepCost(map.h, path[k], b), 0);
  const nextSteps = done ? [] : neighbors(here).filter((i) => map.h[i] > 0);

  const newTrail = () => {
    const s = Math.floor(Math.random() * 9000) + 1000;
    setSeed(s);
    setPath([makeMap(s).start]);
  };

  const ratio = spent / best.cost;
  const verdict =
    ratio <= 1.0001
      ? "Perfect route. You are Dijkstra."
      : ratio <= 1.1
        ? "Mountain goat. Within 10% of optimal."
        : ratio <= 1.3
          ? "Solid hike, with a few scenic detours."
          : "You took the scenic route. Very scenic.";

  return (
    <div className="select-none">
      <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-muted">
        <span>Trail #{seed}</span>
        <span>
          Energy used: <b className="text-ink">{spent.toFixed(1)}</b> · Steps:{" "}
          {path.length - 1}
        </span>
      </div>

      <div className="relative aspect-square w-full overflow-hidden rounded-xl border-[1.5px] border-ink">
        <div className="grid h-full w-full grid-cols-9 grid-rows-9">
          {map.h.map((v, i) => {
            const isNext = nextSteps.includes(i);
            return (
              <button
                key={i}
                type="button"
                disabled={!isNext}
                onClick={() => setPath([...path, i])}
                aria-label={
                  v === 0
                    ? "Lake"
                    : `Elevation ${v}${isNext ? ", step here" : ""}`
                }
                className={`relative flex items-center justify-center font-mono text-[10px] text-[#17150f]/35 transition ${
                  isNext
                    ? "cursor-pointer z-10 shadow-[inset_0_0_0_2px_rgba(23,21,15,0.55)] hover:brightness-110"
                    : ""
                }`}
                style={{ backgroundColor: PALETTE[v] }}
              >
                {v === 0 ? "≈" : v}
              </button>
            );
          })}
        </div>

        <svg
          viewBox={`0 0 ${N} ${N}`}
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {done && (
            <polyline
              points={best.path.map(center).join(" ")}
              fill="none"
              stroke="var(--accent-2)"
              strokeWidth={0.14}
              strokeDasharray="0.25 0.18"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          <polyline
            points={path.map(center).join(" ")}
            fill="none"
            stroke="var(--accent)"
            strokeWidth={0.12}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {[
          [map.start, "⛺"],
          [map.summit, "🚩"],
          [here, "🥾"],
        ].map(([i, emoji], k) => (
          <span
            key={k}
            className="pointer-events-none absolute flex items-center justify-center text-[clamp(14px,4.5vw,24px)]"
            style={{
              left: `${((i as number) % N) * (100 / N)}%`,
              top: `${Math.floor((i as number) / N) * (100 / N)}%`,
              width: `${100 / N}%`,
              height: `${100 / N}%`,
              zIndex: 20,
            }}
          >
            {emoji}
          </span>
        ))}
      </div>

      {done ? (
        <div className="mt-4 rounded-xl border-[1.5px] border-ink bg-sun/40 p-4">
          <p className="font-serif text-2xl text-ink">
            Summit! {spent.toFixed(1)} energy vs Dijkstra&apos;s{" "}
            {best.cost.toFixed(1)}
          </p>
          <p className="mt-1 text-sm text-ink-soft">
            {verdict} The dashed blue line is the optimal route.
          </p>
        </div>
      ) : (
        <p className="mt-3 text-xs leading-relaxed text-ink-soft">
          Tap an outlined square to step. Each step costs <b>1</b>, each level
          you climb costs <b>3</b>, and each level you descend costs <b>1.5</b>.
          Lakes are impassable. Numbers are elevation.
        </p>
      )}

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          disabled={path.length < 2 || done}
          onClick={() => setPath(path.slice(0, -1))}
          className="sticker bg-paper enabled:hover:bg-paper-deep disabled:opacity-40"
        >
          ↶ Undo
        </button>
        <button
          type="button"
          onClick={() => setPath([map.start])}
          className="sticker bg-paper hover:bg-paper-deep"
        >
          Restart
        </button>
        <button
          type="button"
          onClick={newTrail}
          className="sticker ml-auto bg-accent-2 text-paper hover:-rotate-2"
        >
          New trail
        </button>
      </div>
    </div>
  );
}
