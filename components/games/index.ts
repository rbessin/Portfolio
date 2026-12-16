import type { ComponentType } from "react";
import ChessGame from "./chess/ChessGame";
import HikingGame from "./HikingGame";
import MarathonGame from "./MarathonGame";
import PhotoGame from "./PhotoGame";

/**
 * The hobby mini-games, keyed by the `game` field in content/hobbies.tsx.
 * `width` is the pop-up's max width; `fit` (square-board games only) is the
 * height of everything around the board, so the pop-up shrinks to fit short
 * screens instead of scrolling.
 */
type Game = { Component: ComponentType; width: number; fit?: number };

const registry = {
  chess: { Component: ChessGame, width: 500, fit: 200 },
  marathon: { Component: MarathonGame, width: 520 },
  hiking: { Component: HikingGame, width: 480, fit: 300 },
  photo: { Component: PhotoGame, width: 640 },
} satisfies Record<string, Game>;

export type GameId = keyof typeof registry;
export const games: Record<GameId, Game> = registry;
