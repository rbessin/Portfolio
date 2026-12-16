import type { ReactNode } from "react";
import type { GameId } from "@/components/games";

/**
 * "When I'm not coding…" cards. Each one opens a mini-game in a pop-up;
 * `game` picks it from components/games/index.ts.
 */
export const hobbies: {
  game: GameId;
  glyph: string;
  label: string;
  note: string;
  tone: string;
  tilt: string;
  title: ReactNode;
  blurb: string;
}[] = [
  {
    glyph: "♞",
    game: "chess",
    label: "Chess",
    note: "Up for a game? Tap me",
    tone: "bg-accent-2 text-paper",
    tilt: "-3deg",
    title: (
      <>
        Chess <em className="text-accent">break</em>
      </>
    ),
    blurb:
      "Real rules, and a small bot I wrote that searches a few moves ahead.",
  },
  {
    glyph: "42.2",
    game: "marathon",
    label: "Marathon",
    note: "Currently in training. Race me",
    tone: "bg-sun text-[#17150f]",
    tilt: "2deg",
    title: (
      <>
        Marathon <em className="text-accent">pacer</em>
      </>
    ),
    blurb:
      "42.2 km in about 40 seconds. Tap to keep your stride up, but go out too fast and you'll bonk. Pacing is everything.",
  },
  {
    glyph: "▲",
    game: "hiking",
    label: "Hiking",
    note: "Whenever I can get outside",
    tone: "bg-accent text-paper",
    tilt: "-1.5deg",
    title: (
      <>
        Beat <em className="text-accent">Dijkstra</em>
      </>
    ),
    blurb:
      "Hike from camp to the summit using as little energy as you can. At the top, see how you did against the shortest-path algorithm.",
  },
  {
    glyph: "◉",
    game: "photo",
    label: "Photography",
    note: "Mostly while traveling",
    tone: "bg-paper-deep text-ink",
    tilt: "3deg",
    title: (
      <>
        Golden <em className="text-accent">hour</em>
      </>
    ),
    blurb:
      "Frame the sunset and take a shot. You're scored on the rule of thirds: horizon on a third line, subject on a crossing.",
  },
];
