"use client";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Marathon pacer: 42.195 km compressed into ~40 seconds (1 real second = 5
 * race minutes). Each tap is a stride that adds speed; speed decays on its
 * own. Running fast drains energy quadratically, and hitting zero means you
 * "bonk" and can only walk until you recover. Even pacing wins.
 */

const DIST = 42.195;
const SCALE = 300; // race seconds per real second
const MAX_V = 24; // km/h
const PX_PER_KM = 800;
const BEST_KEY = "marathon-best";

type Sim = { v: number; e: number; d: number; t: number; bonk: boolean };
const fresh = (): Sim => ({ v: 0, e: 100, d: 0, t: 0, bonk: false });

const clock = (s: number) => {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  return `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
};
const pace = (v: number) => {
  if (v < 1) return "–:––";
  const min = 60 / v;
  return `${Math.floor(min)}:${String(Math.round((min % 1) * 60)).padStart(2, "0")}`;
};

function verdict(t: number) {
  if (t < 2 * 3600 + 5 * 60)
    return "World-record pace. Are you sure you're human?";
  if (t < 2 * 3600 + 30 * 60)
    return "Elite. You'd be up front at the Boston Marathon.";
  if (t < 2 * 3600 + 55 * 60)
    return "Boston-qualifier territory. See you on Boylston Street.";
  if (t < 4 * 3600) return "Solid run! Now try holding a steadier pace.";
  return "You finished, and that's what counts. (Try not to bonk.)";
}

export default function MarathonGame() {
  const [phase, setPhase] = useState<"ready" | "running" | "done">("ready");
  const [snap, setSnap] = useState<Sim>(fresh);
  const [best, setBest] = useState<number | null>(() => {
    const b = localStorage.getItem(BEST_KEY);
    return b ? Number(b) : null;
  });
  const sim = useRef<Sim>(fresh());

  const stride = useCallback(() => {
    if (phase === "done") return;
    if (phase === "ready") setPhase("running");
    sim.current.v = Math.min(MAX_V, sim.current.v + 1.6);
  }, [phase]);

  const reset = () => {
    sim.current = fresh();
    setSnap(fresh());
    setPhase("ready");
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space") return;
      e.preventDefault();
      if (!e.repeat) stride();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [stride]);

  useEffect(() => {
    if (phase !== "running") return;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const s = sim.current;
      s.v = Math.max(0, s.v - (s.v * 0.18 + 0.6) * dt);
      if (s.bonk) s.v = Math.min(s.v, 6);
      const drain =
        s.v < 9 ? -(s.bonk ? 3 : 2) : 0.6 + 0.045 * Math.max(0, s.v - 11) ** 2;
      s.e = Math.min(100, s.e - drain * dt);
      if (s.e <= 0) {
        s.e = 0;
        s.bonk = true;
      }
      if (s.bonk && s.e > 50) s.bonk = false;
      s.d += (s.v * dt * SCALE) / 3600;
      s.t += dt * SCALE;

      if (s.d >= DIST) {
        s.d = DIST;
        setSnap({ ...s });
        setPhase("done");
        const prev = Number(localStorage.getItem(BEST_KEY)) || Infinity;
        const nb = Math.min(prev, s.t);
        localStorage.setItem(BEST_KEY, String(nb));
        setBest(nb);
        return;
      }
      setSnap({ ...s });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const { v, e, d, t, bonk } = snap;
  const nextKm = Math.min(Math.floor(d) + 1, 42);
  const kmOffset = (nextKm - d) * PX_PER_KM;
  const finishOffset = (DIST - d) * PX_PER_KM;
  const bobSpeed = Math.max(0.16, 0.9 - v * 0.03);

  return (
    <div className="select-none">
      {/* Road */}
      <div className="relative h-32 overflow-hidden rounded-xl border-[1.5px] border-ink bg-[#8fbf7f]">
        <div className="absolute inset-x-0 top-3 h-3 bg-[#7aa86c]" />
        <div
          className="absolute inset-x-0 top-10 h-16 bg-[#4b4a55]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #f6f1e7 0 26px, transparent 26px)",
            backgroundSize: "60px 3px",
            backgroundRepeat: "repeat-x",
            backgroundPosition: `${-((d * PX_PER_KM) % 60)}px center`,
          }}
        />
        {kmOffset < 700 && d < DIST - 0.3 && (
          <div
            className="absolute top-1 flex flex-col items-center"
            style={{ left: 96 + kmOffset }}
          >
            <span className="rounded-sm bg-sun px-1.5 font-mono text-[10px] text-[#17150f]">
              {nextKm} km
            </span>
            <span className="h-7 w-0.5 bg-[#17150f]" />
          </div>
        )}
        {finishOffset < 700 && (
          <div
            className="absolute top-10 h-16 w-3"
            style={{
              left: 96 + finishOffset,
              backgroundImage:
                "repeating-conic-gradient(#17150f 0 25%, #f6f1e7 0 50%)",
              backgroundSize: "6px 6px",
            }}
          />
        )}
        <span
          className="absolute top-11 left-14 inline-block text-5xl"
          style={{ transform: "scaleX(-1)" }}
        >
          <span
            className="inline-block"
            style={{
              animation:
                phase === "running" && v > 0.5
                  ? `bob ${bobSpeed}s ease-in-out infinite`
                  : "none",
              filter: bonk ? "grayscale(1)" : "none",
            }}
          >
            🏃
          </span>
        </span>
        {bonk && (
          <span className="absolute top-2 right-3 rotate-3 rounded-full border-[1.5px] border-[#17150f] bg-accent px-2.5 py-0.5 font-mono text-[11px] text-[#f6f1e7]">
            BONK! walking it off…
          </span>
        )}
      </div>

      {/* Stats */}
      <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
        {[
          ["Time", clock(t)],
          ["Distance", `${d.toFixed(1)} km`],
          ["Pace", `${pace(v)}/km`],
        ].map(([k, val]) => (
          <div key={k} className="rounded-xl bg-paper-deep px-2 py-2">
            <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              {k}
            </dt>
            <dd className="font-serif text-xl whitespace-nowrap text-ink sm:text-2xl">
              {val}
            </dd>
          </div>
        ))}
      </dl>

      {/* Speed + energy meters */}
      <div className="mt-4 space-y-3">
        <div>
          <div className="mb-1 flex justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            <span>Speed</span>
            <span>easy · sweet spot · danger</span>
          </div>
          <div
            className="relative h-3.5 rounded-full border-[1.5px] border-ink"
            style={{
              background:
                "linear-gradient(90deg, #6f87d9 0 46%, #8fc27a 46% 77%, #f3c14b 77% 83%, #d6402a 83%)",
            }}
          >
            <span
              className="absolute -top-1.5 h-6 w-1.5 rounded-full border border-[#f6f1e7] bg-[#17150f]"
              style={{ left: `calc(${(v / MAX_V) * 100}% - 3px)` }}
            />
          </div>
        </div>
        <div>
          <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            Energy
          </div>
          <div className="h-3.5 overflow-hidden rounded-full border-[1.5px] border-ink bg-paper-deep">
            <div
              className="h-full transition-[background-color] duration-300"
              style={{
                width: `${e}%`,
                backgroundColor:
                  e > 40
                    ? "var(--accent-2)"
                    : e > 20
                      ? "var(--sun)"
                      : "var(--accent)",
              }}
            />
          </div>
        </div>
      </div>

      {phase === "done" ? (
        <div className="mt-5 rounded-xl border-[1.5px] border-ink bg-sun/40 p-4">
          <p className="font-serif text-3xl text-ink">Finished in {clock(t)}</p>
          <p className="mt-1 text-sm text-ink-soft">{verdict(t)}</p>
          <div className="mt-3 flex items-center justify-between">
            <span className="font-mono text-[11px] text-muted">
              Personal best: {best !== null ? clock(best) : "–"}
            </span>
            <button
              type="button"
              onClick={reset}
              className="sticker bg-paper hover:bg-sun"
            >
              Race again
            </button>
          </div>
        </div>
      ) : (
        <>
          <button
            type="button"
            onPointerDown={(ev) => {
              ev.preventDefault();
              stride();
            }}
            className="mt-5 w-full touch-manipulation rounded-xl border-[1.5px] border-ink bg-accent-2 py-4 font-mono text-sm uppercase tracking-[0.16em] text-paper shadow-[4px_4px_0_var(--ink)] transition active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_var(--ink)]"
          >
            {phase === "ready" ? "Tap (or Space) to start" : "Stride!"}
          </button>
          <p className="mt-2 text-center font-mono text-[10px] text-muted">
            {best !== null
              ? `Your best: ${clock(best)}`
              : "Tip: the sweet spot is green. Don't redline it."}
          </p>
        </>
      )}
    </div>
  );
}
