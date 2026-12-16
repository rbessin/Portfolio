import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import ReactionField from "@/components/reaction-diffusion/ReactionField";
import AdderGame from "@/components/games/AdderGame";
import { projects, type Project } from "@/content/projects";
import { sections } from "@/content/site";

const pillTones = [
  "bg-accent-2/15 text-accent-2",
  "bg-sun/45 text-ink",
  "bg-accent/15 text-accent",
];

function Preview({
  project,
  className = "aspect-[16/10]",
}: {
  project: Project;
  className?: string;
}) {
  return (
    <div
      className={`relative ${className} overflow-hidden rounded-xl border-[1.5px] border-ink bg-paper-deep`}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.name} preview`}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
        />
      ) : (
        <ReactionField
          className="absolute inset-0 h-full w-full"
          scale={0.6}
          feed={0.0367}
          kill={0.0649}
          drift={{ feed: 0.055, kill: 0.062, period: 30 }}
          rain={1.2}
          stepsPerFrame={10}
          brushRadius={0.05}
          colorVar="--accent-2"
        />
      )}
    </div>
  );
}

function Links({ project }: { project: Project }) {
  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {project.game === "adder" && <AdderGame />}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="sticker bg-paper transition-colors hover:bg-ink hover:text-paper"
        >
          Code ↗
        </a>
      )}
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="sticker bg-accent-2 text-paper transition-colors hover:bg-ink"
        >
          Try it ↗
        </a>
      )}
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {tags.map((t, i) => (
        <li
          key={t}
          className={`rounded-full px-2.5 py-1 font-mono text-[11px] ${pillTones[i % pillTones.length]}`}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

const tilts = ["-1deg", "1.2deg", "0.8deg", "-1.4deg"];

export default function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id={sections.projects} className="scroll-mt-14">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeading
          label="Projects"
          color="bg-accent-2 text-paper"
          title={
            <>
              Stuff I&apos;ve <em className="text-accent">built</em>
            </>
          }
          note="Most of it is on GitHub if you want to dig in."
        />

        {/* Featured: the hackathon win */}
        <article className="card group relative grid gap-8 bg-paper-deep p-5 md:grid-cols-2 md:p-7 [--tilt:-0.6deg]">
          <Preview project={featured} />
          <div className="flex flex-col justify-center">
            <span className="sticker self-start bg-sun">
              ★ {featured.award}
            </span>
            <h3 className="mt-5 font-serif text-[clamp(2.6rem,5vw,4rem)] leading-[0.95] tracking-tight text-ink">
              {featured.name}
            </h3>
            <p className="mt-2 font-serif text-xl italic text-ink-soft">
              {featured.kicker}
            </p>
            <p className="prose-ink mt-5 text-[15px] leading-relaxed text-ink-soft">
              {featured.description}
            </p>
            <Tags tags={featured.tags} />
            <Links project={featured} />
          </div>
        </article>

        {/* Side-by-side cards on wide screens keep the grid short. */}
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {rest.map((p, i) => (
            <article
              key={p.name}
              className="card group flex flex-col gap-5 bg-paper p-5 xl:grid xl:grid-cols-[2fr_3fr]"
              style={
                { "--tilt": tilts[i % tilts.length] } as React.CSSProperties
              }
            >
              <Preview
                project={p}
                className="aspect-[16/10] xl:aspect-auto xl:h-full xl:min-h-56"
              />
              <div className="flex flex-col">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="font-serif text-3xl leading-none tracking-tight text-ink">
                    {p.name}
                  </h3>
                  {p.status === "In Progress" && (
                    <span className="sticker bg-sun py-0.5 text-[10px]">
                      in progress
                    </span>
                  )}
                </div>
                <p className="mt-1.5 font-serif text-lg italic text-ink-soft">
                  {p.kicker}
                </p>
                <p className="prose-ink mt-3 flex-1 text-[14px] leading-relaxed text-ink-soft">
                  {p.description}
                </p>
                <Tags tags={p.tags} />
                <Links project={p} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
