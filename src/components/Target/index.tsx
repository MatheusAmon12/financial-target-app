import {
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from "react-native";
import { styles } from "./styles";
import { MaterialIcons } from "@expo/vector-icons";
import { ConcludedBadge } from "../ConcludedBadge";
import { formatCurrency } from "@/utils/formatters";

export type TargetProps = {
  id: string;
  name: string;
  percentage: string;
  current: number;
  target: number;
};

type Props = TouchableOpacityProps & {
  data: TargetProps;
  showConcludedBadge?: boolean;
};

export function Target({ data, showConcludedBadge = false, ...rest }: Props) {
  return (
    <TouchableOpacity style={styles.container} {...rest}>
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>
          {data.name}
        </Text>

        <Text style={styles.status}>
          {data.percentage} · {formatCurrency(data.current)} de{" "}
          {formatCurrency(data.target)}
        </Text>
      </View>

      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        {showConcludedBadge && <ConcludedBadge />}
        <MaterialIcons name="chevron-right" size={20} />
      </View>
    </TouchableOpacity>
  );
}
