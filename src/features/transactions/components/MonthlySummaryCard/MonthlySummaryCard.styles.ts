import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: "#183D32",

    borderRadius: 22,

    padding: 18,

    gap: 8,

    minHeight: 113,

    justifyContent: "center",
  },

  label: {
    color: "#D3F5A9",

    fontSize: 11,

    fontWeight: "600",

    lineHeight: 14,

    letterSpacing: 0.4,
  },

  amount: {
    color: "#FFFFFF",

    fontSize: 28,

    fontWeight: "700",

    lineHeight: 35,

    fontVariant: ["tabular-nums"],
  },

  comparison: {
    color: "#D3F5A9",

    fontSize: 11,

    fontWeight: "500",

    lineHeight: 14,
  },
});
