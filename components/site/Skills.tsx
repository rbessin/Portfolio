"use client";
import { useState, type ReactNode } from "react";
import { timeline } from "@/content/experience";
import { projects } from "@/content/projects";
import { featuredSources, otherSkills, toolkit } from "@/content/skills";
import { C, accents } from "./theme";
import { Panel, SectionTitle } from "./ui";

function plain(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(plain).join("");
  if (typeof node === "object" && "props" in node)
    return plain((node.props as { children?: ReactNode }).children);
  return "";
}

/** Each job and project with the skills it used, as filter chips. */
const SOURCES = (() => {
  const all = toolkit.flatMap((c) => c.skills);
  const named = (text: string) =>
    all.filter((sk) =>
      new RegExp(
        `(^|[^\\w])${sk.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w#+])`,
      ).test(text),
    );
  const merge = (a: string[], b: string[]) => [...new Set([...a, ...b])];
  const sources = [
    ...timeline
      .filter((st) => st.group !== "School")
      .map((st) => ({
        label: st.org.split(" — ")[0],
        skills: merge(st.stack ?? [], named(st.bullets.map(plain).join(" "))),
      })),
    ...projects.map((p) => ({
      label: p.name,
      skills: merge(
        p.stack,
        named([...p.tags, plain(p.description)].join(" ")),
      ),
    })),
  ].filter((x) => x.skills.length > 0);
  const other = merge(
    sources
      .filter((x) => !featuredSources.includes(x.label))
      .flatMap((x) => x.skills),
    otherSkills,
  );
  return [
    ...sources.filter((x) => featuredSources.includes(x.label)),
    { label: "Other", skills: other },
  ];
})();

export default function Skills() {
  const [q, setQ] = useState("");
  const [source, setSource] = useState<string | null>(null);
  const query = q.trim().toLowerCase();
  const used = SOURCES.find((x) => x.label === source)?.skills;
  return (
    <section id="skills" className="scroll-mt-20 py-14">
      <SectionTitle
        title="Skills"
        note="What I build with. Pick a project or job to see what it used."
      />
      <div className="mb-2 flex flex-wrap gap-1.5 font-mono text-[11px]">
        {[{ label: "All" }, ...SOURCES].map((x) => {
          const on = (source ?? "All") === x.label;
          return (
            <button
              key={x.label}
              type="button"
              onClick={() => setSource(x.label === "All" ? null : x.label)}
              className="flex-auto rounded border px-2 py-1 text-center whitespace-nowrap transition"
              style={{
                borderColor: on ? C.lime : C.line,
                background: on ? C.lime : "transparent",
                color: on ? C.bg : C.dim,
              }}
            >
              {x.label}
            </button>
          );
        })}
      </div>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="or type to filter… (try 'script' or 'sql')"
        className="mb-3 w-full rounded-md border bg-transparent px-3 py-2 font-mono text-sm outline-none focus:border-[#c6ff3d]"
        style={{ borderColor: C.line }}
      />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {toolkit.map((cat, ci) => (
          <Panel
            key={cat.category}
            title={cat.category}
            right={<span>{cat.skills.length}</span>}
          >
            <ul className="py-1 font-mono text-[12px]">
              {cat.skills.map((sk) => {
                const hit =
                  (!query || sk.toLowerCase().includes(query)) &&
                  (!used || used.includes(sk));
                return (
                  <li
                    key={sk}
                    className="flex items-center gap-3 px-3 py-1 transition-opacity"
                    style={{ opacity: hit ? 1 : 0.18 }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{
                        background: accents[ci],
                      }}
                    />
                    <span>{sk}</span>
                  </li>
                );
              })}
            </ul>
          </Panel>
        ))}
      </div>
    </section>
  );
}
