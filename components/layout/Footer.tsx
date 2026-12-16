import { profile, sections, social } from "@/content/site";

const links = [
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "GitHub", href: social.github },
  { label: "LinkedIn", href: social.linkedin },
  { label: "Devpost", href: social.devpost },
  { label: "itch.io", href: social.itch },
  { label: "Resume", href: profile.resume },
];
export default function Footer() {
  return (
    <footer
      id={sections.contact}
      className="scroll-mt-14 bg-accent-2 text-[#f6f1e7] dark:bg-[#22337a]"
    >
      <div className="mx-auto max-w-7xl px-6 pt-24 pb-10">
        <span className="sticker -rotate-3 border-[#17150f] bg-sun text-[#17150f]">
          Contact
        </span>
        <p className="mt-6 max-w-md text-[15px] opacity-85">
          Co-ops, side projects, a chess game, or just a chat — my inbox is
          open.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="swap mt-10 font-serif text-[clamp(4rem,14vw,12rem)] leading-[0.95] tracking-tight"
          aria-label="Email Raphaël"
        >
          <span>
            Let&apos;s <em className="text-sun">talk.</em>
          </span>
          <span aria-hidden>
            Say <em className="text-sun">hi.</em>
          </span>
        </a>

        <ul className="mt-14 flex flex-wrap gap-3">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target={l.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="sticker border-current px-5 py-2.5 text-inherit transition hover:-translate-y-0.5 hover:-rotate-2 hover:bg-[#f6f1e7] hover:text-[#3559d6] dark:hover:text-[#22337a]"
              >
                {l.label} ↗
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid gap-6 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] opacity-70 md:grid-cols-3">
          <p>© 2026 Raphaël Bessin</p>
          <p>Built with Next.js.</p>
          <p className="md:text-right">Made in Boston</p>
        </div>
      </div>
    </footer>
  );
}
