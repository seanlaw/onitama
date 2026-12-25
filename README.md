# Onitama

The two-player board game Onitama as a React web app, sized for an iPhone 17 in
portrait. Both players share one phone: Red sits at the bottom, Blue at the top.

**Undo** takes back one turn per tap, all the way to the start of the game.

The app is a static page with no server, so GitHub Pages can host it.

## Put it on GitHub Pages

1. On GitHub, open the repository's Settings, then Pages, and set Source to
   **GitHub Actions**. You only do this once.
2. Commit everything and push to `main`.

Every push to `main` then runs the tests, builds the app and publishes it, using
`.github/workflows/deploy.yml`. For this repository the address is
<https://seanlaw.github.io/onitama/>.

On the iPhone, tap Share, then Add to Home Screen to play in full screen.

## Run it on your computer

It needs Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

`npm test` runs the rule tests and `npm run build` writes the finished site to `dist/`.

## Code

- `src/cards.js`: the 16 move cards
- `src/game.js`: the rules
- `src/App.jsx`: the current game and what each tap does
- `src/Board.jsx`, `src/Hand.jsx`, `src/dialogs.jsx`: the parts of the screen
- `src/storage.js`: saves the game in progress, with its past turns, on the device
