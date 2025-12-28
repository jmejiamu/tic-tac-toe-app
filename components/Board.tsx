import { View } from "react-native";
import { styles } from "../styles/styles";
import { CellValue } from "../types/type-game";
import { Cell } from "./Cells";

interface BoardProps {
  board: CellValue[];
  canPlay: boolean;
  onPressCell: (index: number) => void;
}

export const Board = (props: BoardProps) => {
  const { board, canPlay, onPressCell } = props;

  return (
    <View style={styles.boardShell}>
      <View style={styles.board}>
        {board.map((cell, index) => (
          <Cell
            key={index}
            value={cell}
            onPress={() => onPressCell(index)}
            disabled={!canPlay || cell !== null}
          />
        ))}
      </View>
    </View>
  );
};
