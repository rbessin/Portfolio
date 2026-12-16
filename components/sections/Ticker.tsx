import { tryThings } from "@/content/site";

/** A scrolling strip of things to try on this page; each one jumps to it. */

export default function Ticker() {
  const row = (hidden: boolean) =>
    tryThings.map((t, i) => (
      <span key={i} className="flex items-center gap-8 pr-8">
        <a
          href={t.href}
          tabIndex={hidden ? -1 : undefined}
          className="decoration-sun decoration-2 underline-offset-4 hover:underline"
        >
          {t.text}
        </a>
        <span className="text-sun" aria-hidden>
          ✦
        </span>
      </span>
    ));
  return (
    <nav
      className="ticker-wrap relative z-10 -rotate-1 overflow-hidden border-y-[1.5px] border-ink bg-accent py-3 text-[#f6f1e7]"
      aria-label="Things to try on this page"
    >
      <div className="ticker flex w-max font-serif text-2xl italic whitespace-nowrap md:text-3xl">
        <span className="flex">{row(false)}</span>
        <span aria-hidden className="flex">
          {row(true)}
        </span>
      </div>
    </nav>
  );
}
