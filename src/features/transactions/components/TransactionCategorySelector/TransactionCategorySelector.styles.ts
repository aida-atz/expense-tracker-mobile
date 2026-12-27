import { StyleSheet } from "react-native";
import type { Theme } from "@/shared/theme";

export function createSelectorStyles(theme: Theme) {
  return StyleSheet.create({
    container: { gap: theme.spacing[2] },
    grid: {
      flexDirection: "row",
      flexWrap: "wrap",
      rowGap: theme.spacing[4],
    },
    option: {
      alignItems: "center",
      gap: theme.spacing[2],
      paddingHorizontal: theme.spacing[1],
      paddingVertical: theme.spacing[1],
    },
    icon: {
      width: theme.spacing[12],
      height: theme.spacing[12],
      borderRadius: theme.radius.lg,
      borderWidth: 2,
      borderColor: "transparent",
      alignItems: "center",
      justifyContent: "center",
    },
    selected: { borderColor: theme.colors.border.focus },
    label: {
      ...theme.typography.caption,
      textAlign: "center",
      color: theme.colors.text.secondary,
      width: "100%",
    },
    selectedLabel: {
      color: theme.colors.text.primary,
      fontFamily: theme.typography.h2.fontFamily,
    },
    pressed: { opacity: 0.72 },
    disabled: { opacity: 0.5 },
  });
}
