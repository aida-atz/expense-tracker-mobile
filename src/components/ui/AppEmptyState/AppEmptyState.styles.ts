import type { Theme, TypographyVariant } from "@/shared/theme";
import { StyleSheet } from "react-native";
import type { EmptyStateSize } from "./AppEmptyState.types";
import { EmptyStateVariant } from "./AppEmptyState.types";
type EmptyStateSizeConfig = {
  iconContainerSize: number;
  iconSize: number;
  iconRadius: number;
  padding: number;
  gap: number;
  titleTypography: TypographyVariant;
  descriptionTypography: TypographyVariant;
};

export function getEmptyStateSizes(theme: Theme) {
  return {
    sm: {
      iconContainerSize: 48,
      iconSize: theme.icons.size.lg,
      iconRadius: theme.radius.md,
      padding: theme.spacing[4],
      gap: theme.spacing[3],
      titleTypography: "bodyLarge",
      descriptionTypography: "bodySmall",
    },

    md: {
      iconContainerSize: 72,
      iconSize: theme.icons.size.xl,
      iconRadius: theme.radius.xl,
      padding: theme.spacing[6],
      gap: theme.spacing[4],
      titleTypography: "h3",
      descriptionTypography: "body",
    },

    lg: {
      iconContainerSize: 96,
      iconSize: theme.icons.size["2xl"],
      iconRadius: theme.radius["2xl"],
      padding: theme.spacing[8],
      gap: theme.spacing[6],
      titleTypography: "h2",
      descriptionTypography: "body",
    },
  } as const satisfies Record<EmptyStateSize, EmptyStateSizeConfig>;
}
type EmptyStateVariantConfig = {
  iconBackground: string;
  iconColor: string;
};

export function getEmptyStateVariants(theme: Theme) {
  const { colors } = theme;

  return {
    default: {
      iconBackground: colors.surface.subtle,
      iconColor: colors.brand.primary,
    },

    search: {
      iconBackground: colors.feedback.info.background,
      iconColor: colors.feedback.info.foreground,
    },

    error: {
      iconBackground: colors.feedback.error.background,
      iconColor: colors.feedback.error.foreground,
    },

    success: {
      iconBackground: colors.feedback.success.background,
      iconColor: colors.feedback.success.foreground,
    },
  } as const satisfies Record<EmptyStateVariant, EmptyStateVariantConfig>;
}
export function createEmptyStateStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
    },

    iconContainer: {
      alignItems: "center",
      justifyContent: "center",
    },

    content: {
      width: "100%",
      maxWidth: 360,
      alignItems: "center",
      gap: theme.spacing[2],
    },

    actions: {
      width: "100%",
      maxWidth: 320,
      gap: theme.spacing[3],
    },
  });
}
