// Onitama rules. Knows nothing about the page.
//
// A game is a plain object that is never changed: every action returns a new one.
// Squares are "col,row", with "0,0" at the top left as Red sees the board. Blue's
// home row is row 0 and Red's is row 4.

import { BLUE, CARDS, RED } from "./cards.js";

export const SIZE = 5;
export const MASTER = "master";
export const STUDENT = "student";
export const STONE = "stone"; // the opposing master was captured
export const STREAM = "stream"; // a master reached the opposing temple arch
export const TEMPLES = { "2,0": BLUE, "2,4": RED };

export const other = (player) => (player === RED ? BLUE : RED);
export const square = (col, row) => `${col},${row}`;

function startingBoard() {
  const board = {};
  for (const [player, row] of [[RED, 4], [BLUE, 0]]) {
    for (let col = 0; col < SIZE; col++) {
      const at = square(col, row);
      board[at] = { player, kind: TEMPLES[at] ? MASTER : STUDENT };
    }
  }
  return board;
}

function shuffled(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// A deal is Red's two cards, Blue's two cards, then the fifth card.
export function newGame(deal = shuffled(Object.keys(CARDS)).slice(0, 5)) {
  const [red1, red2, blue1, blue2, waiting] = deal;
  return {
    board: startingBoard(),
    hands: { [RED]: [red1, red2], [BLUE]: [blue1, blue2] },
    waiting,
    turn: CARDS[waiting].stamp,
    winner: null,
    winBy: null,
    last: null,
  };
}

// Every { card, from, to } open to the current player.
export function legalMoves(game) {
  if (game.winner) return [];
  // Blue sits opposite Red, so every step is reversed for Blue.
  const sign = game.turn === RED ? 1 : -1;
  const onBoard = (x) => x >= 0 && x < SIZE;
  const moves = [];
  for (const card of game.hands[game.turn]) {
    for (const [from, pawn] of Object.entries(game.board)) {
      if (pawn.player !== game.turn) continue;
      const [col, row] = from.split(",").map(Number);
      for (const [right, forward] of CARDS[card].moves) {
        const toCol = col + sign * right;
        const toRow = row - sign * forward;
        const to = square(toCol, toRow);
        if (!onBoard(toCol) || !onBoard(toRow)) continue;
        if (game.board[to]?.player === game.turn) continue;
        moves.push({ card, from, to });
      }
    }
  }
  return moves;
}

// The used card goes to the opponent's side and the waiting card replaces it.
function exchange(game, card) {
  const hand = game.hands[game.turn].map((held) => (held === card ? game.waiting : held));
  return {
    ...game,
    hands: { ...game.hands, [game.turn]: hand },
    waiting: card,
    turn: other(game.turn),
  };
}

export function playMove(game, { card, from, to }) {
  if (!legalMoves(game).some((m) => m.card === card && m.from === from && m.to === to)) {
    throw new Error("That move is not allowed.");
  }
  const player = game.turn;
  const { [from]: pawn, ...board } = game.board;
  const captured = board[to];
  board[to] = pawn;
  const moved = { ...game, board, last: { player, card, from, to } };

  if (captured?.kind === MASTER) return { ...moved, winner: player, winBy: STONE };
  if (pawn.kind === MASTER && TEMPLES[to] === other(player)) {
    return { ...moved, winner: player, winBy: STREAM };
  }
  return exchange(moved, card);
}

// Passing is only allowed without a legal move, and still exchanges a card.
export function passTurn(game, card) {
  if (game.winner || legalMoves(game).length > 0 || !game.hands[game.turn].includes(card)) {
    throw new Error("Passing is not allowed.");
  }
  return exchange({ ...game, last: { player: game.turn, card, from: null, to: null } }, card);
}
