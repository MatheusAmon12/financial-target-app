import { View } from "react-native";
import { styles } from "./styles";
import { colors } from "@/theme";

export function Separator({ color = colors.gray[300] }: { color?: string }) {
  return <View style={[styles.container, { backgroundColor: color }]} />;
}
