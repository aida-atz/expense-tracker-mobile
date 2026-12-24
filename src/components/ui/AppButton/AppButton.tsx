import { useMemo } from "react";

import { ActivityIndicator, Pressable } from "react-native";

import { useTheme } from "@/shared/theme";
import { AppText } from "../AppText";

import type { AppButtonProps } from "./AppButton.types";

import {
  createButtonStyles,
  getButtonSizes,
  getButtonVariants,
} from "./AppButton.styles";

export function AppButton({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  loadingText,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  style,
  onPress,
  accessibilityState,
  ...rest
}: AppButtonProps) {
  const { theme } = useTheme();

  const styles = useMemo(() => createButtonStyles(theme), [theme]);

  const sizeConfig = getButtonSizes(theme)[size];

  const variantConfig = getButtonVariants(theme)[variant];

  const isDisabled = disabled || loading;

  const textColor = disabled
    ? theme.colors.action.onDisabled
    : variantConfig.textColor;

  const iconProps = {
    color: textColor,
    size: sizeConfig.iconSize,
  };

  return (
    <Pressable
      {...rest}
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{
        ...accessibilityState,
        disabled: isDisabled,
        busy: loading,
      }}
      style={({ pressed }) => [
        styles.container,

        {
          minHeight: sizeConfig.minHeight,
          paddingHorizontal: sizeConfig.paddingHorizontal,
          paddingVertical: sizeConfig.paddingVertical,
          borderRadius: sizeConfig.borderRadius,

          backgroundColor: variantConfig.backgroundColor,
          borderColor: variantConfig.borderColor,
        },

        fullWidth && styles.fullWidth,

        style,

        pressed && !isDisabled && styles.pressed,

        disabled && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={textColor} />
      ) : (
        leftIcon?.(iconProps)
      )}

      <AppText
        variant={sizeConfig.typography}
        style={[styles.text, { color: textColor }]}
      >
        {loading ? (loadingText ?? children) : children}
      </AppText>

      {!loading && rightIcon?.(iconProps)}
    </Pressable>
  );
}
