import { useState } from "react";

import { ActivityIndicator } from "react-native";

import { useRouter } from "expo-router";

import { AppButton, AppEmptyState, AppScreen, AppText } from "@/components/ui";

import { useTheme } from "@/shared/theme";

import { useToast } from "@/shared/toast";

import { useTransaction, useUpdateTransaction } from "../hooks";

import { TransactionForm } from "../components/TransactionForm";

import {
  toUpdateTransactionRequest,
  type TransactionFormValues,
  type ValidatedTransaction,
} from "../schemas/transaction.schema";

import type { TransactionDTO } from "../api";

type EditTransactionScreenProps = {
  transactionId: string;
};

export function EditTransactionScreen({
  transactionId,
}: EditTransactionScreenProps) {
  const router = useRouter();

  const { theme } = useTheme();

  const {
    data: transaction,
    isPending,
    isFetching,
    refetch,
  } = useTransaction(transactionId);

  function handleCancel() {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace({
      pathname: "/transactions/[id]",
      params: {
        id: transactionId,
      },
    });
  }

  if (isPending) {
    return (
      <AppScreen padding="lg" gap={4}>
        <ActivityIndicator size="large" color={theme.colors.brand.primary} />

        <AppText color="secondary">Loading transaction...</AppText>

        <AppButton variant="outline" onPress={handleCancel}>
          Cancel
        </AppButton>
      </AppScreen>
    );
  }

  if (!transaction) {
    return (
      <AppScreen padding="lg" gap={4}>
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

        <AppButton variant="outline" onPress={handleCancel}>
          Cancel
        </AppButton>
      </AppScreen>
    );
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
      <AppText variant="h1">Edit Transaction</AppText>

      <EditTransactionContent
        key={transaction.id}
        transaction={transaction}
        onClose={handleCancel}
      />
    </AppScreen>
  );
}

type EditTransactionContentProps = {
  transaction: TransactionDTO;
  onClose: () => void;
};

function EditTransactionContent({
  transaction,
  onClose,
}: EditTransactionContentProps) {
  const { showToast } = useToast();

  const { mutateAsync } = useUpdateTransaction();

  const [original] = useState(transaction);

  const initialValues: TransactionFormValues = {
    type: original.category.type,

    amount: original.amount,

    categoryId: original.categoryId,

    description: original.description ?? "",
  };

  async function handleUpdate(values: ValidatedTransaction) {
    const changes = toUpdateTransactionRequest(original, values);

    if (Object.keys(changes).length === 0) {
      showToast({
        variant: "info",
        title: "No changes detected",
      });

      return;
    }

    await mutateAsync({
      id: original.id,
      changes,
    });

    onClose();

    showToast({
      variant: "success",
      title: "Transaction updated",
      message: "Your changes have been saved.",
    });
  }

  return (
    <TransactionForm
      mode="edit"
      initialValues={initialValues}
      initialCategory={original.category}
      onSubmit={handleUpdate}
      onCancel={onClose}
      submitLabel="Save Changes"
    />
  );
}
