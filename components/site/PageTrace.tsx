"use client";
import { useEffect, useState } from "react";
import { C } from "./theme";

type Span = { label: string; start: number; end: number; color: string };
type Trace = {
  spans: Span[];
  paint: number | null;
  total: number;
  requests: number;
  kb: number;
};

function useTrace() {
  const [trace, setTrace] = useState<Trace | null>(null);
  useEffect(() => {
    const read = () => {
      const nav = performance.getEntriesByType("navigation")[0] as
        PerformanceNavigationTiming | undefined;
      if (!nav) return;
      const res = performance.getEntriesByType(
        "resource",
      ) as PerformanceResourceTiming[];
      const end = nav.loadEventEnd || performance.now();
      const spans: Span[] = [
        {
          label: "DNS + connect",
          start: nav.domainLookupStart,
          end: nav.connectEnd,
          color: C.cyan,
        },
        {
          label: "Server response",
          start: nav.requestStart,
          end: nav.responseStart,
          color: C.amber,
        },
        {
          label: "Download HTML",
          start: nav.responseStart,
          end: nav.responseEnd,
          color: C.purple,
        },
        {
          label: "Parse + run scripts",
          start: nav.responseEnd,
          end: nav.domContentLoadedEventEnd,
          color: C.lime,
        },
        {
          label: "Images + the rest",
          start: nav.domContentLoadedEventEnd,
          end,
          color: C.red,
        },
      ];
      const paint =
        performance.getEntriesByName("first-contentful-paint")[0]?.startTime ??
        null;
      const bytes = res.reduce(
        (sum, r) => sum + (r.transferSize || 0),
        nav.transferSize || 0,
      );
      setTrace({
        spans,
        paint,
        total: end,
        requests: res.length + 1,
        kb: bytes / 1024,
      });
    };
    let id = 0;
    const later = () => {
      id = window.setTimeout(read, 0);
    };
    if (document.readyState === "complete") later();
    else addEventListener("load", later, { once: true });
    return () => {
      clearTimeout(id);
      removeEventListener("load", later);
    };
  }, []);
  return trace;
}

const ms = (t: number) =>
  t >= 1000 ? `${(t / 1000).toFixed(2)} s` : `${Math.round(t)} ms`;

/** How this visit actually loaded, as a waterfall. */
export default function PageTrace() {
  const trace = useTrace();
  const [hover, setHover] = useState<number | null>(null);
  const total = Math.max(1, trace?.total ?? 1);
  const pct = (t: number) =>
    `${Math.min(100, Math.max(0, (t / total) * 100))}%`;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * total);
  return (
    <div
      className="rounded-md border"
      style={{ borderColor: C.line, background: C.panel }}
    >
      <div className="grid gap-x-6 gap-y-3 p-3 sm:grid-cols-[200px_minmax(0,1fr)]">
        <div className="font-mono">
          <p
            className="text-[10px] tracking-[0.18em] uppercase"
            style={{ color: C.dim }}
          >
            This page, traced
          </p>
          <p
            className="mt-1 text-2xl font-bold tabular-nums"
            style={{ color: C.lime }}
          >
            {trace ? ms(trace.total) : "…"}
          </p>
          <p className="text-[11px] tabular-nums" style={{ color: C.dim }}>
            {trace
              ? `${trace.requests} requests · ${Math.round(trace.kb)} KB`
              : "measuring your visit"}
          </p>
          <p
            className="mt-2 font-sans text-xs leading-snug"
            style={{ color: C.soft }}
          >
            I care about performance.
          </p>
        </div>
        <div className="min-w-0">
          <div
            className="relative space-y-1"
            onPointerLeave={() => setHover(null)}
          >
            {(trace?.spans ?? []).map((sp, i) => (
              <div
                key={sp.label}
                className="relative h-2"
                onPointerEnter={() => setHover(i)}
              >
                <span
                  className="absolute inset-0 rounded-sm"
                  style={{ background: C.line }}
                />
                <span
                  className="absolute inset-y-0 rounded-sm"
                  style={{
                    left: pct(sp.start),
                    width: `max(3px, ${pct(sp.end - sp.start)})`,
                    background: sp.color,
                    opacity: hover == null || hover === i ? 1 : 0.3,
                  }}
                />
              </div>
            ))}
            {trace?.paint != null && (
              <span
                className="pointer-events-none absolute -inset-y-1 w-px"
                style={{ left: pct(trace.paint), background: C.text }}
              />
            )}
          </div>
          <div
            className="relative mt-1 h-3 font-mono text-[9px] tabular-nums"
            style={{ color: C.dim }}
          >
            {trace &&
              ticks.map((t, i) => (
                <span
                  key={i}
                  className={`absolute whitespace-nowrap ${i === 0 ? "" : i === ticks.length - 1 ? "-translate-x-full" : "-translate-x-1/2"}`}
                  style={{ left: pct(t) }}
                >
                  {ms(t)}
                </span>
              ))}
          </div>
          <p
            className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 font-mono text-[10px]"
            style={{ color: C.dim }}
          >
            {(trace?.spans ?? []).map((sp, i) => (
              <span
                key={sp.label}
                style={{ color: hover === i ? C.text : undefined }}
              >
                <span style={{ color: sp.color }}>■</span> {sp.label}{" "}
                {ms(sp.end - sp.start)}
              </span>
            ))}
            {trace?.paint != null && (
              <span>
                <span style={{ color: C.text }}>|</span> First paint{" "}
                {ms(trace.paint)}
              </span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
