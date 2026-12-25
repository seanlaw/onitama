// Keeps every turn of the current game on this device, so reloading the page loses
// neither the game nor the chance to undo.

const KEY = "onitama-turns-v2";
const OLD_KEY = "onitama-game-v1"; // the current position only, from before undo existed

function read(key) {
  return JSON.parse(localStorage.getItem(key));
}

export function loadTurns() {
  try {
    const old = read(OLD_KEY);
    return read(KEY) ?? (old && [old]);
  } catch {
    return null;
  }
}

export function saveTurns(turns) {
  try {
    localStorage.setItem(KEY, JSON.stringify(turns));
  } catch {
    // Storage can be off or full. The game still works without it.
  }
}
