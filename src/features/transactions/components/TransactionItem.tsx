import { AppIcon, AppText } from "@/components/ui";
import { useTheme } from "@/shared/theme";
import { formatCurrency } from "@/shared/utils";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { formatTransactionDate } from "../utils/formatTransactionDate";
import { getCategoryAppearance } from "../utils/getCategoryAppearance";
import type { TransactionDTO } from "../api";

export type TransactionItemProps = {
  transaction: TransactionDTO;
  showDate?: boolean;
  onPress?: (transactionId: string) => void;
};

export function TransactionItem({
  transaction,
  showDate = true,
  onPress,
}: TransactionItemProps) {
  const { theme } = useTheme();

  const router = useRouter();

  const { category, amount, description, createdAt } = transaction;

  const isIncome = category.type === "INCOME";

  const appearance = getCategoryAppearance(category.name, category.type, theme);

  const date = showDate ? formatTransactionDate(createdAt) : "";

  const trimmedDescription = description?.trim();

  const title = trimmedDescription || category.name;

  const subtitle = [trimmedDescription ? category.name : "", date]
    .filter(Boolean)
    .join(" \u00B7 ");

  const formattedAmount = formatCurrency(amount);

  const amountText = `${isIncome ? "+" : "\u2212"} ${formattedAmount}`;

  function handlePress() {
    if (onPress) {
      onPress(transaction.id);
      return;
    }

    router.push({
      pathname: "/transactions/[id]",
      params: {
        id: transaction.id,
      },
    });
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${subtitle}, ${
        isIncome ? "Income" : "Expense"
      }, ${formattedAmount}`}
      accessibilityHint="Open transaction details"
      onPress={handlePress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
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
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    minHeight: 54,
    paddingVertical: 6,
  },

  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  information: {
    flex: 1,
    minWidth: 0,
    gap: 2,
  },

  title: {
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 20,
  },

  subtitle: {
    fontSize: 11,
    lineHeight: 16,
  },

  amount: {
    fontSize: 14,
    fontWeight: "600",
    lineHeight: 20,
    textAlign: "right",
    flexShrink: 1,
    fontVariant: ["tabular-nums"],
  },
  pressed: {
    opacity: 0.65,
    transform: [
      {
        scale: 0.99,
      },
    ],
  },
});
