import { TransactionTypes } from "@/utils/TransactionTypes";
import { View } from "react-native";
import { styles } from "./styles";
import { Option } from "./option";
import { colors } from "@/theme";

type Props = {
  selected: TransactionTypes;
  onChange: (type: TransactionTypes) => void;
};

export function TransactionType({ selected, onChange }: Props) {
  return (
    <View style={styles.container}>
      <Option
        icon="arrow-upward"
        title="Guardar"
        isSelected={selected === TransactionTypes.INPUT}
        onPress={() => onChange(TransactionTypes.INPUT)}
        selectedColor={colors.blue[500]}
      />

      <Option
        icon="arrow-downward"
        title="Resgatar"
        isSelected={selected === TransactionTypes.OUTPUT}
        onPress={() => onChange(TransactionTypes.OUTPUT)}
        selectedColor={colors.red[400]}
      />
    </View>
  );
}
