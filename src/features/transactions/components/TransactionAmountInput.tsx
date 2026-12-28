import { useMemo, useRef, type ComponentRef } from "react";

import { Pressable, TextInput, View } from "react-native";

import { AppText } from "@/components/ui";

import { useTheme } from "@/shared/theme";

import type { CategoryType } from "@/features/categories";

import { createTransactionAmountInputStyles } from "./TransactionAmountInput.styles";

export type TransactionAmountInputProps = {
  value: string;

  type: CategoryType;

  onChange: (value: string) => void;

  onBlur?: () => void;

  error?: string;

  disabled?: boolean;
};

const AMOUNT_PATTERN = /^\d{0,10}([.,]\d{0,2})?$/;

export function TransactionAmountInput({
  value,
  type,
  onChange,
  onBlur,
  error,
  disabled = false,
}: TransactionAmountInputProps) {
  const { theme } = useTheme();

  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

  const styles = useMemo(
    () => createTransactionAmountInputStyles(theme),
    [theme],
  );

  const title =
    type === "EXPENSE"
      ? "How much did you spend?"
      : "How much did you receive?";

  function handleChangeText(text: string) {
    if (!AMOUNT_PATTERN.test(text)) {
      return;
    }

    onChange(text);
  }

  return (
    <View style={[styles.container, disabled && styles.disabled]}>
      <AppText style={styles.title}>{title}</AppText>

      <Pressable
        accessible={false}
        disabled={disabled}
        onPress={() => inputRef.current?.focus()}
        style={styles.amountContainer}
      >
        <AppText style={styles.currencySymbol}>€</AppText>

        <TextInput
          ref={inputRef}
          value={value}
          onChangeText={handleChangeText}
          onBlur={onBlur}
          editable={!disabled}
          keyboardType="decimal-pad"
          inputMode="decimal"
          placeholder="0.00"
          placeholderTextColor={theme.colors.text.muted}
          selectionColor={theme.colors.brand.primary}
          accessibilityLabel={`${title} Amount in euros`}
          accessibilityState={{ disabled }}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="done"
          underlineColorAndroid="transparent"
          style={[
            styles.input,
            {
              width: Math.max(96, Math.max(value.length, 4) * 24),
            },
            value.length > 9
              ? theme.typography.h2
              : value.length > 7
                ? theme.typography.h1
                : undefined,
          ]}
        />
      </Pressable>

      <AppText style={styles.currencyLabel}>EUR · Euro</AppText>

      {error && (
        <AppText style={styles.error} accessibilityLiveRegion="polite">
          {error}
        </AppText>
      )}
    </View>
  );
}
