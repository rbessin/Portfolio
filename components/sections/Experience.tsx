import SectionHeading from "@/components/ui/SectionHeading";
import {
  earlier,
  schooling,
  university,
  type Entry,
} from "@/content/experience";
import { sections } from "@/content/site";

const dotTones = ["bg-accent", "bg-accent-2", "bg-sun"];
const tilts = ["-0.8deg", "0.9deg", "-0.5deg", "1deg", "-1.1deg"];

/** Bullets shown up front on each card; the rest sit behind "+ N more". */
const VISIBLE = 3;

function Bullets({ items }: { items: Entry["bullets"] }) {
  return (
    <ul className="prose-ink mt-4 space-y-2.5 text-[14.5px] leading-relaxed text-ink-soft">
      {items.map((b, j) => (
        <li key={j} className="flex gap-2.5">
          <span className="text-accent" aria-hidden>
            ✦
          </span>
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

function Group({
  label,
  entries,
  cols,
  color,
}: {
  label: string;
  entries: Entry[];
  cols: string;
  color: string;
}) {
  return (
    <div className="mb-12 last:mb-0">
      <span className={`sticker mb-8 rotate-2 ${color}`}>{label}</span>
      <ul className={`gap-8 ${cols}`}>
        {entries.map((e, i) => (
          <li
            key={e.org}
            className="card mb-8 break-inside-avoid bg-paper p-6"
            style={{ "--tilt": tilts[i % tilts.length] } as React.CSSProperties}
          >
            <div className="flex items-start gap-4">
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink font-serif text-2xl text-[#17150f] ${dotTones[i % dotTones.length]}`}
                aria-hidden
              >
                {e.org[0]}
              </span>
              <div className="min-w-0 flex-1">
                <a
                  href={e.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-[1.75rem] leading-tight text-ink hover:text-accent"
                >
                  {e.org}
                </a>
                <p className="text-sm text-ink-soft">{e.role}</p>
              </div>
            </div>
            <p className="mt-4 inline-block rounded-full bg-paper-deep px-2.5 py-1 font-mono text-[11px] text-muted">
              {e.period}
              {e.place && ` · ${e.place}`}
            </p>
            <Bullets items={e.bullets.slice(0, VISIBLE)} />
            {e.bullets.length > VISIBLE && (
              <details className="group/more">
                <summary className="mt-3 inline-block cursor-pointer list-none rounded-full border-[1.5px] border-ink px-3 py-1 font-mono text-[11px] text-ink transition hover:bg-sun hover:text-[#17150f] [&::-webkit-details-marker]:hidden">
                  <span className="group-open/more:hidden">
                    + {e.bullets.length - VISIBLE} more
                  </span>
                  <span className="hidden group-open/more:inline">
                    − show less
                  </span>
                </summary>
                <Bullets items={e.bullets.slice(VISIBLE)} />
              </details>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Experience() {
  return (
    <section
      id={sections.experience}
      className="dots scroll-mt-14 border-y-[1.5px] border-ink bg-paper-deep"
    >
      <div className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeading
          label="Experience"
          color="bg-accent text-paper"
          title={
            <>
              Where I&apos;ve <em className="text-accent-2">been</em>
            </>
          }
          note="Internships, teams, and the places that taught me the most."
        />
        <Group
          label="In college"
          color="bg-sun"
          entries={university}
          cols="columns-1 md:columns-2 lg:columns-3"
        />
        <Group
          label="In high school"
          color="bg-accent-2 text-paper"
          entries={earlier}
          cols="columns-1 md:columns-3"
        />
        <Group
          label="School"
          color="bg-accent text-paper"
          entries={schooling}
          cols="columns-1 md:columns-2"
        />
      </div>
    </section>
  );
}
