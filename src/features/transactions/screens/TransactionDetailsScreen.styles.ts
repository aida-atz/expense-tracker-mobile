import { StyleSheet } from "react-native";

import type { Theme } from "@/shared/theme";

export function createTransactionDetailsStyles(theme: Theme) {
  const { spacing, radius, typography, colors } = theme;

  return StyleSheet.create({
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",

      gap: spacing[3],
    },

    headerTitle: {
      flex: 1,

      ...typography.h2,
    },

    overview: {
      alignItems: "center",

      paddingVertical: spacing[6],

      gap: spacing[3],
    },

    iconContainer: {
      width: spacing[20],
      height: spacing[20],

      borderRadius: radius["2xl"],

      alignItems: "center",
      justifyContent: "center",
    },

    categoryName: {
      ...typography.bodyLarge,

      color: colors.text.secondary,
    },

    amount: {
      ...typography.display,

      textAlign: "center",

      fontVariant: ["tabular-nums"],
    },

    section: {
      gap: spacing[3],
    },

    row: {
      flexDirection: "row",

      alignItems: "center",
      justifyContent: "space-between",

      gap: spacing[4],

      paddingVertical: spacing[2],
    },

    rowLabel: {
      ...typography.bodySmall,

      color: colors.text.secondary,
    },

    rowValue: {
      ...typography.label,

      color: colors.text.primary,

      textAlign: "right",

      flexShrink: 1,
    },

    divider: {
      height: StyleSheet.hairlineWidth,

      backgroundColor: colors.border.default,
    },

    description: {
      gap: spacing[2],

      paddingVertical: spacing[2],
    },

    center: {
      flex: 1,

      alignItems: "center",
      justifyContent: "center",

      gap: spacing[4],
    },
    actions: {
      gap: spacing[3],
    },

    deleteSummary: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: spacing[3],
      padding: spacing[4],
      borderRadius: radius.md,
      backgroundColor: colors.surface.subtle,
    },

    deleteSummaryTitle: {
      ...typography.label,
      color: colors.text.primary,
      flex: 1,
    },

    deleteSummaryAmount: {
      ...typography.label,
      fontVariant: ["tabular-nums"],
      flexShrink: 1,
    },
  });
}
