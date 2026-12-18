import { hero, profile, social } from "@/content/site";
import About from "./About";
import Contact from "./Contact";
import Experience from "./Experience";
import Hobbies from "./Hobbies";
import PageTrace from "./PageTrace";
import Projects from "./Projects";
import Skills from "./Skills";
import TopBar from "./TopBar";
import { C } from "./theme";

export default function Site() {
  return (
    <div className="min-h-screen">
      <TopBar />
      <main className="mx-auto max-w-7xl px-4">
        <section id="top" className="relative pt-20 pb-4">
          <div className="hero-grid pointer-events-none absolute inset-x-0 top-0 h-[60vh] opacity-40 [mask-image:linear-gradient(black,transparent)]" />
          <div className="relative grid items-end gap-6 pb-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <p
                className="font-mono text-[11px] tracking-[0.2em] uppercase"
                style={{ color: C.lime }}
              >
                ● {hero.status}
              </p>
              <h1 className="mt-3 text-[clamp(3.5rem,11vw,9.5rem)] leading-[0.85] font-black tracking-tighter uppercase italic">
                Raphaël
                <br />
                <span
                  style={{
                    WebkitTextStroke: `2px ${C.text}`,
                    color: "transparent",
                  }}
                >
                  Bessin
                </span>
              </h1>
            </div>
            <div className="md:col-span-4">
              <p className="text-lg leading-snug">{hero.tagline}</p>
              <p className="mt-3 font-mono text-xs" style={{ color: C.dim }}>
                {hero.roles}
              </p>
              <div className="mt-4 flex gap-2 font-mono text-xs">
                <a
                  href={profile.resume}
                  className="rounded px-3 py-1.5 font-bold"
                  style={{ background: C.lime, color: C.bg }}
                >
                  Resume
                </a>
                <a
                  href={social.github}
                  className="rounded border px-3 py-1.5"
                  style={{ borderColor: C.line }}
                >
                  GitHub
                </a>
                <a
                  href={social.linkedin}
                  className="rounded border px-3 py-1.5"
                  style={{ borderColor: C.line }}
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
          <PageTrace />
        </section>
        <About />
        <Experience />
        <Projects />
        <Hobbies />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}
