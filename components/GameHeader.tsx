import { Text, View } from "react-native";
import { styles } from "../styles/styles";
import { Symbols } from "../types/type-game";

interface GameHeaderProps {
  status: string;
  roomId: string | null;
  currentTurn: Symbols;
  mySymbol: Symbols | null;
}

export const GameHeader = (props: GameHeaderProps) => {
  const { status, roomId, currentTurn, mySymbol } = props;
  const isMyTurn = mySymbol !== null && mySymbol === currentTurn;
  return (
    <View style={styles.heroCard}>
      <Text style={styles.subtitle}>Multiplayer </Text>
      <Text style={styles.title}>Tic-Tac-Toe</Text>
      <Text style={styles.status}>{status}</Text>

      <View style={styles.badgesRow}>
        <View style={[styles.badge, styles.primaryBadge]}>
          <Text style={styles.badgeText}>
            {mySymbol ? `You are ${mySymbol}` : "Assigning symbol..."}
          </Text>
        </View>

        <View style={[styles.badge, isMyTurn ? styles.badgeActive : null]}>
          <Text style={styles.badgeText}>
            {roomId ? `Turn: ${currentTurn}` : "Waiting for opponent..."}
          </Text>
        </View>
      </View>
    </View>
  );
};
