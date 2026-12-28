import {
  AppButton,
  AppEmptyState,
  AppScreen,
  AppSkeleton,
  AppText,
} from "@/components/ui";
import { useDebounce } from "@/shared/hooks";
import { useTheme } from "@/shared/theme";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { ActivityIndicator, SectionList, View } from "react-native";
import type { TransactionDTO } from "../../api";
import { MonthlySummaryCard } from "../../components/MonthlySummaryCard";
import { TransactionFilters } from "../../components/TransactionFilters";
import { TransactionItem } from "../../components/TransactionItem";
import { TransactionSectionHeader } from "../../components/TransactionSectionHeader";
import { TransactionSkeleton } from "../../components/TransactionSkeleton";
import { useInfiniteTransactions, useMonthlyReport } from "../../hooks";
import type { TransactionFilter } from "../../types/filters.types";
import {
  groupTransactionsByDate,
  type TransactionSection,
} from "../../utils/groupTransactionsByDate";
import { styles } from "./TransactionsScreen.styles";

function ItemSeparator() {
  return <View style={styles.separator} />;
}

function TransactionsHeader() {
  return (
    <View style={styles.header}>
      <AppText accessibilityRole="header" style={styles.title}>
        Activity
      </AppText>

      <AppText color="secondary" style={styles.subtitle}>
        Every detail, in one place.
      </AppText>
    </View>
  );
}

export function TransactionsScreen() {
  const router = useRouter();

  const { theme } = useTheme();
  const [search, setSearch] = useState("");

  const [selectedType, setSelectedType] = useState<TransactionFilter>("ALL");
  const now = new Date();

  const currentYear = now.getFullYear();

  const currentMonth = now.getMonth() + 1;

  const isJanuary = currentMonth === 1;

  const currentReport = useMonthlyReport(currentYear);

  const previousReport = useMonthlyReport(currentYear - 1, isJanuary);
  const currentMonthData = currentReport.data?.months.find(
    (item) => item.month === currentMonth,
  );

  const previousMonthData = isJanuary
    ? previousReport.data?.months.find((item) => item.month === 12)
    : currentReport.data?.months.find(
        (item) => item.month === currentMonth - 1,
      );

  const summaryType = selectedType === "INCOME" ? "INCOME" : "EXPENSE";

  const currentAmount =
    summaryType === "INCOME"
      ? currentMonthData?.income
      : currentMonthData?.expense;

  const previousAmount =
    summaryType === "INCOME"
      ? previousMonthData?.income
      : previousMonthData?.expense;
  const debouncedSearch = useDebounce(search.trim(), 400);

  const activeSearch = search.trim() ? debouncedSearch : "";

  const hasFilters = selectedType !== "ALL" || activeSearch.length > 0;
  const {
    data,
    isPending,
    isError,
    isFetching,
    isRefetching,
    isFetchingNextPage,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useInfiniteTransactions({
    limit: 20,

    sortBy: "createdAt",

    sortOrder: "desc",

    ...(activeSearch && {
      search: activeSearch,
    }),

    ...(selectedType !== "ALL" && {
      type: selectedType,
    }),
  });

  const sections = useMemo(() => {
    const transactions = data?.pages.flatMap((page) => page.transactions) ?? [];

    return groupTransactionsByDate(transactions);
  }, [data]);

  function handleLoadMore() {
    if (!hasNextPage || isFetching || isFetchNextPageError) {
      return;
    }

    void fetchNextPage();
  }

  async function handleRefresh() {
    if (
      isFetching ||
      currentReport.isFetching ||
      (isJanuary && previousReport.isFetching)
    ) {
      return;
    }

    await Promise.all([
      refetch(),

      currentReport.refetch(),

      ...(isJanuary ? [previousReport.refetch()] : []),
    ]);
  }

  function handleAddTransaction() {
    router.push("/transactions/create");
  }

  function renderEmpty() {
    if (isPending) {
      return (
        <View style={styles.skeletonContainer}>
          {Array.from({ length: 5 }, (_, index) => (
            <TransactionSkeleton key={index} />
          ))}
        </View>
      );
    }

    if (isError) {
      return (
        <View style={styles.emptyContainer}>
          <AppEmptyState
            variant="error"
            title="Unable to load transactions"
            description="Check your connection and try again."
            action={{
              label: "Try again",
              onPress: handleRefresh,
              disabled: isFetching,
              loading: isFetching,
            }}
          />
        </View>
      );
    }
    if (hasFilters) {
      return (
        <View style={styles.emptyContainer}>
          <AppEmptyState
            variant="search"
            title="No transactions found"
            description="Try a different search or change your filters."
            action={{
              label: "Clear filters",

              onPress: () => {
                setSearch("");
                setSelectedType("ALL");
              },
            }}
          />
        </View>
      );
    }

    return (
      <View style={styles.emptyContainer}>
        <AppEmptyState
          title="No transactions yet"
          description="Add your first transaction to start tracking your finances."
          action={{
            label: "Add transaction",
            onPress: handleAddTransaction,
          }}
        />
      </View>
    );
  }

  function renderFooter() {
    if (isFetchingNextPage) {
      return (
        <View style={styles.footer}>
          <ActivityIndicator color={theme.colors.brand.primary} />
        </View>
      );
    }

    if (isFetchNextPageError) {
      return (
        <View style={styles.footer}>
          <AppText color="error" align="center">
            Could not load more transactions.
          </AppText>

          <AppButton
            variant="outline"
            disabled={isFetching}
            onPress={() => void fetchNextPage()}
          >
            Try again
          </AppButton>
        </View>
      );
    }

    if (isError && sections.length > 0) {
      return (
        <View style={styles.footer}>
          <AppText color="error" align="center">
            Could not refresh transactions.
          </AppText>

          <AppButton
            variant="outline"
            disabled={isFetching}
            onPress={handleRefresh}
          >
            Try again
          </AppButton>
        </View>
      );
    }

    return undefined;
  }

  return (
    <AppScreen padding="lg">
      <SectionList<TransactionDTO, TransactionSection>
        style={styles.list}
        contentContainerStyle={styles.content}
        sections={sections}
        keyboardShouldPersistTaps="handled"
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TransactionItem transaction={item} showDate={false} />
        )}
        renderSectionHeader={({ section }) => (
          <TransactionSectionHeader
            title={section.title}
            dateLabel={section.dateLabel}
          />
        )}
        ListHeaderComponent={
          <View>
            <TransactionsHeader />

            <TransactionFilters
              search={search}
              selectedType={selectedType}
              onSearchChange={setSearch}
              onTypeChange={setSelectedType}
            />

            <View style={{ marginTop: 4 }}>
              {currentReport.isPending ||
              (isJanuary && previousReport.isPending) ? (
                <AppSkeleton
                  variant="rectangle"
                  width="100%"
                  height={113}
                  radius="2xl"
                />
              ) : currentAmount !== undefined ? (
                <MonthlySummaryCard
                  year={currentYear}
                  month={currentMonth}
                  type={summaryType}
                  amount={currentAmount}
                  previousAmount={previousAmount}
                />
              ) : (
                <AppEmptyState
                  variant="error"
                  size="sm"
                  title="Unable to load monthly summary"
                  action={{
                    label: "Try again",
                    onPress: () => void currentReport.refetch(),
                    loading: currentReport.isFetching,
                  }}
                />
              )}
            </View>
          </View>
        }
        ItemSeparatorComponent={ItemSeparator}
        ListEmptyComponent={renderEmpty()}
        ListFooterComponent={renderFooter()}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.4}
        refreshing={
          isRefetching ||
          currentReport.isRefetching ||
          (isJanuary && previousReport.isRefetching)
        }
        onRefresh={handleRefresh}
        stickySectionHeadersEnabled={false}
        showsVerticalScrollIndicator={false}
        initialNumToRender={12}
      />
    </AppScreen>
  );
}
