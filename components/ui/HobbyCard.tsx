"use client";
import type { ReactNode } from "react";
import GameDialog from "./GameDialog";

/** A "When I'm not coding" card that opens its mini-game in a pop-up. */
export default function HobbyCard({
  glyph,
  label,
  note,
  className,
  tilt,
  title,
  blurb,
  width,
  fit,
  children,
}: {
  glyph: string;
  label: string;
  note: string;
  className: string;
  tilt: string;
  title: ReactNode;
  blurb: string;
  width?: number;
  fit?: number;
  children: ReactNode;
}) {
  return (
    <li
      className={`card relative ${className}`}
      style={{ "--tilt": tilt } as React.CSSProperties}
    >
      <GameDialog
        label={label}
        title={title}
        blurb={blurb}
        width={width}
        fit={fit}
        trigger={(open) => (
          <button
            type="button"
            onClick={open}
            className="block h-full w-full p-5 text-left"
            aria-haspopup="dialog"
          >
            <span className="block font-serif text-4xl leading-none">
              {glyph}
            </span>
            <span className="mt-6 block font-mono text-[11px] uppercase tracking-[0.16em]">
              {label}
            </span>
            <span className="mt-1 block text-xs opacity-75">{note}</span>
          </button>
        )}
      >
        {children}
      </GameDialog>
      <span className="sticker pointer-events-none absolute -top-3 -right-3 rotate-6 bg-sun px-2 py-0.5 text-[9px] text-[#17150f]">
        play
      </span>
    </li>
  );
}
