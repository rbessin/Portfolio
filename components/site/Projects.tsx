"use client";
import Image from "next/image";
import { useState } from "react";
import { AdderPopup } from "@/components/games/popups";
import ReactionField from "@/components/reaction-diffusion/ReactionField";
import { projects } from "@/content/projects";
import { C } from "./theme";
import { Panel, SectionTitle } from "./ui";

export default function Projects() {
  const [sel, setSel] = useState(0);
  const p = projects[sel];
  return (
    <section id="projects" className="scroll-mt-20 py-14">
      <SectionTitle
        title="Projects"
        note="Things I've built. Pick one to see the details."
      />
      <div className="grid gap-3 lg:grid-cols-12">
        <Panel title="All projects" className="lg:col-span-4">
          <ul>
            {projects.map((q, i) => (
              <li key={q.name}>
                <button
                  type="button"
                  onClick={() => setSel(i)}
                  className="flex w-full items-center gap-3 border-b px-3 py-3 text-left last:border-b-0"
                  style={{
                    borderColor: C.line,
                    background: i === sel ? C.hover : undefined,
                  }}
                >
                  <span
                    className="font-mono text-[10px]"
                    style={{ color: i === sel ? C.lime : C.dim }}
                  >
                    {i === sel ? "▶" : String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold">{q.name}</span>
                    <span
                      className="block font-mono text-[10px]"
                      style={{ color: C.dim }}
                    >
                      {q.kicker}
                    </span>
                  </span>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      background: q.status === "Completed" ? C.lime : C.amber,
                    }}
                  />
                </button>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel
          title={p.name}
          right={
            <span
              style={{ color: p.status === "Completed" ? C.lime : C.amber }}
            >
              {p.status}
            </span>
          }
          className="lg:col-span-8"
        >
          <div
            key={p.name}
            className="grid gap-4 p-4 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
            style={{ animation: "fade-in .35s ease" }}
          >
            <div
              className="self-start overflow-hidden rounded border"
              style={{ borderColor: C.line, background: C.bg }}
            >
              <div
                className="flex items-center gap-1.5 border-b px-2.5 py-1.5 font-mono text-[10px]"
                style={{ borderColor: C.line, color: C.dim }}
              >
                {[C.red, C.amber, C.lime].map((c) => (
                  <span
                    key={c}
                    className="h-2 w-2 rounded-full"
                    style={{ background: c, opacity: 0.7 }}
                  />
                ))}
                <span className="ml-2 truncate">
                  {p.live
                    ? new URL(p.live).host
                    : p.github
                      ? new URL(p.github).pathname.slice(1)
                      : p.name}
                </span>
              </div>
              <div className="relative aspect-[16/10]">
                {p.image ? (
                  <Image
                    src={p.image}
                    alt={`Screenshot of ${p.name}`}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) 45vw, 100vw"
                    className="object-cover object-left-top"
                  />
                ) : (
                  <ReactionField
                    className="absolute inset-0 h-full w-full"
                    colorVar="--x-rd"
                    rain={4}
                  />
                )}
              </div>
            </div>
            <div>
              {p.award && (
                <p
                  className="mb-2 inline-block rounded px-2 py-0.5 font-mono text-[10px]"
                  style={{ background: C.purple, color: C.bg }}
                >
                  ★ {p.award}
                </p>
              )}
              <h3 className="text-3xl font-black italic">{p.name}</h3>
              <p
                className="mt-3 text-sm leading-relaxed [&_b]:text-white"
                style={{ color: C.soft }}
              >
                {p.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded border px-2 py-0.5 font-mono text-[10px]"
                    style={{ borderColor: C.line, color: C.cyan }}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2 font-mono text-xs">
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded px-3 py-1.5 font-bold"
                    style={{ background: C.lime, color: C.bg }}
                  >
                    GitHub ↗
                  </a>
                )}
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded border px-3 py-1.5"
                    style={{ borderColor: C.lime, color: C.lime }}
                  >
                    Live ↗
                  </a>
                )}
                {p.game && (
                  <AdderPopup
                    trigger={(open) => (
                      <button
                        type="button"
                        onClick={open}
                        className="rounded border px-3 py-1.5"
                        style={{ borderColor: C.amber, color: C.amber }}
                      >
                        ▶ Mini-game
                      </button>
                    )}
                  />
                )}
              </div>
            </div>
          </div>
        </Panel>
      </div>
    </section>
  );
}
