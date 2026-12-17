import type { ReactNode } from "react";

/** In display order. A project without an image shows the live reaction–diffusion field. */
export type Project = {
  name: string;
  kicker: string;
  description: ReactNode;
  tags: string[];
  stack: string[];
  github: string | null;
  live: string | null;
  status: "Completed" | "In Progress";
  image: string | null;
  award?: string;
  game?: "adder";
};

export const projects: Project[] = [
  {
    name: "CurbYourCarbon",
    kicker: "Chrome extension · hackathon winner",
    description: (
      <>
        Led a <b>3-person team</b> on a Chrome extension that estimates the CO₂
        of your browsing and turns it into miles driven and phone charges.{" "}
        <b>Published to the Chrome Web Store.</b>
      </>
    ),
    tags: ["JavaScript", "APIs"],
    stack: ["JavaScript", "HTML/CSS"],
    github: "https://github.com/rbessin/CurbYourCarbon",
    live: null,
    status: "Completed",
    image: "/projects/curb-your-carbon.webp",
    award: "HackBeanpot winner · Social Impact",
  },
  {
    name: "Stride Editor",
    kicker: "Predictive rich-text editor",
    description: (
      <>
        A browser text editor with tab-complete from a <b>four-gram model</b>{" "}
        with fallbacks, trained on <b>10 Project Gutenberg books</b>. A
        build-time pipeline tokenizes and prunes the models, and the{" "}
        <b>File System Access API</b> gives it VSCode-style navigation.
      </>
    ),
    tags: ["Next.js", "TypeScript", "Quill.js", "N-gram"],
    stack: ["Next.js", "TypeScript", "Vercel"],
    github: "https://github.com/rbessin/stride-editor",
    live: "https://stride-text-editor.vercel.app/",
    status: "Completed",
    image: "/projects/stride-editor.webp",
  },
  {
    name: "Signal Relay",
    kicker: "Digital logic simulator in Godot",
    description: (
      <>
        A logic simulator where <b>7 base gates</b> and edge-triggered memory
        compose into nested <b>custom chips</b> with automatic pin detection. A
        two-state architecture cut <b>multi-minute freezes</b> to <b>seconds</b>
        , and event-driven propagation re-evaluates only the gates whose inputs
        changed.
      </>
    ),
    tags: ["Godot", "GDScript", "Digital Logic"],
    stack: ["Godot", "GDScript"],
    github: "https://github.com/rbessin/signal-relay",
    live: null,
    status: "Completed",
    image: "/projects/signal-relay.webp",
    game: "adder",
  },
  {
    name: "Reaction–Diffusion",
    kicker: "Turing patterns on WebGPU",
    description: (
      <>
        Alan Turing&apos;s <b>Gray-Scott model</b>, the maths behind leopard
        spots, in <b>WebGPU</b> compute shaders with an interactive parameter
        explorer. The picture is a small live version: move your mouse over it.
      </>
    ),
    tags: ["WebGPU", "TypeScript", "WGSL", "Compute Shaders"],
    stack: ["TypeScript"],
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
    stack: ["Next.js", "Firebase", "Tailwind", "Vercel"],
    github: "https://github.com/SKY3E/The-Ocean-Scout",
    live: "https://the-ocean-scout.vercel.app/",
    status: "Completed",
    image: "/projects/ocean-scout.webp",
  },
];
