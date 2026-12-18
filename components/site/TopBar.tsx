"use client";
import { useEffect, useState } from "react";
import { C, sections } from "./theme";

function useScrollProgress() {
  const [state, setState] = useState({
    progress: 0,
    bounds: sections.map((_, i) => i / sections.length),
  });
  useEffect(() => {
    const read = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      const bounds = sections.map((s) => {
        const el = document.getElementById(s.id);
        return el && max > 0
          ? Math.min(1, Math.max(0, (el.offsetTop - 80) / max))
          : 0;
      });
      setState({ progress, bounds });
    };
    read();
    addEventListener("scroll", read, { passive: true });
    addEventListener("resize", read);
    return () => {
      removeEventListener("scroll", read);
      removeEventListener("resize", read);
    };
  }, []);
  return state;
}

export default function TopBar() {
  const { progress, bounds } = useScrollProgress();
  const current = Math.max(
    0,
    bounds.findLastIndex((b) => progress >= b - 0.001),
  );
  const done = progress > 0.995;
  const [clock, setClock] = useState("");
  useEffect(() => {
    const f = () =>
      setClock(
        new Date().toLocaleTimeString("en-US", {
          timeZone: "America/New_York",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }),
      );
    f();
    const id = setInterval(f, 10000);
    return () => clearInterval(id);
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur"
      style={{ borderColor: C.line, background: "rgba(7,9,11,0.85)" }}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-2 font-mono text-[11px]">
        <a href="#top" className="font-sans text-base font-black italic">
          RB<span style={{ color: C.lime }}>.</span>
        </a>
        <nav className="flex flex-1 gap-1">
          {sections.map((s, i) => {
            const state =
              i < current || done ? "done" : i === current ? "now" : "todo";
            return (
              <a
                key={s.id}
                href={`#${s.id}`}
                aria-label={s.label}
                className="group flex-1"
              >
                <span
                  className="block h-1 rounded-sm transition-colors"
                  style={{
                    background: state === "todo" ? C.line : C.lime,
                    opacity: state === "done" ? 0.45 : 1,
                  }}
                />
                <span
                  className="mt-1 hidden truncate group-hover:text-white sm:block"
                  style={{ color: state === "todo" ? C.dim : C.text }}
                >
                  {s.label}
                </span>
              </a>
            );
          })}
        </nav>
        <span
          className="hidden tabular-nums lg:inline"
          style={{ color: C.dim }}
        >
          Boston {clock}
        </span>
      </div>
    </header>
  );
}
