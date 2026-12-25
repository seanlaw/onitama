// The 16 move cards of the base game.
//
// Moves are [right, forward] steps as seen by the player holding the card.
// The stamp decides who goes first when the card is the fifth card dealt.

export const RED = "red";
export const BLUE = "blue";

export const CARDS = {
  Tiger: { symbol: "虎", stamp: BLUE, moves: [[0, 2], [0, -1]] },
  Dragon: { symbol: "龍", stamp: RED, moves: [[-2, 1], [2, 1], [-1, -1], [1, -1]] },
  Frog: { symbol: "蛙", stamp: RED, moves: [[-2, 0], [-1, 1], [1, -1]] },
  Rabbit: { symbol: "兎", stamp: BLUE, moves: [[2, 0], [1, 1], [-1, -1]] },
  Crab: { symbol: "蟹", stamp: BLUE, moves: [[-2, 0], [0, 1], [2, 0]] },
  Elephant: { symbol: "象", stamp: RED, moves: [[-1, 0], [-1, 1], [1, 0], [1, 1]] },
  Goose: { symbol: "鵞", stamp: BLUE, moves: [[-1, 0], [-1, 1], [1, 0], [1, -1]] },
  Rooster: { symbol: "鶏", stamp: RED, moves: [[-1, 0], [-1, -1], [1, 0], [1, 1]] },
  Monkey: { symbol: "猿", stamp: BLUE, moves: [[-1, 1], [1, 1], [-1, -1], [1, -1]] },
  Mantis: { symbol: "蟷", stamp: RED, moves: [[-1, 1], [1, 1], [0, -1]] },
  Horse: { symbol: "馬", stamp: RED, moves: [[-1, 0], [0, 1], [0, -1]] },
  Ox: { symbol: "牛", stamp: BLUE, moves: [[1, 0], [0, 1], [0, -1]] },
  Crane: { symbol: "鶴", stamp: BLUE, moves: [[0, 1], [-1, -1], [1, -1]] },
  Boar: { symbol: "猪", stamp: RED, moves: [[-1, 0], [0, 1], [1, 0]] },
  Eel: { symbol: "鰻", stamp: BLUE, moves: [[-1, 1], [-1, -1], [1, 0]] },
  Cobra: { symbol: "蛇", stamp: RED, moves: [[-1, 0], [1, 1], [1, -1]] },
};
