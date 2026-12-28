import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useRef } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { ActivityIndicator, Keyboard, StyleSheet, View } from "react-native";

import {
  AppButton,
  AppEmptyState,
  AppInput,
  AppSegmentedControl,
  AppText,
} from "@/components/ui";
import { useCategories, type CategoryType } from "@/features/categories";
import { ApiError } from "@/shared/api";
import { useTheme, type Theme } from "@/shared/theme";
import {
  transactionDefaults,
  transactionSchema,
  type TransactionFormValues,
  type ValidatedTransaction,
} from "../schemas/transaction.schema";
import { TransactionAmountInput } from "./TransactionAmountInput";
import { TransactionCategorySelector } from "./TransactionCategorySelector";
import type { TransactionCategoryDTO } from "../api";

export type TransactionFormProps = {
  initialValues?: TransactionFormValues;
  initialCategory?: TransactionCategoryDTO;
  onSubmit: (values: ValidatedTransaction) => Promise<void>;
  onCancel: () => void;
  submitLabel?: string;
  mode?: "create" | "edit";
};

const TYPES = [
  { label: "Expense", value: "EXPENSE" },
  { label: "Income", value: "INCOME" },
] as const;

function saveErrorMessage(error: unknown) {
  if (error instanceof ApiError) {
    switch (error.status) {
      case 400:
      case 422:
        return "Check the amount, category and description, then try again.";
      case 401:
        return "Your session has expired. Sign in again.";
      case 403:
      case 404:
        return "This category may be unavailable. Choose another category.";
      case 429:
        return "Too many requests. Please try again later.";
    }
  }
  return "Could not confirm the save. Check your transactions before retrying.";
}

export function TransactionForm({
  initialValues = transactionDefaults,
  initialCategory,
  onSubmit,
  onCancel,
  submitLabel,
  mode = "create",
}: TransactionFormProps) {
  const { theme } = useTheme();
  const styles = useMemo(() => createTransactionFormStyles(theme), [theme]);
  const submitting = useRef(false);
  const {
    control,
    handleSubmit,
    setValue,
    setError,
    clearErrors,
    formState: { isSubmitting, isDirty, errors },
  } = useForm<TransactionFormValues, unknown, ValidatedTransaction>({
    defaultValues: initialValues,
    resolver: zodResolver(transactionSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    shouldFocusError: false,
  });

  const type = useWatch({ control, name: "type" });
  const query = useCategories({ type });
  const activeCategories = (query.data ?? []).filter(
    (item) => item.type === type && !item.isArchived,
  );

  const shouldIncludeInitialCategory =
    mode === "edit" &&
    initialCategory !== undefined &&
    initialCategory.type === type &&
    !activeCategories.some((item) => item.id === initialCategory.id);

  const options =
    shouldIncludeInitialCategory && initialCategory
      ? [initialCategory, ...activeCategories]
      : activeCategories;
  const isEditMode = mode === "edit";

  const isSubmitDisabled =
    isSubmitting ||
    query.isPending ||
    options.length === 0 ||
    (isEditMode && !isDirty);
  async function submit(values: ValidatedTransaction) {
    Keyboard.dismiss();
    if (
      !options.some(
        (item) => item.id === values.categoryId && item.type === values.type,
      )
    ) {
      setError("categoryId", {
        type: "validate",
        message: "Select an available category.",
      });
      return;
    }
    try {
      await onSubmit(values);
    } catch (error) {
      setError("root.server", {
        type: "server",
        message: saveErrorMessage(error),
      });
    }
  }

  async function pressSave() {
    if (submitting.current || isSubmitDisabled) {
      return;
    }

    submitting.current = true;

    try {
      await handleSubmit(submit)();
    } finally {
      submitting.current = false;
    }
  }

  return (
    <View style={styles.form}>
      <Controller
        control={control}
        name="type"
        render={({ field }) => (
          <AppSegmentedControl<CategoryType>
            options={TYPES}
            value={field.value}
            accessibilityLabel="Transaction type"
            disabled={isSubmitting}
            onChange={(next) => {
              if (next === field.value) return;
              field.onChange(next);
              setValue("categoryId", null, { shouldDirty: true });
              clearErrors("categoryId");
            }}
          />
        )}
      />

      <Controller
        control={control}
        name="amount"
        render={({ field, fieldState }) => (
          <TransactionAmountInput
            type={type}
            value={field.value}
            onChange={field.onChange}
            onBlur={field.onBlur}
            disabled={isSubmitting}
            error={fieldState.error?.message}
          />
        )}
      />

      <View style={styles.categories}>
        <AppText variant="h2">Category</AppText>
        {query.isPending ? (
          <ActivityIndicator color={theme.colors.brand.primary} />
        ) : query.isError && !options.length ? (
          <AppEmptyState
            variant="error"
            size="sm"
            title="Unable to load categories"
            description="Check your connection and try again."
            action={{
              label: "Try again",
              onPress: () => void query.refetch(),
              loading: query.isFetching,
              disabled: query.isFetching,
            }}
          />
        ) : !options.length ? (
          <AppEmptyState
            size="sm"
            title="No categories available"
            description="There are no active categories for this transaction type."
          />
        ) : (
          <Controller
            control={control}
            name="categoryId"
            render={({ field, fieldState }) => (
              <TransactionCategorySelector
                categories={options}
                value={field.value}
                onChange={field.onChange}
                disabled={isSubmitting}
                error={
                  fieldState.error?.message ??
                  (query.isError ? "Could not refresh categories." : undefined)
                }
              />
            )}
          />
        )}
      </View>

      <Controller
        control={control}
        name="description"
        render={({ field, fieldState }) => (
          <AppInput
            label="Description (optional)"
            placeholder="Add a note"
            multiline
            maxLength={500}
            style={styles.notes}
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            helperText={`${field.value.length}/500`}
            error={fieldState.error?.message}
            disabled={isSubmitting}
          />
        )}
      />

      <View style={styles.actions}>
        {errors.root?.server?.message ? (
          <AppText color="error" accessibilityLiveRegion="polite">
            {errors.root.server.message}
          </AppText>
        ) : null}
        <AppButton
          fullWidth
          size="lg"
          loading={isSubmitting}
          loadingText={isEditMode ? "Updating..." : "Saving..."}
          disabled={isSubmitDisabled}
          onPress={() => void pressSave()}
        >
          {submitLabel ?? (type === "INCOME" ? "Save Income" : "Save Expense")}
        </AppButton>
        <AppButton variant="outline" disabled={isSubmitting} onPress={onCancel}>
          Cancel
        </AppButton>
      </View>
    </View>
  );
}

function createTransactionFormStyles(theme: Theme) {
  return StyleSheet.create({
    form: { gap: theme.spacing[5] },
    categories: { gap: theme.spacing[4] },
    actions: { gap: theme.spacing[3] },
    notes: {
      minHeight: theme.spacing[20],
      textAlignVertical: "top",
    },
  });
}
