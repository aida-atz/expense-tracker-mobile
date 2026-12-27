import { useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { useRouter } from "expo-router";
import {
  AppButton,
  AppEmptyState,
  AppScreen,
  AppSegmentedControl,
  AppText,
} from "@/components/ui";
import { useCategories, type CategoryType } from "@/features/categories";
import { useTheme } from "@/shared/theme";
import { TransactionAmountInput } from "../components/TransactionAmountInput";
import { TransactionCategorySelector } from "../components/TransactionCategorySelector";

const TRANSACTION_TYPE_OPTIONS = [
  { label: "Expense", value: "EXPENSE" },
  { label: "Income", value: "INCOME" },
] as const;

export function CreateTransactionScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const [type, setType] = useState<CategoryType>("EXPENSE");
  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const { data: categories = [], isPending, isError, isFetching, refetch } =
    useCategories({ type });

  const options = categories.filter(
    (category) => category.type === type && !category.isArchived,
  );

  function handleTypeChange(nextType: CategoryType) {
    if (type === nextType) return;
    setType(nextType);
    setCategoryId(null);
  }

  function handleCancel() {
    if (router.canGoBack()) router.back();
    else router.replace("/dashboard");
  }

  return (
    <AppScreen
      scrollable
      keyboardAvoiding
      padding="lg"
      gap={5}
      scrollViewProps={{
        keyboardShouldPersistTaps: "handled",
        showsVerticalScrollIndicator: false,
      }}
    >
      <AppText variant="h1">Add Transaction</AppText>
      <AppSegmentedControl<CategoryType>
        options={TRANSACTION_TYPE_OPTIONS}
        value={type}
        onChange={handleTypeChange}
        accessibilityLabel="Transaction type"
      />
      <TransactionAmountInput type={type} value={amount} onChange={setAmount} />

      <View style={{ gap: theme.spacing[4] }}>
        <AppText variant="h2">Category</AppText>
        {isPending ? (
          <ActivityIndicator color={theme.colors.brand.primary} />
        ) : isError && options.length === 0 ? (
          <AppEmptyState
            variant="error"
            size="sm"
            title="Unable to load categories"
            description="Check your connection and try again."
            action={{
              label: "Try again",
              onPress: () => void refetch(),
              loading: isFetching,
              disabled: isFetching,
            }}
          />
        ) : options.length === 0 ? (
          <AppEmptyState
            size="sm"
            title="No categories available"
            description="There are no categories for this transaction type."
          />
        ) : (
          <TransactionCategorySelector
            categories={options}
            value={categoryId}
            onChange={setCategoryId}
            error={isError ? "Could not refresh categories." : undefined}
          />
        )}
      </View>

      <AppButton variant="outline" onPress={handleCancel}>
        Cancel
      </AppButton>
    </AppScreen>
  );
}
