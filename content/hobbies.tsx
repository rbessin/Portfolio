import type { ReactNode } from "react";
import type { GameId } from "@/components/games";

/** Each hobby card opens the mini-game named by `game`. */
export const hobbies: {
  game: GameId;
  glyph: string;
  label: string;
  note: string;
  stat: string;
  title: ReactNode;
  blurb: string;
}[] = [
  {
    glyph: "♞",
    game: "chess",
    stat: "Puzzles or a quick game",
    label: "Chess",
    note: "Up for a game? Tap me",
    title: (
      <>
        Chess <em className="text-accent">break</em>
      </>
    ),
    blurb:
      "Real rules. Solve a mate-in-2 puzzle, or play a quick game against a small bot that looks a few moves ahead.",
  },
  {
    glyph: "42.2",
    game: "marathon",
    stat: "42.2 km · in training",
    label: "Marathon",
    note: "Currently in training. Race me",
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
    stat: "Elevation over pace",
    label: "Hiking",
    note: "Whenever I can get outside",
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
    stat: "Frames from the road",
    label: "Photography",
    note: "Mostly while traveling",
    title: (
      <>
        Golden <em className="text-accent">hour</em>
      </>
    ),
    blurb:
      "Frame the sunset and take a shot. You're scored on the rule of thirds: horizon on a third line, subject on a crossing.",
  },
];
