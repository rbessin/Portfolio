import type { ReactNode } from "react";

/**
 * Projects, in display order. The first one is featured (wide card);
 * the rest go in the grid. `game` adds a "Play the mini-game" pop-up button.
 * Images live in /public/projects. A project with no image shows the live
 * reaction–diffusion preview instead.
 */
export type Project = {
  name: string;
  kicker: string;
  description: ReactNode;
  tags: string[];
  github: string | null;
  live: string | null;
  status: "Completed" | "In Progress";
  image: string | null;
  award?: string;
  /** A mini-game that opens in a pop-up from the card. */
  game?: "adder";
};

export const projects: Project[] = [
  {
    name: "CurbYourCarbon",
    kicker: "Chrome extension · 24-hour build",
    description: (
      <>
        Assembled a team from scratch, built the MVP and led the full feature
        set in <b>24 hours</b>. A CO₂ estimation engine combining network usage
        (Performance API) with regional grid carbon intensity (ElectricityMaps)
        and goal tracking. <b>Published to the Chrome Web Store.</b>
      </>
    ),
    tags: ["JavaScript", "Performance API", "ElectricityMaps API"],
    github: "https://github.com/rbessin/CurbYourCarbon",
    live: null,
    status: "Completed",
    image: "/projects/curb-your-carbon.png",
    award: "Won HackBeanpot · Social Impact & Sustainability",
  },
  {
    name: "Stride Editor",
    kicker: "Predictive rich-text editor",
    description: (
      <>
        A browser-based editor powered by <b>n-gram language models</b> trained
        on <b>10 Project Gutenberg books</b>, with a full data pipeline,
        VSCode-style navigation via the <b>File System Access API</b>, and{" "}
        <b>KaTeX</b> math rendering.
      </>
    ),
    tags: ["Next.js", "TypeScript", "Quill.js", "N-gram", "KaTeX"],
    github: "https://github.com/rbessin/stride-editor",
    live: "https://stride-text-editor.vercel.app/",
    status: "Completed",
    image: "/projects/stride-editor.png",
  },
  {
    name: "Signal Relay",
    kicker: "Digital logic simulator in Godot",
    description: (
      <>
        A circuit simulator with a <b>chip abstraction system</b> and automatic
        pin detection. Killed <b>multi-minute freezes</b> with a two-state lazy
        instantiation architecture — visual-only by default, fully instantiated
        on simulate — cutting loads to <b>seconds</b>.
      </>
    ),
    tags: ["Godot", "GDScript", "Digital Logic"],
    github: "https://github.com/rbessin/signal-relay",
    live: null,
    status: "Completed",
    image: "/projects/signal-relay.png",
    game: "adder",
  },
  {
    name: "Reaction–Diffusion",
    kicker: "Turing patterns on WebGPU",
    description: (
      <>
        Alan Turing&apos;s <b>Gray-Scott model</b> — the mathematics behind
        leopard spots and coral — in <b>WebGPU</b> compute shaders (WGSL), with
        ping-pong storage textures and an interactive parameter explorer. The
        box above is a small version of it, running live. Hover over it to
        sprinkle in more chemicals.
      </>
    ),
    tags: ["WebGPU", "TypeScript", "WGSL", "Compute Shaders"],
    github: "https://github.com/rbessin/Reaction-Diffusion-Patterns",
    live: null,
    status: "In Progress",
    image: null,
  },
  {
    name: "The Ocean Scout",
    kicker: "Scouting for FIRST robotics",
    description: (
      <>
        A <b>scouting platform</b> for FIRST Tech Challenge teams built on{" "}
        <b>The Orange Alliance API</b>, with comments, an admin system and group
        organisation — made while competing at Worlds.
      </>
    ),
    tags: ["Next.js", "Firebase", "Tailwind"],
    github: "https://github.com/SKY3E/The-Ocean-Scout",
    live: "https://the-ocean-scout.vercel.app/",
    status: "Completed",
    image: "/projects/ocean-scout.png",
  },
];
