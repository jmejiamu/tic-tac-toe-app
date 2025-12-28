import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "../styles/styles";
import { CellValue } from "../types/type-game";

//define interface for props
interface CellProps {
  value: CellValue;
  disabled?: boolean;
  onPress: () => void;
}

export const Cell = (props: CellProps) => {
  const { value, disabled, onPress } = props;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      style={styles.cell}
    >
      <View style={styles.cellInner}>
        <Text
          style={[
            styles.cellText,
            value === "X"
              ? styles.cellTextX
              : value === "O"
              ? styles.cellTextO
              : styles.cellTextEmpty,
          ]}
        >
          {value ?? ""}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
