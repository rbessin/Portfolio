import ReactionField from "@/components/reaction-diffusion/ReactionField";
import { cities, profile, sections, social } from "@/content/site";

// Stamp colours match the city highlights in the About section.
const stampTones: Record<string, string> = {
  TYO: "-rotate-6 border-accent-2 text-accent-2",
  LDN: "rotate-3 border-[#c99a1f] text-[#a87d10] dark:border-sun dark:text-sun",
  NYC: "-rotate-2 border-accent text-accent",
};

const links = [
  { label: "Resume", href: profile.resume, tone: "bg-sun text-[#17150f]" },
  { label: "GitHub", href: social.github, tone: "bg-paper text-ink" },
  {
    label: "LinkedIn",
    href: social.linkedin,
    tone: "bg-accent-2 text-[#f6f1e7]",
  },
];

function Stamp({ code, city, coord }: (typeof cities.grewUp)[number]) {
  return (
    <span
      title={`${city} · ${coord}`}
      className={`flex h-14 w-14 flex-col items-center justify-center rounded-full border-2 border-dashed bg-paper/80 font-mono leading-none ${stampTones[code]}`}
    >
      <span className="text-[13px] font-bold tracking-[0.08em]">{code}</span>
      <span className="mt-1 text-[7px] tracking-[0.06em] opacity-80">
        {coord}
      </span>
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id={sections.top}
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* The pattern grows out of the letterforms of the name. */}
      <ReactionField
        seedFrom="[data-seed]"
        scale={0.7}
        stepsPerFrame={12}
        colorVar="--accent-2"
        className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-[2000ms] data-[ready=true]:opacity-35"
      />

      {/* Soft paper fades keep the rows legible over the pattern. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-paper to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-paper via-paper/85 to-transparent" />

      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-6 pt-24 pb-10">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <span className="sticker -rotate-2 bg-sun text-[#17150f]">
            Portfolio · 2026
          </span>
          <span className="sticker rotate-2 bg-accent-2 text-[#f6f1e7]">
            <span className="hidden sm:inline">Software engineer · </span>CS @
            Northeastern Honors
          </span>
        </div>

        <h1 className="my-12 font-serif text-[21vw] leading-[0.82] tracking-[-0.02em] text-ink md:text-[clamp(4.5rem,17vw,15rem)]">
          <span data-seed className="block">
            Raphaël
          </span>
          <span
            data-seed
            className="block pl-[0.6em] italic text-accent md:pl-[1.4em]"
          >
            Bessin
          </span>
        </h1>

        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <p className="max-w-md font-serif text-2xl leading-snug text-ink md:col-span-5 md:text-[1.7rem]">
            Building software that&apos;s{" "}
            <em className="text-accent">well-crafted</em> and{" "}
            <em className="text-accent-2">genuinely useful</em>, from editors
            and simulators to tools used by real teams.
          </p>

          {/* Passport stamps: where I grew up, and where I am now. */}
          <div className="flex items-end gap-4 md:col-span-4">
            <div>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Grew up in
              </p>
              <div className="flex gap-1.5">
                {cities.grewUp.map((c) => (
                  <Stamp key={c.code} {...c} />
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Now
              </p>
              <span
                title={`${cities.now.city} · ${cities.now.coord}`}
                className="flex h-14 w-14 rotate-6 flex-col items-center justify-center rounded-full border-2 border-ink bg-ink font-mono leading-none text-paper"
              >
                <span className="text-[13px] font-bold tracking-[0.08em]">
                  {cities.now.code}
                </span>
                <span className="mt-1 text-[7px] tracking-[0.06em] opacity-80">
                  {cities.now.coord}
                </span>
              </span>
            </div>
          </div>

          <div className="pointer-events-auto flex flex-wrap gap-3 md:col-span-3 md:justify-end">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`rounded-full border-[1.5px] border-ink px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] shadow-[3px_3px_0_var(--ink)] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_var(--ink)] ${l.tone}`}
              >
                {l.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* A little note explaining the squiggles. */}
      <p className="pointer-events-none absolute top-[38%] right-8 z-10 hidden max-w-[15rem] rotate-2 rounded-xl border-[1.5px] border-ink bg-paper px-4 py-3 text-[12.5px] leading-snug text-ink-soft shadow-[4px_4px_0_var(--ink)] xl:block">
        <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.16em] text-accent-2">
          ← Psst, it&apos;s alive
        </span>
        Those blue squiggles are a chemistry simulation growing out of my name.
        Move your mouse around the page to sprinkle in fresh chemicals and watch
        new patterns sprout.
      </p>
    </section>
  );
}
