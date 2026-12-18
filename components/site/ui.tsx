import type { ReactNode } from "react";
import { C } from "./theme";

export function Panel({
  title,
  right,
  children,
  className = "",
}: {
  title: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-md border ${className}`}
      style={{ borderColor: C.line, background: C.panel }}
    >
      <div
        className="flex items-center justify-between border-b px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase"
        style={{ borderColor: C.line, color: C.dim }}
      >
        <span>{title}</span>
        {right}
      </div>
      {children}
    </div>
  );
}

export function SectionTitle({ title, note }: { title: string; note: string }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
      <h2 className="text-4xl font-black tracking-tight uppercase italic md:text-5xl">
        {title}
      </h2>
      <p className="max-w-sm font-mono text-xs" style={{ color: C.dim }}>
        {note}
      </p>
    </div>
  );
}
