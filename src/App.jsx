import { useEffect, useState } from "react";
import Board from "./Board.jsx";
import { BLUE, RED } from "./cards.js";
import { ConfirmDialog, ResultDialog, RulesDialog } from "./dialogs.jsx";
import { legalMoves, newGame, passTurn, playMove } from "./game.js";
import Hand from "./Hand.jsx";
import { NAMES } from "./names.js";
import { loadGame, saveGame } from "./storage.js";

function statusText(game, moves, card, pawn) {
  const name = NAMES[game.winner ?? game.turn];
  if (game.winner) return `${name} wins`;
  if (moves.length === 0) return `${name}: no move, swap a card`;
  if (!card && !pawn) return `${name}'s turn`;
  if (!card) return `${name}: pick a card`;
  if (!pawn) return `${name}: pick a pawn`;
  const canMove = moves.some((m) => m.card === card && m.from === pawn);
  return canMove ? `${name}: pick a square` : `${name}: no move here`;
}

export default function App() {
  const [game, setGame] = useState(() => loadGame() ?? newGame());
  const [card, setCard] = useState(null);
  const [pawn, setPawn] = useState(null);
  const [dialog, setDialog] = useState(null);

  useEffect(() => saveGame(game), [game]);

  const moves = legalMoves(game);

  function show(next) {
    setGame(next);
    setCard(null);
    setPawn(null);
    setDialog(next.winner ? "result" : null);
  }

  function tapCard(name) {
    if (moves.length === 0) show(passTurn(game, name));
    else setCard(card === name ? null : name);
  }

  function tapSquare(at) {
    const move = moves.find((m) => m.card === card && m.from === pawn && m.to === at);
    if (move) {
      show(playMove(game, move));
      return;
    }
    const mine = !game.winner && game.board[at]?.player === game.turn;
    setPawn(mine && pawn !== at ? at : null);
  }

  function tapNewGame() {
    if (game.last && !game.winner) setDialog("confirm");
    else show(newGame());
  }

  const targets = moves.filter((m) => m.card === card && m.from === pawn).map((m) => m.to);
  const closeDialog = () => setDialog(null);
  const startAgain = () => show(newGame());

  return (
    <main>
      <header>
        <button onClick={() => setDialog("rules")}>Rules</button>
        <p id="status" role="status" className={game.winner ?? game.turn}>
          {statusText(game, moves, card, pawn)}
        </p>
        <button onClick={tapNewGame}>New game</button>
      </header>
      <Hand player={BLUE} game={game} chosen={card} onChoose={tapCard} />
      <Board game={game} selected={pawn} targets={targets} onTap={tapSquare} />
      <Hand player={RED} game={game} chosen={card} onChoose={tapCard} />

      {dialog === "rules" && <RulesDialog onClose={closeDialog} />}
      {dialog === "confirm" && <ConfirmDialog onClose={closeDialog} onNewGame={startAgain} />}
      {dialog === "result" && (
        <ResultDialog game={game} onClose={closeDialog} onNewGame={startAgain} />
      )}
    </main>
  );
}
