import { profile, social } from "@/content/site";
import { C } from "./theme";
import { SectionTitle } from "./ui";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 pt-14 pb-24">
      <SectionTitle title="Contact" note="Want to talk? My inbox is open." />
      <a
        href={`mailto:${profile.email}`}
        className="block rounded-md border p-6 hover:border-[#c6ff3d] md:p-8"
        style={{ borderColor: C.line, background: C.panel }}
      >
        <p
          className="text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.9] font-black tracking-tight uppercase italic"
          style={{ color: C.lime }}
        >
          Say hi.
        </p>
        <p className="mt-6 font-mono text-sm" style={{ color: C.dim }}>
          {profile.email}
        </p>
      </a>
      <div className="mt-3 grid grid-cols-2 gap-3 font-mono text-xs sm:grid-cols-5">
        {[
          ["Resume", profile.resume],
          ["GitHub", social.github],
          ["LinkedIn", social.linkedin],
          ["Devpost", social.devpost],
          ["itch.io", social.itch],
        ].map(([l, h]) => (
          <a
            key={l}
            href={h}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border px-3 py-3 hover:text-[#c6ff3d]"
            style={{ borderColor: C.line, background: C.panel }}
          >
            {l} ↗
          </a>
        ))}
      </div>
    </section>
  );
}
