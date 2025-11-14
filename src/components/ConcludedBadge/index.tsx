import { Text, View } from "react-native";
import { styles } from "./styles";

export function ConcludedBadge() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Concluída</Text>
    </View>
  );
}
