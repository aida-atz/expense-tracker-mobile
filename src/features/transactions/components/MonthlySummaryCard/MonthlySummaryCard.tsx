import { useMemo } from "react";
import { View } from "react-native";

import { AppText } from "@/components/ui";
import { useTheme } from "@/shared/theme";
import { formatCurrency } from "@/shared/utils";
import { getMonthlyComparison } from "../../utils/getMonthlyComparison";
import type { MonthlySummaryCardProps } from "./MonthlySummaryCard.types";
import { createMonthlySummaryCardStyles } from "./MonthlySummaryCard.styles";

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
