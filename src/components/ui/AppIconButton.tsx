import { useMemo } from "react";
import { ActivityIndicator, Pressable } from "react-native";
import { useTheme } from "@/shared/theme";
import { AppIcon } from "./AppIcon";
import {
  createIconButtonStyles,
  getIconButtonSizes,
  getIconButtonVariants,
} from "./AppIconButton.styles";

import type { PressableProps, StyleProp, ViewStyle } from "react-native";

import type { LucideIcon } from "lucide-react-native";

import type { IconStrokeWidth } from "@/shared/theme";

export type IconButtonVariant =
  "primary" | "secondary" | "soft" | "outline" | "ghost" | "destructive";

export type IconButtonSize = "sm" | "md" | "lg" | "xl";

export type IconButtonShape = "rounded" | "circle";

export type AppIconButtonProps = Omit<
  PressableProps,
  "children" | "style" | "accessibilityLabel"
> & {
  icon: LucideIcon;
  accessibilityLabel: string;

  variant?: IconButtonVariant;
  size?: IconButtonSize;
  shape?: IconButtonShape;
  strokeWidth?: IconStrokeWidth;

  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function AppIconButton({
  icon,
  accessibilityLabel,
  variant = "soft",
  size = "md",
  shape = "rounded",
  strokeWidth = "regular",
  loading = false,
  disabled = false,
  style,
  accessibilityState,
  ...rest
}: AppIconButtonProps) {
  const { theme } = useTheme();

  const styles = useMemo(() => createIconButtonStyles(theme), [theme]);

  const sizeConfig = getIconButtonSizes(theme)[size];

  const variantConfig = getIconButtonVariants(theme)[variant];

  const isDisabled = disabled || loading;

  const iconColor = disabled
    ? theme.colors.action.onDisabled
    : variantConfig.iconColor;

  return (
    <Pressable
      {...rest}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{
        ...accessibilityState,
        disabled: isDisabled,
        busy: loading,
      }}
      style={({ pressed }) => [
        styles.container,

        {
          width: sizeConfig.dimension,
          height: sizeConfig.dimension,

          borderRadius:
            shape === "circle" ? theme.radius.full : sizeConfig.borderRadius,

          backgroundColor: variantConfig.backgroundColor,

          borderColor: variantConfig.borderColor,
        },

        style,

        pressed && !isDisabled && styles.pressed,

        disabled && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={iconColor} />
      ) : (
        <AppIcon
          icon={icon}
          size={sizeConfig.iconSize}
          colorOverride={iconColor}
          strokeWidth={strokeWidth}
        />
      )}
    </Pressable>
  );
}
