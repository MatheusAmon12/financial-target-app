import { ColorValue, Text, View, ViewStyle } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

import { styles } from "./styles";

export type SummaryProps = {
  label: string;
  value: string;
};

type Props = {
  data: SummaryProps;
  icon: {
    name: keyof typeof MaterialIcons.glyphMap;
    color: ColorValue;
  };
  headerStyle?: ViewStyle;
};

export function Summary({ data, icon, headerStyle }: Props) {
  return (
    <View style={styles.container}>
      <View style={[styles.header, headerStyle]}>
        <MaterialIcons name={icon.name} size={24} color={icon.color} />
        <Text style={styles.label}>{data.label}</Text>
      </View>
      <Text style={styles.value}>{data.value}</Text>
    </View>
  );
}
