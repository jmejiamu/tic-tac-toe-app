# rn-tic-tac-toe — Multiplayer Tic‑Tac‑Toe 🎮

**A small real‑time multiplayer Tic‑Tac‑Toe game built with Expo + React Native + TypeScript.**

Play against another player over the network using a Socket.IO server. The mobile app handles the UI and game flow; the server manages rooms, turns, and game state.

---

## 🚀 Features

- Real-time multiplayer using Socket.IO
- Clean, componentized UI (Board, Cells, GameHeader, Rematch button)
- Game logic encapsulated in custom hooks (`useTicTacToeGame`, `useSocket`)
- TypeScript for type-safety
- Small and easy to extend for experiments or demos

---

## 🔧 Tech stack

- Expo (React Native)
- Node + TypeScript + socket
- Socket.IO client (`socket.io-client`)

---

## ▶️ Quick start

### Prerequisites

- Node.js (recommended >= 16)
- Expo CLI (optional) or use `npx expo` commands
- A running Socket.IO server (this repo contains the client app only)

### Install

```bash
npm install
```

### Configure the server URL

The app reads the Socket.IO server URL from the environment variable `EXPO_PUBLIC_API_URL`.

You can start the app with an environment variable inline (example for a local server):

```bash
EXPO_PUBLIC_API_URL=http://localhost:3333 npx expo start
```

Or add a simple `.env` file (if you use a loader) and export the variable before starting the app:

```env
# .env
EXPO_PUBLIC_API_URL=http://localhost:3333
```

> Note: The client app requires a compatible Socket.IO server. The server implementation is hosted in a separate repository: https://github.com/jmejiamu/tic-tac-toe-server

The server should emit/receive the following events used by the client: `game_start`, `game_state`, `game_over`, `make_move`, `reset_game`. See the server repo for exact run instructions and examples.

### Run

```bash
npm start
# or
npx expo start
```

Open in an emulator, simulator, or Expo Go (for LAN/tunnel, ensure your device can reach the server URL).

---

## 🎮 How to play

1. Open the app and connect to the server (ensure `EXPO_PUBLIC_API_URL` points to your running server).
2. Join or create a room (rooms & matching handled by server).
3. Players take turns tapping an empty cell to place their symbol (X or O).
4. When the game ends, players can request a rematch.

---

## 📁 Project structure

- `app/` – router entry & top-level UI
- `components/` – `Board.tsx`, `Cells.tsx`, `GameHeader.tsx`, `RematchButton.tsx`
- `hooks/` – `useSocket.tsx`, `useTicTacToeGame.tsx` (game logic + socket integration)
- `styles/` – shared styles
- `types/` – TypeScript types

---

## 🛠 Development notes

- Game logic lives in `hooks/useTicTacToeGame.tsx`. Tests are not included, but this is a good place to add unit tests if you extract pure logic.
- Change visuals in `components/Board.tsx` and `styles/styles.tsx`.
- `useSocket` expects a valid Socket.IO server URL and uses the WebSocket transport.

---
