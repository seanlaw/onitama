// Keeps the current game on this device, so reloading the page does not lose it.

const KEY = "onitama-game-v1";

export function loadGame() {
  try {
    return JSON.parse(localStorage.getItem(KEY));
  } catch {
    return null;
  }
}

export function saveGame(game) {
  try {
    localStorage.setItem(KEY, JSON.stringify(game));
  } catch {
    // Storage can be off or full. The game still works without it.
  }
}
