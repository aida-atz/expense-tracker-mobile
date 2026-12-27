import { AppIcon, AppText } from "@/components/ui";
import { useTheme } from "@/shared/theme";
import { formatCurrency } from "@/shared/utils";
import { View } from "react-native";
import { formatTransactionDate } from "../../utils/formatTransactionDate";
import { getCategoryAppearance } from "../../utils/getCategoryAppearance";
import { styles } from "./TransactionItem.styles";
import type { TransactionItemProps } from "./TransactionItem.types";
export function TransactionItem({
  transaction,
  showDate = true,
}: TransactionItemProps) {
  const { theme } = useTheme();

  const { category, amount, description, createdAt } = transaction;
  const isIncome = category.type === "INCOME";
  const appearance = getCategoryAppearance(category.name, category.type, theme);
  const date = showDate ? formatTransactionDate(createdAt) : "";

  const trimmedDescription = description?.trim();

  const title = trimmedDescription || category.name;

  const subtitle = [trimmedDescription ? category.name : "", date]
    .filter(Boolean)
    .join(" · ");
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
        {subtitle ? (
          <AppText color="secondary" numberOfLines={1} style={styles.subtitle}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      <AppText color={isIncome ? "income" : "expense"} style={styles.amount}>
        {amountText}
      </AppText>
    </View>
  );
}
