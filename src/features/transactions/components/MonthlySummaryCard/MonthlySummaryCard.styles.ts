import { StyleSheet } from "react-native";
import type { Theme } from "@/shared/theme";

export function createMonthlySummaryCardStyles(theme: Theme) {
  const card = theme.colors.financialCard;

  return StyleSheet.create({
    container: {
      backgroundColor: card.background,
      borderRadius: 22,
      padding: 18,
      gap: theme.spacing[2],
      minHeight: 113,
      justifyContent: "center",
    },
    label: {
      color: card.accent,
      fontSize: 11,
      fontWeight: "600",
      lineHeight: 14,
      letterSpacing: 0.4,
    },
    amount: {
      color: card.foreground,
      fontSize: 28,
      fontWeight: "700",
      lineHeight: 35,
      fontVariant: ["tabular-nums"],
    },
    comparison: {
      color: card.accent,
      fontSize: 11,
      fontWeight: "500",
      lineHeight: 14,
    },
  });
}
