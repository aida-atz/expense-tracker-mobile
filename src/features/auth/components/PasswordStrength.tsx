import { useMemo } from "react";
import { View } from "react-native";
import { AppText } from "@/components/ui";
import { useTheme } from "@/shared/theme";
import { getPasswordStrength } from "../utils/getPasswordStrength";
import type { ViewProps } from "react-native";
import { StyleSheet } from "react-native";
import type { Theme } from "@/shared/theme";
import type { PasswordStrengthLevel } from "../utils/getPasswordStrength";

export type PasswordStrengthProps = Omit<ViewProps, "children"> & {
  password: string;
};

const strengthLabels = {
  empty: "Not entered",
  weak: "Weak",
  fair: "Fair",
  good: "Good",
  strong: "Strong",
} as const;

export function PasswordStrength({
  password,
  style,
  ...rest
}: PasswordStrengthProps) {
  const { theme } = useTheme();

  const styles = useMemo(() => createPasswordStrengthStyles(theme), [theme]);

  const { score, level } = getPasswordStrength(password);

  const colors = getPasswordStrengthColors(theme);

  const strengthColor = colors[level];

  return (
    <View {...rest} style={[styles.container, style]}>
      <View style={styles.segments} accessible={false}>
        {Array.from({ length: 4 }, (_, index) => (
          <View
            key={index}
            style={[
              styles.segment,
              index < score && {
                backgroundColor: strengthColor,
              },
            ]}
          />
        ))}
      </View>

      <View style={styles.details}>
        <AppText variant="caption" color="secondary">
          Password strength
        </AppText>

        <AppText
          variant="caption"
          color="secondary"
          style={password ? { color: strengthColor } : undefined}
        >
          {strengthLabels[level]}
        </AppText>
      </View>
    </View>
  );
}

function getPasswordStrengthColors(theme: Theme) {
  return {
    empty: theme.colors.border.default,

    weak: theme.colors.feedback.error.foreground,

    fair: theme.colors.feedback.warning.foreground,

    good: theme.colors.brand.primary,

    strong: theme.colors.feedback.success.foreground,
  } satisfies Record<PasswordStrengthLevel, string>;
}

function createPasswordStrengthStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      gap: theme.spacing[2],
    },

    segments: {
      flexDirection: "row",
      gap: theme.spacing[1],
    },

    segment: {
      flex: 1,
      height: 4,
      borderRadius: theme.radius.full,
      backgroundColor: theme.colors.border.default,
    },

    details: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: theme.spacing[2],
    },
  });
}
