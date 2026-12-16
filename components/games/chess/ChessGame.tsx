"use client";
import { useEffect, useMemo, useState } from "react";
import * as C from "./engine";

/** Mate in 2: 1. Qxe8+ Qxe8 2. Rxe8# (verified unique by the engine). */
const PUZZLE = "4r1k1/1b1q1ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1";

type Mode = "puzzle" | "game";

const GLYPH: Record<string, string> = {
  k: "♚",
  q: "♛",
  r: "♜",
  b: "♝",
  n: "♞",
  p: "♟",
};
const PIECE_FONT =
  '"Segoe UI Symbol", "Noto Sans Symbols 2", "DejaVu Sans", "Apple Symbols", serif';

export default function ChessGame() {
  const [mode, setMode] = useState<Mode>("puzzle");
  const [level, setLevel] = useState<2 | 3>(2);
  const [state, setState] = useState(() => C.fromFEN(PUZZLE));
  const [selected, setSelected] = useState<number | null>(null);
  const [last, setLast] = useState<C.Move | null>(null);
  const [thinking, setThinking] = useState(false);
  const [userMoves, setUserMoves] = useState(0);

  const status = useMemo(() => C.gameStatus(state), [state]);
  const legal = useMemo(
    () => (state.turn === "w" ? C.legalMoves(state) : []),
    [state],
  );
  const check = useMemo(() => C.inCheck(state), [state]);
  const puzzleFailed =
    mode === "puzzle" && userMoves >= 2 && status !== "checkmate";
  const targets =
    selected === null
      ? []
      : legal.filter((m) => m.from === selected).map((m) => m.to);

  const reset = (m: Mode = mode) => {
    setMode(m);
    setState(C.fromFEN(m === "puzzle" ? PUZZLE : C.START_FEN));
    setSelected(null);
    setLast(null);
    setUserMoves(0);
    setThinking(false);
  };

  // The bot answers whenever it's black's turn.
  useEffect(() => {
    if (!thinking) return;
    const id = setTimeout(() => {
      const m = C.bestMove(state, mode === "puzzle" ? 3 : level);
      if (m) {
        setState(C.makeMove(state, m));
        setLast(m);
      }
      setThinking(false);
    }, 380);
    return () => clearTimeout(id);
  }, [thinking, state, mode, level]);

  const click = (sq: number) => {
    if (thinking || state.turn !== "w" || status !== "ongoing" || puzzleFailed)
      return;
    if (selected !== null && targets.includes(sq)) {
      const m = legal.find((x) => x.from === selected && x.to === sq)!;
      const next = C.makeMove(state, m);
      const moves = userMoves + 1;
      setState(next);
      setLast(m);
      setSelected(null);
      setUserMoves(moves);
      const puzzleDone = mode === "puzzle" && moves >= 2;
      if (C.gameStatus(next) === "ongoing" && !puzzleDone) setThinking(true);
      return;
    }
    setSelected(
      C.colorOf(state.board[sq]) === "w" && sq !== selected ? sq : null,
    );
  };

  let message: string;
  if (status === "checkmate" && state.turn === "b") {
    message =
      mode === "puzzle"
        ? "Solved! Qxe8+ drags the queen off d7, then Rxe8#."
        : "Checkmate. You beat the bot!";
  } else if (status === "checkmate")
    message = "Checkmate. The bot got you. Rematch?";
  else if (status !== "ongoing") message = "It's a draw.";
  else if (puzzleFailed) message = "That's not mate. Want to try again?";
  else if (thinking) message = "Bot is thinking…";
  else if (check) message = "Careful, you're in check.";
  else if (mode === "puzzle")
    message = userMoves === 0 ? "White to move. Mate in 2." : "Now finish it.";
  else message = "Your move. You're white.";

  const won = status === "checkmate" && state.turn === "b";

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => reset("puzzle")}
          className={`sticker ${mode === "puzzle" ? "bg-sun" : "bg-paper hover:bg-paper-deep"}`}
        >
          Puzzle · mate in 2
        </button>
        <button
          type="button"
          onClick={() => reset("game")}
          className={`sticker ${mode === "game" ? "bg-accent-2 text-paper" : "bg-paper hover:bg-paper-deep"}`}
        >
          Play the bot
        </button>
        {mode === "game" && (
          <button
            type="button"
            onClick={() => setLevel(level === 2 ? 3 : 2)}
            className="sticker ml-auto bg-paper hover:bg-paper-deep"
            title="Search depth of the bot"
          >
            {level === 2 ? "Easy" : "Harder"} ⇄
          </button>
        )}
      </div>

      <div className="[container-type:inline-size]">
        <div
          className={`grid aspect-square w-full grid-cols-8 grid-rows-8 overflow-hidden rounded-xl border-[1.5px] border-ink ${
            puzzleFailed ? "animate-[shake_0.4s]" : ""
          }`}
          role="grid"
          aria-label="Chess board"
        >
          {state.board.map((p, i) => {
            const r = i >> 3,
              f = i & 7;
            const dark = (r + f) % 2 === 1;
            const isTarget = targets.includes(i);
            const isLast = last && (last.from === i || last.to === i);
            const isKingInCheck =
              check && p === (state.turn === "w" ? "K" : "k");
            const isMatedKing = status === "checkmate" && isKingInCheck;
            const white = C.colorOf(p) === "w";
            return (
              <button
                key={i}
                type="button"
                onClick={() => click(i)}
                aria-label={`${C.squareName(i)}${p ? `, ${white ? "white" : "black"} ${p.toLowerCase()}` : ""}`}
                className={`relative flex min-h-0 items-center justify-center text-[9.5cqw] leading-none ${
                  dark ? "bg-[#6f87d9]" : "bg-[#f1e4c3]"
                } ${isLast ? "!bg-[#f3d77a]" : ""} ${selected === i ? "!bg-sun" : ""} ${
                  isKingInCheck ? "!bg-accent" : ""
                } ${white && state.turn === "w" ? "cursor-pointer" : ""}`}
              >
                {f === 0 && (
                  <span className="absolute top-0.5 left-1 font-mono text-[9px] text-[#17150f]/50">
                    {8 - r}
                  </span>
                )}
                {r === 7 && (
                  <span className="absolute right-1 bottom-0.5 font-mono text-[9px] text-[#17150f]/50">
                    {String.fromCharCode(97 + f)}
                  </span>
                )}
                {isTarget && (
                  <span
                    className={`absolute rounded-full ${
                      p
                        ? "inset-1 border-4 border-[#17150f]/30"
                        : "h-[28%] w-[28%] bg-[#17150f]/25"
                    }`}
                  />
                )}
                {p && (
                  <span
                    className={`relative inline-block select-none transition-transform duration-500 ${
                      white ? "text-[#fbf7ee]" : "text-[#17150f]"
                    } ${isMatedKing ? "rotate-90" : ""}`}
                    style={{
                      fontFamily: PIECE_FONT,
                      ...(white ? { WebkitTextStroke: "1.2px #17150f" } : {}),
                    }}
                  >
                    {GLYPH[p.toLowerCase()] + "︎"}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4">
        <p
          className={`text-sm ${won ? "font-medium text-accent" : "text-ink-soft"}`}
          aria-live="polite"
        >
          {message}
        </p>
        {(userMoves > 0 || status !== "ongoing") && (
          <button
            type="button"
            onClick={() => reset()}
            className="sticker shrink-0 bg-paper hover:bg-sun"
          >
            {status === "ongoing" && !puzzleFailed ? "Reset" : "Again"}
          </button>
        )}
      </div>
    </div>
  );
}
