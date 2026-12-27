import { useMemo } from "react";

import { Pressable, View } from "react-native";

import { useTheme } from "@/shared/theme";

import { AppText } from "../AppText";

import type { AppSegmentedControlProps } from "./AppSegmentedControl.types";

import { createAppSegmentedControlStyles } from "./AppSegmentedControl.styles";

export function AppSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  disabled = false,
  accessibilityLabel,
  style,
}: AppSegmentedControlProps<T>) {
  const { theme } = useTheme();

  const styles = useMemo(() => createAppSegmentedControlStyles(theme), [theme]);

  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={accessibilityLabel}
      style={[styles.container, style]}
    >
      {options.map((option) => {
        const isSelected = option.value === value;

        const isDisabled = disabled || Boolean(option.disabled);

        return (
          <Pressable
            key={option.value}
            accessibilityRole="radio"
            accessibilityLabel={option.label}
            accessibilityState={{
              checked: isSelected,
              disabled: isDisabled,
            }}
            disabled={isDisabled}
            onPress={() => {
              if (!isSelected && !isDisabled) {
                onChange(option.value);
              }
            }}
            style={({ pressed }) => [
              styles.segment,

              isSelected && styles.selectedSegment,

              pressed && !isDisabled && styles.pressed,

              isDisabled && styles.disabled,
            ]}
          >
            <AppText
              variant="label"
              style={[styles.label, isSelected && styles.selectedLabel]}
            >
              {option.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
