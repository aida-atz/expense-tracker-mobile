import { useMemo } from "react";

import { Pressable, View } from "react-native";

import { useTheme } from "@/shared/theme";

import { AppText } from "@/shared/components";

import type { AuthFooterProps } from "./AuthFooter.types";

import { createAuthFooterStyles } from "./AuthFooter.styles";

export function AuthFooter({
  text,
  actionLabel,
  onAction,

  disabled = false,

  style,
  ...rest
}: AuthFooterProps) {
  const { theme } = useTheme();

  const styles = useMemo(() => createAuthFooterStyles(theme), [theme]);

  return (
    <View {...rest} style={[styles.container, style]}>
      <AppText variant="bodySmall" color="secondary" align="center">
        {text}
      </AppText>

      <Pressable
        onPress={onAction}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={actionLabel}
        accessibilityState={{
          disabled,
        }}
        style={({ pressed }) => [
          styles.action,
          pressed && !disabled && styles.pressed,
        ]}
      >
        <AppText
          variant="bodySmall"
          color={disabled ? "disabled" : "link"}
          style={styles.actionText}
        >
          {actionLabel}
        </AppText>
      </Pressable>
    </View>
  );
}
