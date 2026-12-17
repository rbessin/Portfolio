"use client";
import type { ReactNode } from "react";
import { HobbyGame } from "@/components/games/popups";
import type { GameId } from "@/components/games";
import { hobbies } from "@/content/hobbies";
import { C, accents } from "./theme";
import { SectionTitle } from "./ui";

const art: Record<GameId, ReactNode> = {
  chess: (
    <svg viewBox="0 0 160 24" className="h-auto w-full" aria-hidden>
      {Array.from({ length: 60 }, (_, i) => (
        <rect
          key={i}
          x={(i % 20) * 8}
          y={Math.floor(i / 20) * 8}
          width={8}
          height={8}
          fill={(i + Math.floor(i / 20)) % 2 ? "currentColor" : "transparent"}
        />
      ))}
    </svg>
  ),
  marathon: (
    <svg viewBox="0 0 160 24" className="h-auto w-full" aria-hidden>
      <path
        d="M0 14 L20 12 L40 13 L60 11 L80 12 L100 10 L120 12 L140 9 L160 11"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
      />
      <line
        x1={0}
        x2={160}
        y1={20}
        y2={20}
        stroke="currentColor"
        strokeOpacity={0.3}
        strokeDasharray="2 3"
      />
    </svg>
  ),
  hiking: (
    <svg viewBox="0 0 160 24" className="h-auto w-full" aria-hidden>
      <path
        d="M0 22 L24 16 L40 18 L64 6 L80 11 L100 3 L120 12 L140 9 L160 22 Z"
        fill="currentColor"
        fillOpacity={0.25}
        stroke="currentColor"
        strokeWidth={1.5}
      />
    </svg>
  ),
  photo: (
    <svg viewBox="0 0 160 24" className="h-auto w-full" aria-hidden>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect
          key={i}
          x={2 + i * 20}
          y={3}
          width={16}
          height={18}
          rx={1}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
        />
      ))}
      <line x1={146} x2={146} y1={0} y2={24} stroke="#fff" strokeWidth={1.5} />
    </svg>
  ),
};

export default function Hobbies() {
  return (
    <section id="hobbies" className="scroll-mt-20 py-14">
      <SectionTitle
        title="Hobbies"
        note="What I do away from the keyboard. Each one is a mini-game: pick one to play."
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {hobbies.map((h, i) => {
          return (
            <HobbyGame
              key={h.game}
              id={h.game}
              trigger={(open) => (
                <button
                  type="button"
                  onClick={open}
                  className="group relative flex flex-col overflow-hidden rounded-md border text-left transition hover:-translate-y-0.5"
                  style={{ borderColor: C.line, background: C.panel }}
                >
                  <span
                    className="block h-1"
                    style={{ background: accents[i] }}
                  />
                  <span className="flex items-end gap-3 px-4 pt-4">
                    <span
                      className="text-4xl leading-none font-black italic"
                      style={{ color: accents[i] }}
                    >
                      {h.glyph}
                    </span>
                    <span className="pb-0.5">
                      <span className="block text-xl font-black uppercase italic">
                        {h.label}
                      </span>
                      <span
                        className="block font-mono text-[11px]"
                        style={{ color: C.dim }}
                      >
                        {h.stat}
                      </span>
                    </span>
                  </span>
                  <span
                    className="my-4 block px-4"
                    style={{ color: accents[i] }}
                  >
                    {art[h.game]}
                  </span>
                  <span
                    className="mt-auto flex items-center justify-between gap-3 border-t px-4 py-2 font-mono text-[10px]"
                    style={{ borderColor: C.line }}
                  >
                    <span style={{ color: C.dim }}>{h.note}</span>
                    <span
                      className="shrink-0 group-hover:text-white"
                      style={{ color: C.lime }}
                    >
                      ▶ GO
                    </span>
                  </span>
                </button>
              )}
            />
          );
        })}
      </div>
    </section>
  );
}
