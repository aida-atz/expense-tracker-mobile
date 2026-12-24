import type { Theme } from "@/shared/theme";
import { colors as primitiveColors } from "@/shared/theme/tokens/colors";
import { StyleSheet } from "react-native";
import type {
  AvatarSize,
  AvatarStatus,
  AvatarVariant,
} from "./AppAvatar.types";

type AvatarSizeConfig = {
  dimension: number;
  iconSize: number;
  fontSize: number;
  lineHeight: number;
  statusSize: number;
  borderRadius: number;
};

export function getAvatarSizes(theme: Theme) {
  return {
    xs: {
      dimension: 24,
      iconSize: theme.icons.size.xs,
      fontSize: 10,
      lineHeight: 14,
      statusSize: 6,
      borderRadius: theme.radius.xs,
    },

    sm: {
      dimension: 32,
      iconSize: theme.icons.size.sm,
      fontSize: 12,
      lineHeight: 16,
      statusSize: 8,
      borderRadius: theme.radius.sm,
    },

    md: {
      dimension: 40,
      iconSize: theme.icons.size.md,
      fontSize: 14,
      lineHeight: 20,
      statusSize: 10,
      borderRadius: theme.radius.md,
    },

    lg: {
      dimension: 48,
      iconSize: theme.icons.size.lg,
      fontSize: 16,
      lineHeight: 24,
      statusSize: 12,
      borderRadius: theme.radius.md,
    },

    xl: {
      dimension: 64,
      iconSize: theme.icons.size.xl,
      fontSize: 20,
      lineHeight: 28,
      statusSize: 14,
      borderRadius: theme.radius.lg,
    },

    "2xl": {
      dimension: 96,
      iconSize: theme.icons.size["3xl"],
      fontSize: 32,
      lineHeight: 40,
      statusSize: 18,
      borderRadius: theme.radius["2xl"],
    },
  } as const satisfies Record<AvatarSize, AvatarSizeConfig>;
}
type AvatarVariantConfig = {
  backgroundColor: string;
  foregroundColor: string;
};

export function getAvatarVariants(theme: Theme) {
  const { colors } = theme;

  return {
    neutral: {
      backgroundColor: colors.surface.subtle,
      foregroundColor: colors.text.secondary,
    },

    brand: {
      backgroundColor: colors.action.primary,
      foregroundColor: colors.action.onPrimary,
    },

    accent: {
      backgroundColor: colors.brand.accent,
      foregroundColor: primitiveColors.navy[900],
    },

    secondary: {
      backgroundColor: colors.action.secondary,
      foregroundColor: colors.action.onSecondary,
    },
  } as const satisfies Record<AvatarVariant, AvatarVariantConfig>;
}
export function getAvatarStatusColors(theme: Theme) {
  const { colors } = theme;

  return {
    online: colors.feedback.success.foreground,
    offline: colors.text.muted,
    busy: colors.feedback.error.foreground,
    away: colors.feedback.warning.foreground,
  } as const satisfies Record<AvatarStatus, string>;
}
export function createAvatarStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      position: "relative",
      alignSelf: "flex-start",
      flexShrink: 0,
    },

    content: {
      width: "100%",
      height: "100%",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
    },

    image: {
      position: "absolute",
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
    },

    initials: {
      fontFamily: theme.typography.h3.fontFamily,
      textAlign: "center",
    },

    status: {
      position: "absolute",
      bottom: 0,
      right: 0,
      borderRadius: theme.radius.full,
      borderColor: theme.colors.surface.background,
      borderWidth: theme.borderWidth.medium,
    },
  });
}
