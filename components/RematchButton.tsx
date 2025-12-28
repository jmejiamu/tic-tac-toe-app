import { Text, TouchableOpacity } from "react-native";
import { styles } from "../styles/styles";

interface RematchButtonProps {
  onPress: () => void;
}

export const RematchButton = (props: RematchButtonProps) => {
  const { onPress } = props;
  return (
    <TouchableOpacity onPress={onPress} style={styles.rematchButton}>
      <Text style={styles.rematchButtonText}>Play Again</Text>
    </TouchableOpacity>
  );
};
