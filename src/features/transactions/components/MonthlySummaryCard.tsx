import { useMemo } from "react";
import { StyleSheet, View } from "react-native";
import { AppText } from "@/components/ui";
import { useTheme, type Theme } from "@/shared/theme";
import { formatCurrency } from "@/shared/utils";
import { getMonthlyComparison } from "../utils/getMonthlyComparison";
import type { TransactionType } from "../api";

export type MonthlySummaryCardProps = {
  year: number;

  month: number;

  type: TransactionType;

  amount: string;

  previousAmount?: string;
};

const monthFormatter = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
});

export function MonthlySummaryCard({
  year,
  month,
  type,
  amount,
  previousAmount,
}: MonthlySummaryCardProps) {
  const { theme } = useTheme();
  const styles = useMemo(() => createMonthlySummaryCardStyles(theme), [theme]);
  const isIncome = type === "INCOME";
  const summaryLabel = isIncome ? "TOTAL INCOME" : "TOTAL EXPENSES";
  const monthLabel = monthFormatter
    .format(new Date(year, month - 1, 1))
    .toUpperCase();

  const comparison = getMonthlyComparison(amount, previousAmount);

  function getComparisonText() {
    const { direction, percentage } = comparison;
    const verb = isIncome ? "earned" : "spent";

    switch (direction) {
      case "increase":
      case "decrease": {
        if (percentage === null) {
          return "Comparison unavailable";
        }

        const formattedPercentage =
          percentage < 0.1 ? "<0.1" : percentage.toFixed(1);
        const change = direction === "increase" ? "more" : "less";
        const arrow = direction === "increase" ? "\u2197" : "\u2198";

        return `You ${verb} ${formattedPercentage}% ${change} than last month ${arrow}`;
      }

      case "unchanged":
        return `You ${verb} the same as last month`;

      case "no-activity":
        return isIncome ? "No income this month" : "No spending this month";

      case "no-baseline":
        return `Last month: ${formatCurrency(previousAmount ?? "0.00")}`;

      default:
        return "Previous month data unavailable";
    }
  }

  return (
    <View style={styles.container}>
      <AppText style={styles.label}>
        {monthLabel}{" \u00B7 "}{summaryLabel}
      </AppText>

      <AppText style={styles.amount} numberOfLines={1} adjustsFontSizeToFit>
        {formatCurrency(amount)}
      </AppText>

      <AppText style={styles.comparison}>{getComparisonText()}</AppText>
    </View>
  );
}

function createMonthlySummaryCardStyles(theme: Theme) {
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
