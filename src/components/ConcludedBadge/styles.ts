import { colors, fontFamily } from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    width: "auto",
    padding: 5,
    backgroundColor: colors.green["100"],
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: colors.green["500"],
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    fontFamily: fontFamily.medium,
    fontSize: 12,
    color: colors.green["500"],
  },
});
