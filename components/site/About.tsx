import Image from "next/image";
import { about } from "@/content/site";
import { tongues } from "@/content/skills";
import { C } from "./theme";
import { Panel, SectionTitle } from "./ui";

const facts = [
  ...about.facts,
  {
    label: "Languages",
    value: tongues.map((t) => t.name.slice(0, 2).toUpperCase()).join(" · "),
    sub: tongues.map((t) => t.level).join(" / "),
  },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-14">
      <SectionTitle title="About" note="Who I am, in short." />
      <div className="grid gap-3 md:grid-cols-12">
        <Panel
          title="Profile"
          className="flex flex-col md:col-span-4 lg:col-span-3"
        >
          <div className="relative aspect-[4/3] md:aspect-auto md:flex-1">
            <Image
              src="/profile.webp"
              priority
              alt="Photo of Raphaël Bessin"
              fill
              sizes="(min-width: 768px) 25vw, 100vw"
              className="object-cover object-top grayscale-[30%]"
            />
          </div>
        </Panel>
        <div className="flex flex-col gap-3 md:col-span-8 lg:col-span-9">
          <Panel title="About me" className="flex-1">
            <div className="p-4">
              <p className="text-xl leading-snug md:text-2xl">{about.main}</p>
              <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-sm leading-relaxed md:grid-cols-2">
                {about.points.map((t) => (
                  <li key={t} className="flex gap-2" style={{ color: C.soft }}>
                    <span style={{ color: C.lime }}>›</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Panel>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {facts.map(({ label: k, value: v, sub }) => (
              <Panel key={k} title={k}>
                <p className="truncate px-3 pt-2 font-mono text-base font-bold">
                  {v}
                </p>
                <p
                  className="px-3 pb-2 font-mono text-[10px]"
                  style={{ color: C.dim }}
                >
                  {sub}
                </p>
              </Panel>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
