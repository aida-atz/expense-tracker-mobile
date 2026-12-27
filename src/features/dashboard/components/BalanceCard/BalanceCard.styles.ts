import { StyleSheet } from "react-native";

export const balanceCardColors = {
  background: "#183D32",
  accent: "#D3F5A9",
  highlight: "#E7F6DE",
  foreground: "#FFFFFF",
} as const;

export const styles = StyleSheet.create({
  container: {
    width: "100%",

    minHeight: 175,

    borderRadius: 25,

    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 18,

    backgroundColor: balanceCardColors.background,

    position: "relative",
    overflow: "hidden",
  },

  topDecoration: {
    position: "absolute",

    width: 105,
    height: 105,

    borderRadius: 53,

    top: -38,
    right: -37,

    backgroundColor: balanceCardColors.accent,

    opacity: 0.09,
  },

  bottomDecoration: {
    position: "absolute",

    width: 76,
    height: 76,

    borderRadius: 40,

    top: 84,
    right: 14,

    backgroundColor: balanceCardColors.highlight,

    opacity: 0.07,
  },

  header: {
    flexDirection: "row",

    alignItems: "center",
    justifyContent: "space-between",
  },

  label: {
    fontSize: 11,
    lineHeight: 14,

    letterSpacing: 0.4,

    color: balanceCardColors.accent,
  },

  balance: {
    fontSize: 31,
    lineHeight: 38,

    color: balanceCardColors.foreground,

    marginTop: 7,
  },

  divider: {
    height: 1,

    backgroundColor: balanceCardColors.foreground,

    opacity: 0.18,

    marginTop: 7,
    marginBottom: 10,
  },

  summary: {
    flexDirection: "row",

    alignItems: "flex-start",

    gap: 12,
  },

  summaryItem: {
    flex: 1,

    gap: 3,
  },

  summaryLabelContainer: {
    flexDirection: "row",

    alignItems: "center",

    gap: 6,
  },

  summaryLabel: {
    fontSize: 11,
    lineHeight: 14,

    color: balanceCardColors.accent,
  },

  summaryAmount: {
    fontSize: 16,
    lineHeight: 21,

    color: balanceCardColors.foreground,
  },
});
