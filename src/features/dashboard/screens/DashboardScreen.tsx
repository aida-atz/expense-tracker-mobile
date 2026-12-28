import { useState } from "react";

import {
  ActivityIndicator,
  Platform,
  Pressable,
  RefreshControl,
  StyleSheet,
  View,
} from "react-native";

import { useRouter } from "expo-router";

import { useTheme } from "@/shared/theme";

import { AppButton, AppScreen, AppText } from "@/components/ui";

import { useTransactions } from "@/features/transactions/hooks";

import { BalanceCard } from "../components/BalanceCard";
import { DashboardHeader } from "../components/DashboardHeader";
import { RecentActivity } from "../components/RecentActivity";

import { useDashboardSummary } from "../hooks";

export function DashboardScreen() {
  const router = useRouter();

  const { theme } = useTheme();

  const [isRefreshing, setIsRefreshing] = useState(false);

  const summaryQuery = useDashboardSummary();

  const transactionsQuery = useTransactions({
    page: 1,
    limit: 5,
    sortBy: "createdAt",
    sortOrder: "desc",
  });

  const summary = summaryQuery.data;

  const transactions = transactionsQuery.data?.transactions ?? [];
  async function handleRefresh() {
    if (isRefreshing) {
      return;
    }

    setIsRefreshing(true);

    try {
      await Promise.all([summaryQuery.refetch(), transactionsQuery.refetch()]);
    } finally {
      setIsRefreshing(false);
    }
  }

  function handleViewAll() {
    router.navigate("/transactions");
  }

  function handleAddTransaction() {
    router.push("/transactions/create");
  }

  if (summaryQuery.isPending) {
    return (
      <AppScreen padding="lg">
        <View style={styles.center}>
          <ActivityIndicator size="large" color={theme.colors.brand.primary} />

          <AppText color="secondary">Loading your financial summary...</AppText>
        </View>
      </AppScreen>
    );
  }

  if (summaryQuery.isError && !summary) {
    return (
      <AppScreen padding="lg">
        <View style={styles.center}>
          <AppText variant="h2">Unable to load dashboard</AppText>

          <AppText color="secondary" align="center">
            Please check your connection and try again.
          </AppText>

          <AppButton
            disabled={summaryQuery.isFetching}
            onPress={() => void summaryQuery.refetch()}
          >
            Try again
          </AppButton>
        </View>
      </AppScreen>
    );
  }

  if (!summary) {
    return null;
  }

  return (
    <AppScreen
      scrollable
      padding="lg"
      contentStyle={styles.content}
      scrollViewProps={{
        showsVerticalScrollIndicator: false,

        refreshControl:
          Platform.OS !== "web" ? (
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={() => void handleRefresh()}
              tintColor={theme.colors.brand.primary}
              colors={[theme.colors.brand.primary]}
            />
          ) : undefined,
      }}
    >
      <DashboardHeader />

      <BalanceCard
        balance={summary.balance}
        totalIncome={summary.totalIncome}
        totalExpense={summary.totalExpense}
      />

      {summaryQuery.isError && (
        <AppText color="error">Could not refresh your balance.</AppText>
      )}

      <RecentActivity
        transactions={transactions}
        isPending={transactionsQuery.isPending}
        isError={transactionsQuery.isError}
        isFetching={transactionsQuery.isFetching}
        onRetry={() => void transactionsQuery.refetch()}
        onViewAll={handleViewAll}
        onAddTransaction={handleAddTransaction}
      />

      {Platform.OS === "web" && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Refresh dashboard"
          disabled={isRefreshing}
          onPress={() => void handleRefresh()}
          style={styles.webRefresh}
        >
          <AppText color="secondary">
            {isRefreshing ? "Refreshing..." : "Refresh"}
          </AppText>
        </Pressable>
      )}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 20,
    paddingBottom: 32,
  },

  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },

  webRefresh: {
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
});
