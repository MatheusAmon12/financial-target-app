import { Text, TextInput, TextInputProps, View } from "react-native";
import { styles } from "./styles";
import { colors } from "@/theme";
import Input, { CurrencyInputProps } from "react-native-currency-input";

type CustomCurrencyInputProps = CurrencyInputProps & {
  label: string;
};

export function CurrencyInput({ label, ...rest }: CustomCurrencyInputProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <Input
        style={styles.input}
        placeholderTextColor={colors.gray[400]}
        prefix="R$ "
        delimiter="."
        separator=","
        precision={2}
        minValue={0}
        {...rest}
      />
    </View>
  );
}
