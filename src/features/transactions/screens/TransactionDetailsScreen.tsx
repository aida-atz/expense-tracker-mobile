import {
  AppBadge,
  AppButton,
  AppCard,
  AppConfirmDialog,
  AppEmptyState,
  AppIcon,
  AppIconButton,
  AppScreen,
  AppSkeleton,
  AppText,
} from "@/components/ui";
import { useTheme } from "@/shared/theme";
import { useToast } from "@/shared/toast";
import { formatCurrency } from "@/shared/utils";
import { useRouter } from "expo-router";
import Pencil from "lucide-react-native/icons/pencil";
import Trash2 from "lucide-react-native/icons/trash-2";
import X from "lucide-react-native/icons/x";
import { useMemo, useRef, useState } from "react";
import { View } from "react-native";
import type { TransactionDTO } from "../api";
import { useDeleteTransaction, useTransaction } from "../hooks";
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
  const { showToast } = useToast();

  const [isDeleteDialogVisible, setIsDeleteDialogVisible] = useState(false);

  const deleteLock = useRef(false);

  const {
    mutateAsync: deleteTransaction,
    isPending: isDeleting,
    isError: isDeleteError,
    reset: resetDelete,
  } = useDeleteTransaction();
  function handleClose() {
    if (router.canGoBack()) {
      router.back();

      return;
    }

    router.replace("/transactions");
  }
  function handleEdit() {
    router.push({
      pathname: "/transactions/[id]/edit",

      params: {
        id: transactionId,
      },
    });
  }
  function handleOpenDeleteDialog() {
    resetDelete();

    setIsDeleteDialogVisible(true);
  }
  function handleCancelDelete() {
    if (deleteLock.current || isDeleting) {
      return;
    }

    setIsDeleteDialogVisible(false);

    resetDelete();
  }
  async function handleDelete() {
    if (!transaction || deleteLock.current || isDeleting) {
      return;
    }

    deleteLock.current = true;

    try {
      await deleteTransaction(transaction.id);
    } catch {
      // React Query exposes the error through isDeleteError.
      return;
    } finally {
      deleteLock.current = false;
    }

    setIsDeleteDialogVisible(false);

    handleClose();

    showToast({
      variant: "success",
      title: "Transaction deleted",
      message: "Your transaction has been removed.",
    });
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
        <>
          <TransactionDetailsContent transaction={transaction} />

          <View style={styles.actions}>
            <AppButton
              fullWidth
              size="lg"
              disabled={isDeleting}
              onPress={handleEdit}
              leftIcon={({ color, size }) => (
                <AppIcon icon={Pencil} size={size} colorOverride={color} />
              )}
            >
              Edit Transaction
            </AppButton>

            <AppButton
              fullWidth
              size="lg"
              variant="ghost"
              disabled={isDeleting}
              onPress={handleOpenDeleteDialog}
              leftIcon={({ size }) => (
                <AppIcon icon={Trash2} size={size} color="error" />
              )}
            >
              <AppText variant="label" color="error">
                Delete Transaction
              </AppText>
            </AppButton>
          </View>
        </>
      ) : null}

      {isError && transaction && (
        <AppText color="error">Could not refresh transaction details.</AppText>
      )}
      {transaction && (
        <AppConfirmDialog
          visible={isDeleteDialogVisible}
          variant="destructive"
          icon={Trash2}
          title="Delete transaction?"
          description="Are you sure you want to delete this transaction? This action cannot be undone."
          confirmLabel="Delete"
          cancelLabel="Cancel"
          loading={isDeleting}
          loadingText="Deleting..."
          error={
            isDeleteError
              ? "Could not confirm deletion. Check your transactions before retrying."
              : undefined
          }
          onConfirm={() => void handleDelete()}
          onCancel={handleCancelDelete}
        >
          <View style={styles.deleteSummary}>
            <AppText style={styles.deleteSummaryTitle} numberOfLines={1}>
              {transaction.description?.trim() || transaction.category.name}
            </AppText>

            <AppText
              style={styles.deleteSummaryAmount}
              color={
                transaction.category.type === "INCOME" ? "income" : "expense"
              }
            >
              {transaction.category.type === "INCOME" ? "+" : "\u2212"}{" "}
              {formatCurrency(transaction.amount)}
            </AppText>
          </View>
        </AppConfirmDialog>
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
