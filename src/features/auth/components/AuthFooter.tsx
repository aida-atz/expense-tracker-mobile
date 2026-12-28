import { useMemo } from "react";
import { Pressable, View } from "react-native";
import { useTheme } from "@/shared/theme";
import { AppText } from "@/components/ui";
import type { ViewProps } from "react-native";
import { StyleSheet } from "react-native";
import type { Theme } from "@/shared/theme";

export type AuthFooterProps = Omit<ViewProps, "children"> & {
  text: string;
  actionLabel: string;
  onAction: () => void;
  disabled?: boolean;
};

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

function createAuthFooterStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      flexDirection: "row",
      flexWrap: "wrap",

      alignItems: "center",
      justifyContent: "center",

      columnGap: theme.spacing[1],
      rowGap: theme.spacing[1],
    },

    action: {
      minHeight: 44,
      justifyContent: "center",
    },

    actionText: {
      fontFamily: theme.typography.h3.fontFamily,
    },

    pressed: {
      opacity: 0.6,
    },
  });
}
