"use client";
import { useId, useRef, useState } from "react";

/**
 * "Golden hour": a generated sunset panorama. Drag the viewfinder and zoom to
 * frame a shot; each photo is scored on the rule of thirds (a subject on a
 * power point, the horizon on a third line). Shots are re-rendered from the
 * same scene, cropped by the frame, into a little film strip.
 */

const W = 1200;
const H = 600;

type Scene = {
  horizon: number;
  sun: { x: number; y: number };
  tree: { x: number; h: number };
  far: number[];
  near: number[];
};
type Frame = { x: number; y: number; w: number };
type Shot = { frame: Frame; score: number; id: number };

function makeScene(): Scene {
  const r = Math.random;
  const horizon = 330 + r() * 90;
  return {
    horizon,
    sun: { x: 150 + r() * 900, y: horizon - 70 - r() * 160 },
    tree: { x: 120 + r() * 960, h: 90 + r() * 60 },
    far: Array.from({ length: 9 }, () => 40 + r() * 130),
    near: Array.from({ length: 7 }, () => 15 + r() * 75),
  };
}

function SceneArt({ s }: { s: Scene }) {
  const id = useId().replace(/:/g, "");
  const { horizon: hz, sun, tree } = s;
  const far = `0,${hz} ${s.far.map((p, i) => `${i * 150},${hz - p}`).join(" ")} ${W},${hz}`;
  const near = `0,${hz} ${s.near.map((p, i) => `${i * 200},${hz - p}`).join(" ")} ${W},${hz}`;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3d4f9c" />
          <stop offset="0.55" stopColor="#e9865f" />
          <stop offset="1" stopColor="#ffd59a" />
        </linearGradient>
        <linearGradient id={`${id}lake`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8a275" />
          <stop offset="1" stopColor="#26326a" />
        </linearGradient>
        <radialGradient id={`${id}glow`}>
          <stop offset="0" stopColor="#fff6d8" />
          <stop offset="0.45" stopColor="#ffd27a" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={W} height={hz} fill={`url(#${id}sky)`} />
      <circle cx={sun.x} cy={sun.y} r={120} fill={`url(#${id}glow)`} />
      <circle cx={sun.x} cy={sun.y} r={38} fill="#fff3cf" />
      <polygon points={far} fill="#9a6f8e" opacity={0.85} />
      <polygon points={near} fill="#4c3b63" />
      <rect y={hz} width={W} height={H - hz} fill={`url(#${id}lake)`} />
      {[0, 1, 2, 3, 4].map((k) => (
        <rect
          key={k}
          x={sun.x - (50 - k * 9)}
          y={hz + 10 + k * 16}
          width={(50 - k * 9) * 2}
          height={4}
          rx={2}
          fill="#ffe3a8"
          opacity={0.6 - k * 0.1}
        />
      ))}
      <ellipse cx={tree.x} cy={hz} rx={90} ry={14} fill="#2a2140" />
      <rect
        x={tree.x - 5}
        y={hz - tree.h * 0.35}
        width={10}
        height={tree.h * 0.35}
        fill="#1f1a2e"
      />
      {[0, 1, 2].map((k) => (
        <polygon
          key={k}
          points={`${tree.x - 42 + k * 9},${hz - tree.h * (0.3 + k * 0.22)} ${tree.x + 42 - k * 9},${
            hz - tree.h * (0.3 + k * 0.22)
          } ${tree.x},${hz - tree.h * (0.62 + k * 0.19)}`}
          fill="#1f1a2e"
        />
      ))}
    </g>
  );
}

function score(s: Scene, f: Frame) {
  const fh = (f.w * 2) / 3;
  const inside = (px: number, py: number) =>
    px >= f.x && px <= f.x + f.w && py >= f.y && py <= f.y + fh;
  const power = (px: number, py: number) => {
    if (!inside(px, py)) return 0;
    const u = (px - f.x) / f.w,
      v = (py - f.y) / fh;
    const d = Math.min(
      ...[
        [1 / 3, 1 / 3],
        [2 / 3, 1 / 3],
        [1 / 3, 2 / 3],
        [2 / 3, 2 / 3],
      ].map(([a, b]) => Math.hypot(u - a, v - b)),
    );
    return Math.max(0, 1 - d / 0.22);
  };
  const sunS = power(s.sun.x, s.sun.y);
  const treeS = power(s.tree.x, s.horizon - s.tree.h * 0.6);
  const hv = (s.horizon - f.y) / fh;
  const horizonIn = hv > 0 && hv < 1;
  const horizonS = horizonIn
    ? Math.max(
        0,
        1 - Math.min(Math.abs(hv - 1 / 3), Math.abs(hv - 2 / 3)) / 0.15,
      )
    : 0;
  const subject = Math.max(sunS, treeS);
  const total = Math.round(100 * (0.6 * subject + 0.4 * horizonS));

  let tip: string;
  if (total >= 85) tip = "Gallery-worthy. That's a print.";
  else if (!horizonIn)
    tip = "Get the horizon in the shot. It anchors the photo.";
  else if (horizonS < 0.5)
    tip =
      Math.abs(hv - 0.5) < 0.1
        ? "The horizon's dead center. Slide it onto a third line."
        : "Line the horizon up with one of the grid's horizontal lines.";
  else if (subject < 0.5)
    tip = "Nice horizon! Now put the sun or the tree on a grid crossing.";
  else tip = "Nice frame! Fine-tune it for a higher score.";
  return { total, tip };
}

export default function PhotoGame() {
  const [scene, setScene] = useState<Scene>(makeScene);
  const [frame, setFrame] = useState<Frame>({ x: 300, y: 120, w: 480 });
  const [shots, setShots] = useState<Shot[]>([]);
  const [flash, setFlash] = useState(0);
  const [last, setLast] = useState<ReturnType<typeof score> | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef<{
    px: number;
    py: number;
    fx: number;
    fy: number;
  } | null>(null);

  const fh = (frame.w * 2) / 3;
  const clamp = (f: Frame): Frame => ({
    w: f.w,
    x: Math.min(Math.max(0, f.x), W - f.w),
    y: Math.min(Math.max(0, f.y), H - (f.w * 2) / 3),
  });

  const toSvg = (e: React.PointerEvent) => {
    const el = svg.current!;
    const pt = el.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    return pt.matrixTransform(el.getScreenCTM()!.inverse());
  };

  const shoot = () => {
    const result = score(scene, frame);
    setLast(result);
    setShots((s) =>
      [{ frame, score: result.total, id: Date.now() }, ...s].slice(0, 4),
    );
    setFlash((n) => n + 1);
  };

  const zoom = (w: number) => {
    const cx = frame.x + frame.w / 2,
      cy = frame.y + fh / 2;
    setFrame(clamp({ w, x: cx - w / 2, y: cy - (w * 2) / 3 / 2 }));
  };

  const bestScore = shots.length
    ? Math.max(...shots.map((s) => s.score))
    : null;

  return (
    <div className="select-none">
      <div className="relative overflow-hidden rounded-xl border-[1.5px] border-ink">
        <svg
          ref={svg}
          viewBox={`0 0 ${W} ${H}`}
          className="block w-full touch-none"
          onPointerMove={(e) => {
            if (!drag.current) return;
            const p = toSvg(e);
            const d = drag.current;
            setFrame(
              clamp({ w: frame.w, x: d.fx + p.x - d.px, y: d.fy + p.y - d.py }),
            );
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerLeave={() => (drag.current = null)}
        >
          <SceneArt s={scene} />
          <path
            d={`M0 0H${W}V${H}H0Z M${frame.x} ${frame.y}h${frame.w}v${fh}h${-frame.w}Z`}
            fillRule="evenodd"
            fill="rgba(10,10,20,0.5)"
          />
          <g
            className="cursor-grab active:cursor-grabbing"
            onPointerDown={(e) => {
              (e.target as Element).setPointerCapture?.(e.pointerId);
              const p = toSvg(e);
              drag.current = { px: p.x, py: p.y, fx: frame.x, fy: frame.y };
            }}
          >
            <rect
              x={frame.x}
              y={frame.y}
              width={frame.w}
              height={fh}
              fill="transparent"
              stroke="#fff"
              strokeWidth={3}
            />
            {[1, 2].map((k) => (
              <g key={k} stroke="#fff" strokeOpacity={0.55} strokeWidth={1.5}>
                <line
                  x1={frame.x + (frame.w * k) / 3}
                  x2={frame.x + (frame.w * k) / 3}
                  y1={frame.y}
                  y2={frame.y + fh}
                />
                <line
                  y1={frame.y + (fh * k) / 3}
                  y2={frame.y + (fh * k) / 3}
                  x1={frame.x}
                  x2={frame.x + frame.w}
                />
              </g>
            ))}
            {[1, 2].flatMap((a) =>
              [1, 2].map((b) => (
                <circle
                  key={`${a}${b}`}
                  cx={frame.x + (frame.w * a) / 3}
                  cy={frame.y + (fh * b) / 3}
                  r={5}
                  fill="#fff"
                  opacity={0.8}
                />
              )),
            )}
          </g>
        </svg>
        {flash > 0 && (
          <div
            key={flash}
            className="pointer-events-none absolute inset-0 animate-[flash_0.5s_ease-out_forwards] bg-white"
          />
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <label className="flex flex-1 items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          Zoom
          <input
            type="range"
            min={260}
            max={760}
            value={1020 - frame.w}
            onChange={(e) => zoom(1020 - Number(e.target.value))}
            className="flex-1 accent-[var(--accent-2)]"
          />
        </label>
        <button
          type="button"
          onClick={shoot}
          className="rounded-full border-[1.5px] border-ink bg-accent px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#f6f1e7] shadow-[3px_3px_0_var(--ink)] transition active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        >
          ◉ Shoot
        </button>
        <button
          type="button"
          onClick={() => {
            setScene(makeScene());
            setShots([]);
            setLast(null);
          }}
          className="sticker bg-paper hover:bg-paper-deep"
        >
          New scene
        </button>
      </div>

      <p
        className="mt-3 min-h-[2.5em] text-sm text-ink-soft"
        aria-live="polite"
      >
        {last ? (
          <>
            <b className="font-serif text-xl text-ink">{last.total}/100</b> ·{" "}
            {last.tip}
          </>
        ) : (
          "Drag the frame to compose, then shoot. Aim for the rule of thirds."
        )}
      </p>

      {shots.length > 0 && (
        <div className="mt-2 rounded-xl bg-[#17150f] p-2">
          <div className="grid grid-cols-4 gap-2">
            {shots.map((s) => (
              <figure
                key={s.id}
                className="relative overflow-hidden rounded-md"
              >
                <svg
                  viewBox={`${s.frame.x} ${s.frame.y} ${s.frame.w} ${(s.frame.w * 2) / 3}`}
                  className="block w-full"
                >
                  <SceneArt s={scene} />
                </svg>
                <figcaption
                  className={`absolute right-1 bottom-1 rounded-full px-1.5 font-mono text-[10px] ${
                    s.score === bestScore
                      ? "bg-sun text-[#17150f]"
                      : "bg-[#17150f]/70 text-[#f6f1e7]"
                  }`}
                >
                  {s.score}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
