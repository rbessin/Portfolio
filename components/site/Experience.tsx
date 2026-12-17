"use client";
import { useState } from "react";
import { timeline, type TimelineEntry } from "@/content/experience";
import { C } from "./theme";
import { Panel, SectionTitle } from "./ui";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "work", label: "Teams & work" },
  { id: "school", label: "School" },
] as const;

const YEARS = [2022, 2024, 2026, 2028];
const LO = 2021.5;
const HI = 2029.5;
const NOW = 2026.96;
const x = (y: number) => `${((y - LO) / (HI - LO)) * 100}%`;

const tone: Record<TimelineEntry["group"], string> = {
  College: C.lime,
  "High school": C.cyan,
  School: C.amber,
};

export default function Experience() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [pick, setPick] = useState("Northeastern Electric Racing");
  const shown = timeline.filter(
    (st) =>
      filter === "all" || (filter === "school") === (st.group === "School"),
  );
  const s = shown.find((st) => st.org === pick) ?? shown[0];
  const live = (st: TimelineEntry) => st.span[0] <= NOW && st.span[1] >= NOW;
  return (
    <section id="experience" className="scroll-mt-20 py-14">
      <SectionTitle
        title="Experience"
        note="Everywhere I've worked or studied, on one timeline. Pick a row for the details."
      />
      <div className="grid gap-3 lg:grid-cols-12">
        <Panel
          title="Timeline"
          className="lg:col-span-7"
          right={
            <span className="flex gap-1 normal-case tracking-normal">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className="rounded px-2 py-0.5 transition"
                  style={{
                    background: filter === f.id ? C.lime : "transparent",
                    color: filter === f.id ? C.bg : C.dim,
                  }}
                >
                  {f.label}
                </button>
              ))}
            </span>
          }
        >
          <div className="relative px-3 pt-2 pb-3">
            <div
              className="relative ml-[38%] h-5 font-mono text-[10px]"
              style={{ color: C.dim }}
            >
              {YEARS.map((y) => (
                <span
                  key={y}
                  className="absolute -translate-x-1/2"
                  style={{ left: x(y) }}
                >
                  {y}
                </span>
              ))}
            </div>
            {/* Room for every row, so switching filters never changes the height. */}
            <div style={{ minHeight: timeline.length * 25 }}>
              {shown.map((st) => {
                const on = st.org === s.org;
                return (
                  <button
                    key={st.org}
                    type="button"
                    onClick={() => setPick(st.org)}
                    className="flex w-full items-center gap-2 rounded py-1 text-left transition"
                    style={{ background: on ? C.hover : undefined }}
                  >
                    <span
                      className="flex w-[38%] shrink-0 items-center gap-1.5 px-2 font-mono text-[11px]"
                      style={{ color: on ? C.text : C.dim }}
                    >
                      <span className="truncate">{st.org}</span>
                      {st.span[0] > NOW && (
                        <span
                          className="shrink-0 rounded-sm border px-1 text-[9px] font-bold"
                          style={{ borderColor: C.lime, color: C.lime }}
                        >
                          NEXT
                        </span>
                      )}
                      {live(st) && (
                        <span
                          className="shrink-0 rounded-sm px-1 text-[9px] font-bold"
                          style={{ background: C.lime, color: C.bg }}
                        >
                          NOW
                        </span>
                      )}
                      {st.highlight && (
                        <span
                          className="shrink-0 text-[10px]"
                          style={{ color: C.purple }}
                          title={st.highlight}
                        >
                          ◆
                        </span>
                      )}
                    </span>
                    <span className="relative h-4 flex-1">
                      {YEARS.map((y) => (
                        <span
                          key={y}
                          className="absolute inset-y-0 w-px"
                          style={{ left: x(y), background: C.line }}
                        />
                      ))}
                      <span
                        className="absolute inset-y-0.5 rounded-sm"
                        style={{
                          left: x(st.span[0]),
                          width: `max(6px, ${((st.span[1] - st.span[0]) / (HI - LO)) * 100}%)`,
                          background: tone[st.group],
                          opacity: on ? 1 : 0.55,
                        }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="pointer-events-none absolute top-7 bottom-3 ml-[38%] w-[calc(62%-1.25rem)]">
              <span
                className="absolute inset-y-0 w-px"
                style={{ left: x(NOW), background: C.red }}
              />
            </div>
            <div
              className="mt-3 flex gap-4 px-2 font-mono text-[10px]"
              style={{ color: C.dim }}
            >
              {Object.entries(tone).map(([k, c]) => (
                <span key={k}>
                  <span style={{ color: c }}>■</span> {k}
                </span>
              ))}
              <span>
                <span style={{ color: C.purple }}>◆</span> Standout result
              </span>
            </div>
          </div>
        </Panel>
        <Panel
          title={`Details · ${s.period}`}
          className="flex flex-col lg:col-span-5"
        >
          <div className="relative min-h-0 flex-1">
            <div
              key={s.org}
              className="p-4 [scrollbar-color:#2b3640_transparent] [scrollbar-width:thin] lg:absolute lg:inset-0 lg:overflow-y-auto"
            >
              <p
                className="font-mono text-[11px]"
                style={{ color: tone[s.group] }}
              >
                {s.group.toUpperCase()}
              </p>
              <h3 className="mt-1 text-2xl font-black italic">{s.org}</h3>
              {s.highlight && (
                <p
                  className="mt-2 inline-block rounded px-2 py-0.5 font-mono text-[10px]"
                  style={{ background: C.purple, color: C.bg }}
                >
                  ◆ {s.highlight}
                </p>
              )}
              <p className="text-sm" style={{ color: C.dim }}>
                {s.role}
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed [&_b]:font-semibold [&_b]:text-white">
                {s.bullets.map((b, i) => (
                  <li key={i} className="flex gap-3">
                    <span
                      className="font-mono text-[10px]"
                      style={{ color: C.lime }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span style={{ color: C.soft }}>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Panel>
      </div>
    </section>
  );
}
