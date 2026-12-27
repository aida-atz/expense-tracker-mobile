import { useMemo } from "react";

import { Pressable } from "react-native";

import { useTheme } from "@/shared/theme";

import { AppText } from "../AppText";

import type { AppChipProps } from "./AppChip.types";

import { createAppChipStyles } from "./AppChip.styles";

export function AppChip({
  label,
  selected = false,
  disabled = false,
  accessibilityLabel,
  accessibilityState,
  ...rest
}: AppChipProps) {
  const { theme } = useTheme();

  const styles = useMemo(() => createAppChipStyles(theme), [theme]);

  return (
    <Pressable
      {...rest}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{
        ...accessibilityState,
        selected,
        disabled: Boolean(disabled),
      }}
      hitSlop={5}
      style={({ pressed }) => [
        styles.container,

        selected && styles.selected,

        pressed && !disabled && styles.pressed,

        disabled && styles.disabled,
      ]}
    >
      <AppText style={[styles.label, selected && styles.selectedLabel]}>
        {label}
      </AppText>
    </Pressable>
  );
}
