import { StyleSheet } from "react-native";

import type { Theme } from "@/shared/theme";

import type { ToastVariant } from "./AppToast.types";

export function createAppToastStyles(theme: Theme, variant: ToastVariant) {
  const { colors, spacing, radius, shadows } = theme;

  const feedback = colors.feedback[variant];

  const shadow = shadows.md;

  return StyleSheet.create({
    container: {
      width: "100%",
      maxWidth: 480,

      flexDirection: "row",
      alignItems: "center",

      gap: spacing[3],

      paddingLeft: spacing[4],
      paddingRight: spacing[2],
      paddingVertical: spacing[3],

      borderRadius: radius.lg,

      backgroundColor: colors.surface.card,

      borderWidth: 1,
      borderColor: feedback.border,

      shadowColor: colors.overlay.backdrop,

      shadowOffset: {
        width: shadow.offsetX,
        height: shadow.offsetY,
      },

      shadowOpacity: shadow.opacity,
      shadowRadius: shadow.blurRadius,

      elevation: 4,
    },

    iconContainer: {
      width: spacing[10],
      height: spacing[10],

      borderRadius: radius.md,

      alignItems: "center",
      justifyContent: "center",

      backgroundColor: feedback.background,
    },

    content: {
      flex: 1,
      gap: spacing[1],
    },

    title: {
      ...theme.typography.label,

      color: colors.text.primary,
    },

    message: {
      ...theme.typography.bodySmall,

      color: colors.text.secondary,
    },
  });
}
