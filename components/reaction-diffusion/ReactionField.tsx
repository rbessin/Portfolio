"use client";
import { useEffect, useRef } from "react";

/** Gray-Scott reaction–diffusion on WebGL2, with a lower-resolution CPU fallback. */
import { createCpuEngine, hasFastWebGL2 } from "./cpu-engine";
import { createGpuEngine } from "./gpu-engine";
import { buildSeed, parseColor } from "./seed";
import type { Brush } from "./types";

type Props = {
  className?: string;
  /** CSS selector of elements whose text seeds the field. Random seeds otherwise. */
  seedFrom?: string;
  /** Simulation resolution relative to CSS pixels. */
  scale?: number;
  /** Feed / kill rates. Default is the "coral" regime. */
  feed?: number;
  kill?: number;
  /** Second regime to morph to and back from, over `period` seconds. */
  drift?: { feed: number; kill: number; period: number };
  /** Seconds between random seed drops (0 = never). */
  rain?: number;
  alpha?: number;
  stepsPerFrame?: number;
  brushRadius?: number;
  /** CSS custom property that holds the pattern colour. */
  colorVar?: string;
};

export default function ReactionField({
  className = "",
  seedFrom,
  scale = 0.5,
  feed = 0.0545,
  kill = 0.062,
  drift,
  rain = 0,
  alpha = 1,
  stepsPerFrame = 10,
  brushRadius = 0.018,
  colorVar = "--accent",
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const driftFeed = drift?.feed,
    driftKill = drift?.kill,
    driftPeriod = drift?.period;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const gpu = hasFastWebGL2();
    const engine = gpu ? createGpuEngine(canvas) : createCpuEngine(canvas);
    if (!engine) {
      canvas.dataset.unsupported = "true";
      return;
    }
    canvas.dataset.engine = gpu ? "gpu" : "cpu";
    const simScale = gpu ? scale : Math.min(scale, 0.32);
    const steps = gpu
      ? stepsPerFrame
      : Math.max(2, Math.round(stepsPerFrame / 3));

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let W = 0,
      H = 0,
      raf = 0,
      ready = false,
      visible = true,
      disposed = false,
      lastWidth = 0,
      lastRain = performance.now();
    const color = parseColor(
      getComputedStyle(document.documentElement).getPropertyValue(colorVar),
    );
    let brushes: Brush[] = [];

    const params = (): [number, number] => {
      if (driftFeed === undefined || driftKill === undefined || !driftPeriod)
        return [feed, kill];
      const m =
        (1 - Math.cos((2 * Math.PI * performance.now()) / 1000 / driftPeriod)) /
        2;
      return [feed + (driftFeed - feed) * m, kill + (driftKill - kill) * m];
    };

    const setup = () => {
      const box = canvas.getBoundingClientRect();
      if (box.width < 2 || box.height < 2) return;
      lastWidth = box.width;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(box.width * dpr);
      canvas.height = Math.round(box.height * dpr);
      W = Math.max(48, Math.round(box.width * simScale));
      H = Math.max(48, Math.round(box.height * simScale));
      engine.setup(W, H, buildSeed(canvas, W, H, seedFrom));
      ready = true;
    };

    const advance = (n: number) => {
      const [f, k] = params();
      engine.step(n, brushes, f, k);
      brushes = [];
    };

    const loop = (now: number) => {
      if (disposed) return;
      if (visible && !document.hidden && ready) {
        if (rain > 0 && now - lastRain > rain * 1000) {
          lastRain = now;
          brushes.push([Math.random(), Math.random(), 0.02]);
        }
        advance(steps);
        engine.draw(color, alpha);
      }
      raf = requestAnimationFrame(loop);
    };

    const onPointer = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) return;
      brushes = [[x, 1 - y, brushRadius]];
      if (reduced && ready) {
        advance(gpu ? 40 : 15);
        engine.draw(color, alpha);
      }
    };

    const settle = () => {
      advance(gpu ? 1800 : 600);
      engine.draw(color, alpha);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    const ro = new ResizeObserver(() => {
      const w = canvas.getBoundingClientRect().width;
      if (Math.abs(w - lastWidth) > 60) {
        setup();
        if (reduced && ready) settle();
      }
    });

    document.fonts.ready.then(() => {
      if (disposed) return;
      setup();
      ro.observe(canvas);
      window.addEventListener("pointermove", onPointer, { passive: true });
      canvas.dataset.ready = "true";
      if (reduced) {
        if (ready) settle();
      } else {
        raf = requestAnimationFrame(loop);
      }
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      engine.dispose();
    };
  }, [
    seedFrom,
    scale,
    feed,
    kill,
    driftFeed,
    driftKill,
    driftPeriod,
    rain,
    alpha,
    stepsPerFrame,
    brushRadius,
    colorVar,
  ]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
