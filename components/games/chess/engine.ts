/**
 * A small, dependency-free chess engine: full move legality (check, castling,
 * en passant, promotion), game status, and an alpha-beta bot.
 *
 * Squares are indexed 0..63 from a8 (0) to h1 (63), row by row, so index
 * order matches how the board is drawn. Pieces are FEN letters: uppercase for
 * white, lowercase for black, "" for empty.
 */

export type Color = "w" | "b";

export type Move = {
  from: number;
  to: number;
  captured?: string;
  promo?: string;
  ep?: boolean;
  castle?: boolean;
};

export type State = {
  board: string[];
  turn: Color;
  /** Remaining castling rights, a subset of "KQkq". */
  castle: string;
  /** En-passant target square, or -1. */
  ep: number;
};

export type Status = "ongoing" | "checkmate" | "stalemate" | "draw";

export const START_FEN =
  "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";

const opp = (c: Color): Color => (c === "w" ? "b" : "w");
export const colorOf = (p: string): Color | null =>
  p ? (p === p.toUpperCase() ? "w" : "b") : null;
const onBoard = (r: number, c: number) => r >= 0 && r < 8 && c >= 0 && c < 8;

export const squareIndex = (name: string) =>
  (8 - Number(name[1])) * 8 + (name.charCodeAt(0) - 97);
export const squareName = (i: number) =>
  String.fromCharCode(97 + (i & 7)) + (8 - (i >> 3));

export function fromFEN(fen: string): State {
  const [pos, turn, castle, ep] = fen.split(" ");
  const board: string[] = [];
  for (const ch of pos) {
    if (ch === "/") continue;
    if (/\d/.test(ch)) for (let k = 0; k < Number(ch); k++) board.push("");
    else board.push(ch);
  }
  return {
    board,
    turn: turn as Color,
    castle: castle === "-" ? "" : castle,
    ep: ep && ep !== "-" ? squareIndex(ep) : -1,
  };
}

const KNIGHT = [
  [-2, -1],
  [-2, 1],
  [-1, -2],
  [-1, 2],
  [1, -2],
  [1, 2],
  [2, -1],
  [2, 1],
];
const KING = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
];
const DIAG = [
  [-1, -1],
  [-1, 1],
  [1, -1],
  [1, 1],
];
const ORTHO = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];

/** Is square `i` attacked by any piece of colour `by`? */
export function attacked(board: string[], i: number, by: Color): boolean {
  const r = i >> 3,
    c = i & 7;
  const w = by === "w";
  const pr = w ? r + 1 : r - 1;
  for (const dc of [-1, 1]) {
    if (onBoard(pr, c + dc) && board[pr * 8 + c + dc] === (w ? "P" : "p"))
      return true;
  }
  for (const [dr, dc] of KNIGHT) {
    if (
      onBoard(r + dr, c + dc) &&
      board[(r + dr) * 8 + c + dc] === (w ? "N" : "n")
    )
      return true;
  }
  for (const [dr, dc] of KING) {
    if (
      onBoard(r + dr, c + dc) &&
      board[(r + dr) * 8 + c + dc] === (w ? "K" : "k")
    )
      return true;
  }
  const slide = (dirs: number[][], a: string, q: string) => {
    for (const [dr, dc] of dirs) {
      let rr = r + dr,
        cc = c + dc;
      while (onBoard(rr, cc)) {
        const p = board[rr * 8 + cc];
        if (p) {
          if (p === a || p === q) return true;
          break;
        }
        rr += dr;
        cc += dc;
      }
    }
    return false;
  };
  return (
    slide(DIAG, w ? "B" : "b", w ? "Q" : "q") ||
    slide(ORTHO, w ? "R" : "r", w ? "Q" : "q")
  );
}

const kingSquare = (board: string[], c: Color) =>
  board.indexOf(c === "w" ? "K" : "k");

export function inCheck(s: State): boolean {
  return attacked(s.board, kingSquare(s.board, s.turn), opp(s.turn));
}

function pseudoMoves(s: State): Move[] {
  const moves: Move[] = [];
  const b = s.board;
  const me = s.turn;

  for (let i = 0; i < 64; i++) {
    const p = b[i];
    if (colorOf(p) !== me) continue;
    const r = i >> 3,
      c = i & 7;
    const t = p.toLowerCase();
    const add = (to: number, extra: Partial<Move> = {}) =>
      moves.push({
        from: i,
        to,
        ...(b[to] ? { captured: b[to] } : {}),
        ...extra,
      });
    const addPawn = (to: number) => {
      const row = to >> 3;
      if (row === 0 || row === 7) add(to, { promo: me === "w" ? "Q" : "q" });
      else add(to);
    };

    if (t === "p") {
      const dir = me === "w" ? -1 : 1;
      const r1 = r + dir;
      if (onBoard(r1, c) && !b[r1 * 8 + c]) {
        addPawn(r1 * 8 + c);
        const startRow = me === "w" ? 6 : 1;
        if (r === startRow && !b[(r + 2 * dir) * 8 + c])
          add((r + 2 * dir) * 8 + c);
      }
      for (const dc of [-1, 1]) {
        if (!onBoard(r1, c + dc)) continue;
        const to = r1 * 8 + c + dc;
        if (b[to] && colorOf(b[to]) !== me) addPawn(to);
        else if (to === s.ep)
          add(to, { ep: true, captured: me === "w" ? "p" : "P" });
      }
    } else if (t === "n" || t === "k") {
      for (const [dr, dc] of t === "n" ? KNIGHT : KING) {
        if (!onBoard(r + dr, c + dc)) continue;
        const to = (r + dr) * 8 + c + dc;
        if (colorOf(b[to]) !== me) add(to);
      }
      if (t === "k") {
        const enemy = opp(me);
        const free = (...sq: number[]) => sq.every((x) => !b[x]);
        const safe = (...sq: number[]) =>
          sq.every((x) => !attacked(b, x, enemy));
        if (me === "w" && i === 60) {
          if (
            s.castle.includes("K") &&
            b[63] === "R" &&
            free(61, 62) &&
            safe(60, 61, 62)
          )
            add(62, { castle: true });
          if (
            s.castle.includes("Q") &&
            b[56] === "R" &&
            free(57, 58, 59) &&
            safe(60, 59, 58)
          )
            add(58, { castle: true });
        }
        if (me === "b" && i === 4) {
          if (
            s.castle.includes("k") &&
            b[7] === "r" &&
            free(5, 6) &&
            safe(4, 5, 6)
          )
            add(6, { castle: true });
          if (
            s.castle.includes("q") &&
            b[0] === "r" &&
            free(1, 2, 3) &&
            safe(4, 3, 2)
          )
            add(2, { castle: true });
        }
      }
    } else {
      const dirs = t === "b" ? DIAG : t === "r" ? ORTHO : [...DIAG, ...ORTHO];
      for (const [dr, dc] of dirs) {
        let rr = r + dr,
          cc = c + dc;
        while (onBoard(rr, cc)) {
          const to = rr * 8 + cc;
          if (b[to]) {
            if (colorOf(b[to]) !== me) add(to);
            break;
          }
          add(to);
          rr += dr;
          cc += dc;
        }
      }
    }
  }
  return moves;
}

export function makeMove(s: State, m: Move): State {
  const b = s.board.slice();
  const p = b[m.from];
  b[m.to] = m.promo ?? p;
  b[m.from] = "";
  if (m.ep) b[(m.from & ~7) + (m.to & 7)] = "";
  if (m.castle) {
    const rook: Record<number, [number, number]> = {
      62: [63, 61],
      58: [56, 59],
      6: [7, 5],
      2: [0, 3],
    };
    const [rf, rt] = rook[m.to];
    b[rt] = b[rf];
    b[rf] = "";
  }
  let castle = s.castle;
  if (p === "K") castle = castle.replace("K", "").replace("Q", "");
  if (p === "k") castle = castle.replace("k", "").replace("q", "");
  for (const x of [m.from, m.to]) {
    if (x === 63) castle = castle.replace("K", "");
    if (x === 56) castle = castle.replace("Q", "");
    if (x === 7) castle = castle.replace("k", "");
    if (x === 0) castle = castle.replace("q", "");
  }
  const ep =
    p.toLowerCase() === "p" && Math.abs(m.to - m.from) === 16
      ? (m.from + m.to) / 2
      : -1;
  return { board: b, turn: opp(s.turn), castle, ep };
}

export function legalMoves(s: State): Move[] {
  return pseudoMoves(s).filter((m) => {
    const n = makeMove(s, m);
    return !attacked(n.board, kingSquare(n.board, s.turn), n.turn);
  });
}

export function gameStatus(s: State): Status {
  if (legalMoves(s).length === 0) return inCheck(s) ? "checkmate" : "stalemate";
  const rest = s.board.filter((p) => p && p.toLowerCase() !== "k");
  if (rest.length === 0) return "draw";
  if (rest.length === 1 && "nNbB".includes(rest[0])) return "draw";
  return "ongoing";
}

// ---------------------------------------------------------------- the bot

const VALUE: Record<string, number> = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 0,
};
const MATE = 100000;

/** Material plus small positional nudges, from white's point of view. */
function evaluate(board: string[]): number {
  let score = 0;
  for (let i = 0; i < 64; i++) {
    const p = board[i];
    if (!p) continue;
    const t = p.toLowerCase();
    const white = p !== t;
    const r = i >> 3,
      c = i & 7;
    let v = VALUE[t];
    const center = 3.5 - Math.max(Math.abs(r - 3.5), Math.abs(c - 3.5)); // 0 edge .. 3 center
    if (t === "n" || t === "b") v += center * 8;
    if (t === "q") v += center * 2;
    if (t === "p") {
      const advanced = white ? 6 - r : r - 1;
      v += advanced * 6 + (c >= 2 && c <= 5 ? center * 4 : 0);
    }
    score += white ? v : -v;
  }
  return score;
}

const order = (moves: Move[], board: string[]) =>
  moves.sort(
    (a, b) =>
      (b.captured
        ? VALUE[b.captured.toLowerCase()] * 10 -
          VALUE[board[b.from].toLowerCase()]
        : 0) -
      (a.captured
        ? VALUE[a.captured.toLowerCase()] * 10 -
          VALUE[board[a.from].toLowerCase()]
        : 0) +
      ((b.promo ? 800 : 0) - (a.promo ? 800 : 0)),
  );

function quiesce(s: State, alpha: number, beta: number, depth: number): number {
  const stand = (s.turn === "w" ? 1 : -1) * evaluate(s.board);
  if (stand >= beta) return beta;
  if (stand > alpha) alpha = stand;
  if (depth === 0) return alpha;
  const caps = order(
    legalMoves(s).filter((m) => m.captured || m.promo),
    s.board,
  );
  for (const m of caps) {
    const score = -quiesce(makeMove(s, m), -beta, -alpha, depth - 1);
    if (score >= beta) return beta;
    if (score > alpha) alpha = score;
  }
  return alpha;
}

function negamax(
  s: State,
  depth: number,
  alpha: number,
  beta: number,
  ply: number,
): number {
  const moves = legalMoves(s);
  if (moves.length === 0) return inCheck(s) ? -MATE + ply : 0;
  if (depth === 0) return quiesce(s, alpha, beta, 4);
  for (const m of order(moves, s.board)) {
    const score = -negamax(makeMove(s, m), depth - 1, -beta, -alpha, ply + 1);
    if (score >= beta) return beta;
    if (score > alpha) alpha = score;
  }
  return alpha;
}

/** Best move for the side to move, with a little randomness between near-equal moves. */
export function bestMove(s: State, depth: number): Move | null {
  const moves = order(legalMoves(s), s.board);
  if (!moves.length) return null;
  const scored = moves.map((m) => ({
    m,
    score: -negamax(makeMove(s, m), depth - 1, -MATE - 1, MATE + 1, 1),
  }));
  const best = Math.max(...scored.map((x) => x.score));
  const good = scored.filter((x) => x.score >= best - 15);
  return good[Math.floor(Math.random() * good.length)].m;
}

/** Does the side to move force checkmate within `n` of its own moves? Returns the first moves that do. */
export function matingMoves(s: State, n: number): Move[] {
  const winning: Move[] = [];
  for (const m of legalMoves(s)) {
    const after = makeMove(s, m);
    const st = gameStatus(after);
    if (st === "checkmate") {
      winning.push(m);
      continue;
    }
    if (n <= 1 || st !== "ongoing") continue;
    const replies = legalMoves(after);
    if (replies.every((r) => matingMoves(makeMove(after, r), n - 1).length > 0))
      winning.push(m);
  }
  return winning;
}
