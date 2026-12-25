import { useEffect, useRef } from "react";
import { other, STONE } from "./game.js";
import { NAMES } from "./names.js";

function Dialog({ title, className, onClose, children }) {
  const dialog = useRef(null);
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    return () => node.close();
  }, []);
  // Escape asks to cancel. React then removes the dialog.
  const cancel = (event) => {
    event.preventDefault();
    onClose();
  };
  return (
    <dialog ref={dialog} className={className} aria-label={title} onCancel={cancel}>
      <h2>{title}</h2>
      {children}
    </dialog>
  );
}

export function RulesDialog({ onClose }) {
  return (
    <Dialog title="How to play" onClose={onClose}>
      <p><b>Goal.</b> Win in either of two ways. <b>Way of the Stone:</b> capture the
        opposing master. <b>Way of the Stream:</b> move your own master onto the opposing
        temple arch.</p>
      <p><b>Your turn.</b> Choose one of your two cards, then move one of your pawns to a
        square the card shows. The dark square is where the pawn stands and the coloured
        squares are where it can go. Masters and students move the same way.</p>
      <p><b>Moving.</b> Pawns jump over anything in between. You cannot leave the board or
        land on your own pawn. Landing on an opposing pawn captures it.</p>
      <p><b>Exchange.</b> The card you used goes to your opponent's side, and you take the
        card that was waiting on your right. Your opponent picks up your card after their
        own move.</p>
      <p><b>No legal move.</b> If neither card gives you a move you must pass, but you
        still exchange one card. If you can move, you must.</p>
      <p><b>Who starts.</b> The stamp on the fifth card dealt: red stamp, Red starts;
        blue stamp, Blue starts.</p>
      <div className="buttons">
        <button onClick={onClose}>Close</button>
      </div>
    </Dialog>
  );
}

export function ConfirmDialog({ onClose, onNewGame }) {
  return (
    <Dialog title="Start a new game?" onClose={onClose}>
      <p>The current game will be lost.</p>
      <div className="buttons">
        <button onClick={onClose}>Keep playing</button>
        <button className="primary" onClick={onNewGame}>New game</button>
      </div>
    </Dialog>
  );
}

export function ResultDialog({ game, onClose, onNewGame }) {
  const winner = NAMES[game.winner];
  const loser = NAMES[other(game.winner)];
  return (
    <Dialog title={`${winner} wins`} className="result" onClose={onClose}>
      <p>
        {game.winBy === STONE
          ? `Way of the Stone: ${winner} captured the ${loser} master.`
          : `Way of the Stream: ${winner}'s master reached the ${loser} temple arch.`}
      </p>
      <div className="buttons">
        <button onClick={onClose}>See board</button>
        <button className="primary" onClick={onNewGame}>New game</button>
      </div>
    </Dialog>
  );
}
