import { Pressable, View } from "react-native";

import {
  AppButton,
  AppEmptyState,
  AppSkeleton,
  AppText,
} from "@/components/ui";
import { TransactionItem } from "@/features/transactions/components/TransactionItem";
import { styles } from "./RecentActivity.styles";

import type { TransactionDTO } from "@/features/transactions/api";

export type RecentActivityProps = {
  transactions: TransactionDTO[];
  isPending: boolean;
  isError: boolean;
  isFetching: boolean;
  onRetry: () => void;
  onViewAll: () => void;
  onAddTransaction: () => void;
};

function RecentActivitySkeleton() {
  return (
    <View
      style={styles.list}
      accessible
      accessibilityLabel="Loading recent transactions"
      accessibilityState={{ busy: true }}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <View key={index} style={styles.skeletonRow}>
          <AppSkeleton
            variant="rectangle"
            width={42}
            height={42}
            style={styles.skeletonIcon}
          />

          <View style={styles.skeletonInformation}>
            <AppSkeleton variant="text" width="60%" height={14} />

            <AppSkeleton variant="text" width="40%" height={11} />
          </View>

          <AppSkeleton variant="text" width={72} height={14} />
        </View>
      ))}
    </View>
  );
}

export function RecentActivity({
  transactions,
  isPending,
  isError,
  isFetching,
  onRetry,
  onViewAll,
  onAddTransaction,
}: RecentActivityProps) {
  const hasTransactions = transactions.length > 0;

  function renderContent() {
    if (isPending) {
      return <RecentActivitySkeleton />;
    }

    if (isError && !hasTransactions) {
      return (
        <AppEmptyState
          variant="error"
          size="sm"
          title="Unable to load transactions"
          description="Check your connection and try again."
          action={{
            label: "Try again",
            onPress: onRetry,
            loading: isFetching,
            disabled: isFetching,
          }}
        />
      );
    }

    if (!hasTransactions) {
      return (
        <AppEmptyState
          size="sm"
          title="No transactions yet"
          description="Add your first transaction to start tracking your money."
          action={{
            label: "Add transaction",
            onPress: onAddTransaction,
          }}
        />
      );
    }

    return (
      <View style={styles.list}>
        {transactions.map((transaction) => (
          <TransactionItem key={transaction.id} transaction={transaction} />
        ))}

        {isError && (
          <View style={styles.refreshError}>
            <AppText color="error">Could not refresh transactions.</AppText>

            <AppButton
              variant="outline"
              disabled={isFetching}
              onPress={onRetry}
            >
              Try again
            </AppButton>
          </View>
        )}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <AppText accessibilityRole="header" style={styles.title}>
          Recent activity
        </AppText>

        {hasTransactions && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="View all transactions"
            onPress={onViewAll}
            style={({ pressed }) => [
              styles.viewAllButton,
              pressed && styles.pressed,
            ]}
          >
            <AppText color="income" style={styles.viewAllText}>
              View all
            </AppText>
          </Pressable>
        )}
      </View>

      {renderContent()}
    </View>
  );
}
