# Connect Four

[Play in your browser](https://harrisong.github.io/connect-four/).

## Play

The board is ready as soon as the page opens. Two players share one device: Red starts, then Gold. Tap or click any column to drop a disc, or use Left/Right and Enter/Space on a keyboard. Connect four horizontally, vertically, or diagonally to win.

Player names are optional. **New game** clears the board for another round and keeps the names. A full column leaves the turn with the same player; wins and draws end the round.

## Getting started locally

```sh
npm ci
npm test
npm run build
python3 -m http.server 8080 --directory dist
```

Open <http://localhost:8080>.

## Static browser build

Run `npm ci` and `npm run build`, then serve `dist/` with any static web server. The build bundles React, JSX, and the board styles into browser-ready files. JavaScript filenames include a content hash so new releases load fresh code. GitHub Actions tests, builds, and deploys `dist/` to GitHub Pages on each push to `master`.
