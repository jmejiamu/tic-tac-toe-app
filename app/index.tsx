import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Board } from "../components/Board";
import { GameHeader } from "../components/GameHeader";
import { RematchButton } from "../components/RematchButton";
import { useSocket } from "../hooks/useSocket";
import { useTicTacToeGame } from "../hooks/useTicTacToeGame";
import { styles } from "../styles/styles";

export default function Index() {
  const socket = useSocket(process.env.EXPO_PUBLIC_API_URL!);
  const game = useTicTacToeGame(socket);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <GameHeader
          status={game.status}
          roomId={game.roomId}
          currentTurn={game.currentTurn}
          mySymbol={game.mySymbol}
        />
        {game.showRematch && <RematchButton onPress={game.restartGame} />}

        <Board
          board={game.board}
          canPlay={game.canPlay}
          onPressCell={game.makeMove}
        />
      </View>
    </SafeAreaView>
  );
}
