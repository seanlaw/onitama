import { useLayoutEffect, useRef } from "react";
import { SIZE, square, TEMPLES } from "./game.js";
import { NAMES } from "./names.js";
import Picture from "./Picture.jsx";

const SQUARES = Array.from({ length: SIZE * SIZE }, (_, i) => square(i % SIZE, Math.floor(i / SIZE)));

function Square({ at, pawn, selected, target, last, onTap }) {
  const temple = TEMPLES[at];
  const [col, row] = at.split(",").map(Number);

  let label = `Column ${col + 1}, row ${row + 1}`;
  if (temple) label += `, ${NAMES[temple]} temple`;
  if (pawn) label += `, ${NAMES[pawn.player]} ${pawn.kind}`;
  if (target) label += ", can move here";

  const classes = ["square"];
  if (last) classes.push("last");
  if (selected) classes.push("selected");
  if (target) classes.push("target");
  if (target && pawn) classes.push("capture");

  return (
    <button className={classes.join(" ")} data-at={at} aria-label={label} onClick={() => onTap(at)}>
      {temple && <Picture name="temple" className={`temple ${temple}`} />}
      {pawn && <Picture name={pawn.kind} className={`pawn ${pawn.player} ${pawn.kind}`} />}
    </button>
  );
}

export default function Board({ game, selected, targets, onTap }) {
  const board = useRef(null);
  const { last } = game;
  const shown = useRef(last);

  // Slide the pawn that just moved from its old square.
  useLayoutEffect(() => {
    if (shown.current === last) return;
    shown.current = last;
    if (!last?.to || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const from = board.current.querySelector(`[data-at="${last.from}"]`);
    const to = board.current.querySelector(`[data-at="${last.to}"]`);
    const x = from.offsetLeft - to.offsetLeft;
    const y = from.offsetTop - to.offsetTop;
    const timing = { duration: 220, easing: "ease-out" };
    to.animate({ zIndex: [1, 1] }, timing);
    to.querySelector(".pawn").animate({ translate: [`${x}px ${y}px`, "0 0"] }, timing);
  }, [last]);

  return (
    <section id="board" aria-label="Board" ref={board}>
      {SQUARES.map((at) => (
        <Square
          key={at}
          at={at}
          pawn={game.board[at]}
          selected={selected === at}
          target={targets.includes(at)}
          last={last?.from === at || last?.to === at}
          onTap={onTap}
        />
      ))}
    </section>
  );
}
