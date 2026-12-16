import SectionHeading from "@/components/ui/SectionHeading";
import { toolkit, tongues } from "@/content/skills";
import { sections } from "@/content/site";

const hoverTones = [
  "hover:bg-accent-2 hover:text-paper",
  "hover:bg-sun hover:text-[#17150f]",
  "hover:bg-accent hover:text-paper",
];

// Same sticker colours as the Experience group labels.
const headerTones = [
  "rotate-2 bg-sun",
  "-rotate-2 bg-accent-2 text-paper",
  "rotate-1 bg-accent text-paper",
  "-rotate-1 bg-sun",
];

export default function Skills() {
  return (
    <section id={sections.skills} className="scroll-mt-14">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeading
          label="Skills"
          title={
            <>
              What I <em className="text-accent">reach for</em>
            </>
          }
        />

        <div className="grid gap-8 md:grid-cols-2">
          {toolkit.map((t, ti) => (
            <div
              key={t.category}
              className="card bg-paper p-6"
              style={
                {
                  "--tilt": ti % 2 ? "0.8deg" : "-0.8deg",
                } as React.CSSProperties
              }
            >
              <span
                className={`sticker ${headerTones[ti % headerTones.length]}`}
              >
                {t.category}
              </span>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {t.skills.map((s, i) => (
                  <li
                    key={s}
                    className={`cursor-default rounded-full border-[1.5px] border-ink bg-paper px-3.5 py-1.5 text-sm text-ink transition duration-200 hover:-translate-y-0.5 hover:-rotate-3 ${hoverTones[(i + ti) % hoverTones.length]}`}
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-16 mb-6 font-serif text-2xl italic text-ink">
          …and I speak:
        </p>
        <ul className="flex flex-wrap gap-5">
          {tongues.map((t) => (
            <li
              key={t.name}
              className={`card group flex items-baseline gap-3 px-6 py-4 ${t.tone}`}
            >
              <span className="font-serif text-3xl">
                <span className="group-hover:hidden">{t.name}</span>
                <span className="hidden italic group-hover:inline">
                  {t.hello}
                </span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-75">
                {t.level}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
