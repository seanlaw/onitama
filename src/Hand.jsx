import { CARDS } from "./cards.js";
import { NAMES } from "./names.js";

const STEPS = [-2, -1, 0, 1, 2];

function MoveGrid({ moves }) {
  const cells = STEPS.toReversed().flatMap((forward) =>
    STEPS.map((right) => {
      let className;
      if (right === 0 && forward === 0) className = "origin";
      else if (moves.some(([r, f]) => r === right && f === forward)) className = "step";
      return <i key={`${right},${forward}`} className={className} />;
    }),
  );
  return <span className="moves">{cells}</span>;
}

function Card({ name, state, chosen, onChoose }) {
  const { symbol, stamp, moves } = CARDS[name];
  return (
    <button
      className={`card ${state} ${chosen ? "chosen" : ""}`}
      data-card={name}
      disabled={state !== "playable"}
      aria-label={state === "waiting" ? `${name}, waiting card` : name}
      aria-pressed={chosen}
      onClick={() => onChoose(name)}
    >
      <span className="title">
        <span className="symbol">{symbol}</span>
        {name}
        <span className={`stamp ${stamp}`} />
      </span>
      <MoveGrid moves={moves} />
    </button>
  );
}

// The waiting card lies on the right of the player who will take it next.
export default function Hand({ player, game, chosen, onChoose }) {
  const myTurn = game.turn === player;
  const state = myTurn && !game.winner ? "playable" : "idle";
  return (
    <section
      id={`${player}-hand`}
      className={`hand ${player}-side`}
      aria-label={`${NAMES[player]}'s cards`}
    >
      {game.hands[player].map((name) => (
        <Card key={name} name={name} state={state} chosen={chosen === name} onChoose={onChoose} />
      ))}
      {myTurn ? (
        <Card name={game.waiting} state="waiting" chosen={false} />
      ) : (
        <div className="slot" />
      )}
    </section>
  );
}
