import type { ComponentType } from "react";
import ChessGame from "./chess/ChessGame";
import HikingGame from "./HikingGame";
import MarathonGame from "./MarathonGame";
import PhotoGame from "./PhotoGame";

/** Keyed by `game` in content/hobbies.tsx. `fit` is the height around a square board, so the pop-up shrinks instead of scrolling. */
type Game = { Component: ComponentType; width: number; fit?: number };

const registry = {
  chess: { Component: ChessGame, width: 500, fit: 200 },
  marathon: { Component: MarathonGame, width: 520 },
  hiking: { Component: HikingGame, width: 480, fit: 300 },
  photo: { Component: PhotoGame, width: 640 },
} satisfies Record<string, Game>;

export type GameId = keyof typeof registry;
export const games: Record<GameId, Game> = registry;
