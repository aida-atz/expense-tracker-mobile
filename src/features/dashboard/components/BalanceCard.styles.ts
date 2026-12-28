import { StyleSheet } from "react-native";
import type { Theme } from "@/shared/theme";

export function createBalanceCardStyles(theme: Theme) {
  const card = theme.colors.financialCard;

  return StyleSheet.create({
    container: {
      width: "100%",
      minHeight: 175,
      borderRadius: 25,
      paddingHorizontal: theme.spacing[6],
      paddingVertical: 18,
      backgroundColor: card.background,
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
      backgroundColor: card.accent,
      opacity: 0.09,
    },
    bottomDecoration: {
      position: "absolute",
      width: 76,
      height: 76,
      borderRadius: 40,
      top: 84,
      right: 14,
      backgroundColor: card.highlight,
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
      color: card.accent,
    },
    balance: {
      fontSize: 31,
      lineHeight: 38,
      color: card.foreground,
      marginTop: 7,
    },
    divider: {
      height: 1,
      backgroundColor: card.foreground,
      opacity: 0.18,
      marginTop: 7,
      marginBottom: 10,
    },
    summary: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: theme.spacing[3],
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
      color: card.accent,
    },
    summaryAmount: {
      fontSize: theme.typography.body.fontSize,
      lineHeight: 21,
      color: card.foreground,
    },
  });
}
