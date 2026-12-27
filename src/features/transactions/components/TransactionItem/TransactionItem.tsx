import { AppIcon, AppText } from "@/components/ui";
import { useTheme } from "@/shared/theme";
import { formatCurrency } from "@/shared/utils";
import { View } from "react-native";
import { formatTransactionDate } from "../../utils/formatTransactionDate";
import { getCategoryAppearance } from "../../utils/getCategoryAppearance";
import { styles } from "./TransactionItem.styles";
import type { TransactionItemProps } from "./TransactionItem.types";
export function TransactionItem({ transaction }: TransactionItemProps) {
  const { theme } = useTheme();

  const { category, amount, description, createdAt } = transaction;
  const isIncome = category.type === "INCOME";
  const appearance = getCategoryAppearance(category.name, category.type, theme);
  const date = formatTransactionDate(createdAt);
  const title = description?.trim() || category.name;
  const subtitle = description?.trim()
    ? [category.name, date].filter(Boolean).join(" · ")
    : date;
  const formattedAmount = formatCurrency(amount);
  const amountText = `${isIncome ? "+" : "−"} ${formattedAmount}`;
  return (
    <View
      accessible
      accessibilityLabel={`${title}, ${subtitle}, ${
        isIncome ? "Income" : "Expense"
      }, ${formattedAmount}`}
      style={styles.container}
    >
      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: appearance.backgroundColor,
          },
        ]}
      >
        <AppIcon
          icon={appearance.icon}
          size={21}
          colorOverride={appearance.iconColor}
        />
      </View>
      <View style={styles.information}>
        <AppText numberOfLines={1} style={styles.title}>
          {title}
        </AppText>
        <AppText color="secondary" numberOfLines={1} style={styles.subtitle}>
          {subtitle}
        </AppText>
      </View>
      <AppText color={isIncome ? "income" : "expense"} style={styles.amount}>
        {amountText}
      </AppText>
    </View>
  );
}
