// Symbols can be X or O
export type Symbols = "X" | "O";

// Cell can be empty or filled with a symbol
export type CellValue = Symbols | null;

// Game start
export type GameStartPayload = {
  roomId: string;
  board: CellValue[];
  currentTurn: Symbols;
  mySymbol: Symbols;
};

// Game state - move

export type GameStatePayload = {
  board: CellValue[];
  currentTurn: Symbols;
};

// Game over

export type GameOverPayload = {
  board: CellValue[];
  winner: Symbols | null;
  isDraw: boolean;
};
