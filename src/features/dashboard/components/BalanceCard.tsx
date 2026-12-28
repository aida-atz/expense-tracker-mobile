import { useMemo } from "react";
import { View } from "react-native";
import ArrowDownLeft from "lucide-react-native/icons/arrow-down-left";
import ArrowUpRight from "lucide-react-native/icons/arrow-up-right";

import { AppIcon, AppText } from "@/components/ui";
import { useTheme } from "@/shared/theme";
import { formatCurrency } from "@/shared/utils";
import { createBalanceCardStyles } from "./BalanceCard.styles";

export type BalanceCardProps = {
  balance: string;
  totalIncome: string;
  totalExpense: string;
  testID?: string;
};


export function BalanceCard({
  balance,
  totalIncome,
  totalExpense,
  testID,
}: BalanceCardProps) {
  const { theme } = useTheme();
  const styles = useMemo(() => createBalanceCardStyles(theme), [theme]);
  const iconColor = theme.colors.financialCard.accent;

  return (
    <View style={styles.container} testID={testID}>
      <View pointerEvents="none" style={styles.topDecoration} />
      <View pointerEvents="none" style={styles.bottomDecoration} />

      <View style={styles.header}>
        <AppText style={styles.label}>TOTAL BALANCE</AppText>
      </View>

      <AppText
        variant="h1"
        style={styles.balance}
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.65}
      >
        {formatCurrency(balance)}
      </AppText>

      <View style={styles.divider} />

      <View style={styles.summary}>
        <View style={styles.summaryItem}>
          <View style={styles.summaryLabelContainer}>
            <AppIcon icon={ArrowDownLeft} size={14} colorOverride={iconColor} />
            <AppText style={styles.summaryLabel}>Income</AppText>
          </View>
          <AppText
            variant="h2"
            style={styles.summaryAmount}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.7}
          >
            {formatCurrency(totalIncome)}
          </AppText>
        </View>

        <View style={styles.summaryItem}>
          <View style={styles.summaryLabelContainer}>
            <AppIcon icon={ArrowUpRight} size={14} colorOverride={iconColor} />
            <AppText style={styles.summaryLabel}>Expenses</AppText>
          </View>
          <AppText
            variant="h2"
            style={styles.summaryAmount}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.7}
          >
            {formatCurrency(totalExpense)}
          </AppText>
        </View>
      </View>
    </View>
  );
}
