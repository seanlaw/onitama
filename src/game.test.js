import { describe, expect, test } from "vitest";
import { BLUE, CARDS, RED } from "./cards.js";
import { legalMoves, MASTER, newGame, passTurn, playMove, STONE, STREAM, STUDENT } from "./game.js";

const redMaster = { player: RED, kind: MASTER };
const redStudent = { player: RED, kind: STUDENT };
const blueMaster = { player: BLUE, kind: MASTER };
const blueStudent = { player: BLUE, kind: STUDENT };

function setUp({ red = ["Tiger", "Crab"], blue = ["Ox", "Horse"], waiting = "Boar", board } = {}) {
  const game = newGame([...red, ...blue, waiting]);
  return board ? { ...game, board } : game;
}

const move = (card, from, to) => ({ card, from, to });

// Draws a card as the five rows printed on it, top row first.
function picture({ moves }) {
  const steps = [-2, -1, 0, 1, 2];
  const cell = (right, forward) => {
    if (right === 0 && forward === 0) return "O";
    return moves.some(([r, f]) => r === right && f === forward) ? "x" : ".";
  };
  return steps.toReversed().map((f) => steps.map((r) => cell(r, f)).join("")).join(" ");
}

test("every card matches the printed card", () => {
  const actual = Object.fromEntries(
    Object.entries(CARDS).map(([name, card]) => [name, [card.stamp, picture(card)]]),
  );
  expect(actual).toEqual({
    Tiger: [BLUE, "..x.. ..... ..O.. ..x.. ....."],
    Dragon: [RED, "..... x...x ..O.. .x.x. ....."],
    Frog: [RED, "..... .x... x.O.. ...x. ....."],
    Rabbit: [BLUE, "..... ...x. ..O.x .x... ....."],
    Crab: [BLUE, "..... ..x.. x.O.x ..... ....."],
    Elephant: [RED, "..... .x.x. .xOx. ..... ....."],
    Goose: [BLUE, "..... .x... .xOx. ...x. ....."],
    Rooster: [RED, "..... ...x. .xOx. .x... ....."],
    Monkey: [BLUE, "..... .x.x. ..O.. .x.x. ....."],
    Mantis: [RED, "..... .x.x. ..O.. ..x.. ....."],
    Horse: [RED, "..... ..x.. .xO.. ..x.. ....."],
    Ox: [BLUE, "..... ..x.. ..Ox. ..x.. ....."],
    Crane: [BLUE, "..... ..x.. ..O.. .x.x. ....."],
    Boar: [RED, "..... ..x.. .xOx. ..... ....."],
    Eel: [BLUE, "..... .x... ..Ox. .x... ....."],
    Cobra: [RED, "..... ...x. .xO.. ...x. ....."],
  });
});

describe("setup", () => {
  test("puts each master on its temple between four students", () => {
    const { board } = setUp();
    expect(Object.keys(board)).toHaveLength(10);
    for (const col of [0, 1, 2, 3, 4]) {
      expect(board[`${col},4`]).toEqual(col === 2 ? redMaster : redStudent);
      expect(board[`${col},0`]).toEqual(col === 2 ? blueMaster : blueStudent);
    }
  });

  test("the stamp on the fifth card decides who starts", () => {
    expect(setUp({ waiting: "Boar" }).turn).toBe(RED);
    expect(setUp({ waiting: "Eel" }).turn).toBe(BLUE);
  });
});

describe("moving", () => {
  test("cards are reversed for Blue", () => {
    const game = setUp({ waiting: "Eel", blue: ["Frog", "Horse"] });
    const frog = legalMoves(game).filter((m) => m.card === "Frog" && m.from === "2,0");
    expect(frog.map((m) => m.to)).toEqual(["3,1"]);
  });

  test("the used card is exchanged for the waiting card", () => {
    let game = playMove(setUp(), move("Tiger", "0,4", "0,2"));
    expect(game.hands[RED]).toEqual(["Boar", "Crab"]);
    expect([game.waiting, game.turn]).toEqual(["Tiger", BLUE]);
    game = playMove(game, move("Ox", "4,0", "4,1"));
    expect(game.hands[BLUE]).toEqual(["Tiger", "Horse"]);
    expect([game.waiting, game.turn]).toEqual(["Ox", RED]);
  });

  test.each([
    ["the waiting card", move("Boar", "0,4", "0,3")],
    ["the opponent's card", move("Ox", "0,4", "0,3")],
    ["onto an own pawn", move("Crab", "0,4", "2,4")],
    ["off the board", move("Crab", "0,4", "-2,4")],
    ["the opponent's pawn", move("Tiger", "0,0", "0,1")],
    ["a step not on the card", move("Tiger", "0,4", "0,3")],
  ])("refuses %s", (_, illegal) => {
    expect(() => playMove(setUp(), illegal)).toThrow();
  });

  test("pawns jump over others and capture where they land", () => {
    const before = setUp({
      board: { "2,4": redMaster, "2,3": redStudent, "2,2": blueStudent, "2,0": blueMaster },
    });
    const game = playMove(before, move("Tiger", "2,4", "2,2"));
    expect(game.board).toEqual({ "2,3": redStudent, "2,2": redMaster, "2,0": blueMaster });
    expect(game.winner).toBeNull();
    expect(Object.keys(before.board)).toHaveLength(4); // the old game is untouched
  });
});

describe("winning", () => {
  test("Way of the Stone: capture the opposing master", () => {
    const board = { "2,4": redMaster, "1,3": redStudent, "1,1": blueMaster };
    const game = playMove(setUp({ board }), move("Tiger", "1,3", "1,1"));
    expect([game.winner, game.winBy]).toEqual([RED, STONE]);
    expect(legalMoves(game)).toEqual([]);
    expect(() => passTurn(game, "Crab")).toThrow();
  });

  test("Way of the Stream: reach the opposing temple", () => {
    const board = { "2,2": redMaster, "0,0": blueMaster };
    const game = playMove(setUp({ board }), move("Tiger", "2,2", "2,0"));
    expect([game.winner, game.winBy]).toEqual([RED, STREAM]);
  });

  test("a student on the temple, or a master on its own, does not win", () => {
    const student = { "2,3": redMaster, "2,2": redStudent, "0,0": blueMaster };
    expect(playMove(setUp({ board: student }), move("Tiger", "2,2", "2,0")).winner).toBeNull();
    const own = { "2,3": redMaster, "0,0": blueMaster };
    expect(playMove(setUp({ board: own }), move("Tiger", "2,3", "2,4")).winner).toBeNull();
  });
});

describe("passing", () => {
  test("is refused with a legal move", () => {
    expect(() => passTurn(setUp(), "Tiger")).toThrow();
  });

  test("still exchanges a card", () => {
    // Red fills the left column, so both cards lead off the board or onto Red.
    const board = { "0,4": redMaster, "4,0": blueMaster };
    for (const row of [0, 1, 2, 3]) board[`0,${row}`] = redStudent;
    const before = setUp({ red: ["Tiger", "Horse"], blue: ["Ox", "Crab"], board });
    expect(legalMoves(before)).toEqual([]);
    expect(() => passTurn(before, "Ox")).toThrow();
    const game = passTurn(before, "Horse");
    expect(game.board).toEqual(board);
    expect(game.hands[RED]).toEqual(["Tiger", "Boar"]);
    expect([game.waiting, game.turn]).toEqual(["Horse", BLUE]);
  });
});

test("random games always end with a winner and five cards in play", () => {
  const pick = (items) => items[Math.floor(Math.random() * items.length)];
  for (let i = 0; i < 300; i++) {
    let game = newGame();
    for (let turn = 0; turn < 2000 && !game.winner; turn++) {
      const moves = legalMoves(game);
      game = moves.length ? playMove(game, pick(moves)) : passTurn(game, pick(game.hands[game.turn]));
      expect(new Set([...game.hands[RED], ...game.hands[BLUE], game.waiting]).size).toBe(5);
    }
    expect(game.winner).not.toBeNull();
  }
});
