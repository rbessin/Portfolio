import Image from "next/image";
import { games } from "@/components/games";
import HobbyCard from "@/components/ui/HobbyCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { hobbies } from "@/content/hobbies";
import { sections } from "@/content/site";

export default function About() {
  return (
    <section id={sections.about} className="scroll-mt-14">
      <div className="mx-auto max-w-7xl px-6 pt-24 pb-16">
        <SectionHeading
          label="Hi there"
          title={
            <>
              I&apos;m <em className="text-accent">Raphaël</em>.
            </>
          }
          note="Currently in Boston, MA"
        />

        <div className="grid gap-16 md:grid-cols-12">
          {/* Photo as a captioned plate */}
          <figure className="md:col-span-4">
            <div className="card group relative bg-paper-deep p-3 pb-12 [--tilt:-2.5deg]">
              <Image
                src="/profile.jpg"
                alt="Photo of Raphaël Bessin"
                width={600}
                height={600}
                className="aspect-square w-full rounded-xl object-cover transition duration-700 group-hover:saturate-125"
                priority
              />
              <figcaption className="absolute right-4 bottom-3 left-4 flex items-center justify-between font-serif text-xl italic text-ink-soft">
                <span>that&apos;s me ↑</span>
                <span className="font-mono text-[10px] not-italic uppercase tracking-[0.16em] text-muted">
                  US · FR
                </span>
              </figcaption>
            </div>
          </figure>

          <div className="md:col-span-8 md:pl-8">
            <p className="font-serif text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.12] text-ink">
              I grew up between{" "}
              <mark className="rounded-md bg-accent-2/15 px-1 text-accent-2">
                Tokyo
              </mark>
              ,{" "}
              <mark className="rounded-md bg-sun/40 px-1 text-ink">London</mark>{" "}
              and{" "}
              <mark className="rounded-md bg-accent/15 px-1 text-accent">
                New York
              </mark>
              , and now I mostly live in my code editor in Boston. I like making
              things that are fun to poke at and actually help someone.
            </p>

            <div className="prose-ink mt-12 grid gap-8 text-[15px] leading-relaxed text-ink-soft sm:grid-cols-2">
              <p>
                Right now, I&apos;m studying CS in the{" "}
                <b>Honors College at Northeastern</b>. I also co-lead the
                simulation software team at <b>Northeastern Electric Racing</b>,
                and I&apos;m the communications co-director for the{" "}
                <b>Honors Alumni Mentoring Network</b>.
              </p>
              <p>
                Most of my side projects start with &ldquo;wait, how does that
                work?&rdquo; That&apos;s how I ended up with a logic-circuit
                simulator, a text editor that guesses your next word, a carbon
                tracker that won <b>HackBeanpot</b>, and the squiggles at the
                top of this page.
              </p>
            </div>

            <div id={sections.hobbies} className="mt-16 scroll-mt-28">
              <p className="mb-6 font-serif text-2xl italic text-ink">
                When I&apos;m not coding…
              </p>
              <ul className="grid grid-cols-2 gap-5 sm:grid-cols-4">
                {hobbies.map((h) => {
                  const { Component, width, fit } = games[h.game];
                  return (
                    <HobbyCard
                      key={h.label}
                      glyph={h.glyph}
                      label={h.label}
                      note={h.note}
                      className={h.tone}
                      tilt={h.tilt}
                      title={h.title}
                      blurb={h.blurb}
                      width={width}
                      fit={fit}
                    >
                      <Component />
                    </HobbyCard>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
