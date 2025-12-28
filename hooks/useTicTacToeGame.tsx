import { useCallback, useEffect, useRef, useState } from "react";
import { Socket } from "socket.io-client";
import {
  CellValue,
  GameOverPayload,
  GameStartPayload,
  GameStatePayload,
  Symbols,
} from "../types/type-game";

//Status
type Status =
  | "Finding Opponent..."
  | "Your Turn"
  | "Opponent's Turn"
  | "You Win"
  | "You Lose"
  | "Draw";

// Function for custom hook
export const useTicTacToeGame = (socket: Socket) => {
  // states
  const [roomId, setRoomId] = useState<string | null>(null);
  const [board, setBoard] = useState<CellValue[]>(Array(9).fill(null));
  const [currentTurn, setCurrentTurn] = useState<Symbols>("X");
  const [mySymbol, setMySymbol] = useState<Symbols | null>(null);
  const mySymbolRef = useRef<Symbols | null>(null);

  const [status, setStatus] = useState<Status>("Finding Opponent...");
  const [showRematch, setShowRematch] = useState<boolean>(false);

  // helper
  const setTurnStatus = useCallback((turn: Symbols, mine: Symbols | null) => {
    if (!mine) setStatus("Finding Opponent...");
    setStatus(turn === mine ? "Your Turn" : "Opponent's Turn");
  }, []);

  useEffect(() => {
    //Connection
    const onConnect = () => {
      // Optional
      // setStatus("Finding Opponent...");
      console.log("Connected to server");
    };

    // Game Start
    const onGameStart = (payload: GameStartPayload) => {
      setShowRematch(false);
      setRoomId(payload.roomId);
      setBoard(payload.board);
      setCurrentTurn(payload.currentTurn);
      setMySymbol(payload.mySymbol);
      mySymbolRef.current = payload.mySymbol;

      setTurnStatus(payload.currentTurn, payload.mySymbol);
    };

    // game  State - move
    const onGameState = ({ board, currentTurn }: GameStatePayload) => {
      setBoard(board);
      setCurrentTurn(currentTurn);
      setTurnStatus(currentTurn, mySymbolRef.current);
    };

    // game over
    const onGameOver = ({ board, winner, isDraw }: GameOverPayload) => {
      setBoard(board);
      setShowRematch(true);
      if (isDraw) setStatus("Draw");
      else if (winner === mySymbolRef.current) setStatus("You Win");
      else setStatus("You Lose");
    };

    // Socket event listeners
    socket.on("connect", onConnect);
    socket.on("game_start", onGameStart);
    socket.on("game_state", onGameState);
    socket.on("game_over", onGameOver);

    // Cleanup
    return () => {
      socket.off("connect", onConnect);
      socket.off("game_start", onGameStart);
      socket.off("game_state", onGameState);
      socket.off("game_over", onGameOver);
    };
  }, [socket, setTurnStatus]);

  const canPlay = roomId && mySymbol && currentTurn === mySymbol;

  const makeMove = useCallback(
    (index: number) => {
      if (!roomId || !mySymbol) return;
      if (board[index] || currentTurn !== mySymbol) return; // Invalid move

      socket.emit("make_move", { roomId, index, symbol: mySymbol });
    },
    [socket, roomId, board, currentTurn, mySymbol]
  );

  const restartGame = useCallback(() => {
    if (!roomId) return;
    socket.emit("reset_game", { roomId });
  }, [roomId, socket]);

  return {
    board,
    status,
    roomId,
    currentTurn,
    mySymbol,
    showRematch,
    canPlay: Boolean(canPlay),
    makeMove,
    restartGame,
  };
};
