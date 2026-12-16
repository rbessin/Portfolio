"use client";

import { useEffect, useState } from "react";
import { nav, sections } from "@/content/site";

export default function Navigation() {
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  const [time, setTime] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Local time in Boston — a small "where I am right now" signal.
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  const toggleTheme = () => {
    const next = document.documentElement.getAttribute("data-theme") !== "dark";
    document.documentElement.setAttribute(
      "data-theme",
      next ? "dark" : "light",
    );
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-rule bg-paper/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-6 px-6 font-mono text-[11px] uppercase tracking-[0.18em]">
        <a
          href={`#${sections.top}`}
          className="flex items-baseline gap-2 text-ink normal-case tracking-normal"
          aria-label="Back to top"
        >
          <span className="font-serif text-2xl leading-none">R</span>
          <span className="font-serif text-2xl italic leading-none text-accent">
            B
          </span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {nav.map(({ id, label, n }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`group flex items-baseline gap-1.5 transition-colors ${
                  active === id ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                <span
                  className={`text-[9px] ${active === id ? "text-accent" : ""}`}
                >
                  {n}
                </span>
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5 text-muted">
          <span className="hidden sm:inline" suppressHydrationWarning>
            BOS {time}
          </span>
          <button
            onClick={toggleTheme}
            className="uppercase tracking-[0.18em] transition-colors hover:text-ink"
            aria-label="Toggle theme"
          >
            <span className="theme-label-light">☾ Night</span>
            <span className="theme-label-dark">☼ Day</span>
          </button>
        </div>
      </div>
      <div
        className="absolute bottom-[-1px] left-0 h-px bg-accent"
        style={{ width: `${progress * 100}%` }}
      />
    </nav>
  );
}
