import {
  AppBadge,
  AppCard,
  AppEmptyState,
  AppIcon,
  AppIconButton,
  AppScreen,
  AppSkeleton,
  AppText,
} from "@/components/ui";
import { useTheme } from "@/shared/theme";
import { formatCurrency } from "@/shared/utils";
import { useRouter } from "expo-router";
import X from "lucide-react-native/icons/x";
import { useMemo } from "react";
import { View } from "react-native";
import type { TransactionDTO } from "../api";
import { useTransaction } from "../hooks";
import { getCategoryAppearance } from "../utils/getCategoryAppearance";
import { createTransactionDetailsStyles } from "./TransactionDetailsScreen.styles";

type TransactionDetailsScreenProps = {
  transactionId: string;
};

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const timeFormatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export function TransactionDetailsScreen({
  transactionId,
}: TransactionDetailsScreenProps) {
  const router = useRouter();

  const { theme } = useTheme();

  const styles = useMemo(() => createTransactionDetailsStyles(theme), [theme]);

  const {
    data: transaction,
    isPending,
    isError,
    isFetching,
    refetch,
  } = useTransaction(transactionId);

  function handleClose() {
    if (router.canGoBack()) {
      router.back();

      return;
    }

    router.replace("/transactions");
  }

  return (
    <AppScreen
      scrollable
      padding="lg"
      gap={5}
      scrollViewProps={{
        showsVerticalScrollIndicator: false,
      }}
    >
      <View style={styles.header}>
        <AppText variant="h2" style={styles.headerTitle}>
          Transaction details
        </AppText>

        <AppIconButton
          icon={X}
          variant="soft"
          size="md"
          shape="circle"
          accessibilityLabel="Close transaction details"
          onPress={handleClose}
        />
      </View>

      {isPending ? (
        <View style={styles.overview}>
          <AppSkeleton
            width={theme.spacing[20]}
            height={theme.spacing[20]}
            radius="2xl"
          />

          <AppSkeleton variant="text" width="35%" height={20} />

          <AppSkeleton variant="text" width="60%" height={44} />

          <AppSkeleton width="100%" height={200} radius="xl" />
        </View>
      ) : isError && !transaction ? (
        <AppEmptyState
          variant="error"
          title="Unable to load transaction"
          description="Check your connection and try again."
          action={{
            label: "Try again",
            onPress: () => void refetch(),
            loading: isFetching,
            disabled: isFetching,
          }}
        />
      ) : transaction ? (
        <TransactionDetailsContent transaction={transaction} />
      ) : null}

      {isError && transaction && (
        <AppText color="error">Could not refresh transaction details.</AppText>
      )}
    </AppScreen>
  );
}
type TransactionDetailsContentProps = {
  transaction: TransactionDTO;
};

function TransactionDetailsContent({
  transaction,
}: TransactionDetailsContentProps) {
  const { theme } = useTheme();

  const styles = useMemo(() => createTransactionDetailsStyles(theme), [theme]);

  const { amount, category, description, createdAt } = transaction;

  const isIncome = category.type === "INCOME";

  const appearance = getCategoryAppearance(category.name, category.type, theme);

  const transactionDate = new Date(createdAt);

  const formattedDate = dateFormatter.format(transactionDate);

  const formattedTime = timeFormatter.format(transactionDate);

  const formattedAmount = formatCurrency(amount);

  const amountText = `${isIncome ? "+" : "\u2212"} ${formattedAmount}`;

  return (
    <>
      <View style={styles.overview}>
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
            size={36}
            colorOverride={appearance.iconColor}
          />
        </View>

        <AppText style={styles.categoryName}>{category.name}</AppText>

        <AppText
          style={styles.amount}
          color={isIncome ? "income" : "expense"}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.6}
        >
          {amountText}
        </AppText>

        <AppBadge
          variant={isIncome ? "income" : "expense"}
          appearance="soft"
          size="md"
        >
          {isIncome ? "Income" : "Expense"}
        </AppBadge>
      </View>

      <View style={styles.section}>
        <AppText variant="h3">Information</AppText>

        <AppCard variant="default" padding="lg" radius="xl" gap={3}>
          <View style={styles.row}>
            <AppText style={styles.rowLabel}>Category</AppText>

            <AppText style={styles.rowValue}>{category.name}</AppText>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <AppText style={styles.rowLabel}>Type</AppText>

            <AppText style={styles.rowValue}>
              {isIncome ? "Income" : "Expense"}
            </AppText>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <AppText style={styles.rowLabel}>Date</AppText>

            <AppText style={styles.rowValue}>{formattedDate}</AppText>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <AppText style={styles.rowLabel}>Time</AppText>

            <AppText style={styles.rowValue}>{formattedTime}</AppText>
          </View>

          <View style={styles.divider} />

          <View style={styles.description}>
            <AppText style={styles.rowLabel}>Description</AppText>

            <AppText color={description?.trim() ? "primary" : "muted"}>
              {description?.trim() || "No description"}
            </AppText>
          </View>
        </AppCard>
      </View>
    </>
  );
}
