import { useMemo } from "react";
import { Pressable, StyleSheet, type PressableProps } from "react-native";
import { useTheme, type Theme } from "@/shared/theme";
import { AppText } from "./AppText";

export type AppChipProps = Omit<PressableProps, "children" | "style"> & {
  label: string;

  selected?: boolean;
};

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

function createAppChipStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      minHeight: 34,
      minWidth: 70,

      paddingHorizontal: theme.spacing[5],
      paddingVertical: theme.spacing[2],

      borderRadius: theme.radius.full,

      justifyContent: "center",
      alignItems: "center",

      backgroundColor: theme.colors.surface.card,
    },

    selected: {
      backgroundColor: theme.colors.action.selected,
    },

    label: {
      fontSize: 12,
      lineHeight: 16,
      fontWeight: "600",

      color: theme.colors.text.secondary,
    },

    selectedLabel: {
      color: theme.colors.action.onSelected,
    },

    pressed: {
      opacity: 0.75,
    },

    disabled: {
      opacity: 0.45,
    },
  });
}
