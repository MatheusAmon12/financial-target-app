import { StyleSheet } from "react-native";

import { colors, fontFamily } from "@/theme";

export const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 324,
    paddingHorizontal: 24,
    justifyContent: "flex-end",
    paddingBottom: 24,
    gap: 24,
  },
  label: {
    fontSize: 12,
    fontFamily: fontFamily.regular,
    color: colors.white,
  },
  total: {
    fontSize: 32,
    fontFamily: fontFamily.medium,
    color: colors.white,
  },
  summaryContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
