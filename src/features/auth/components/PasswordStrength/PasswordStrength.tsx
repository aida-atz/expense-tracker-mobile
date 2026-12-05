import { useMemo } from "react";
import { View } from "react-native";

import { AppText } from "@/shared/components";
import { useTheme } from "@/shared/theme";

import { getPasswordStrength } from "../../utils/getPasswordStrength";

import type { PasswordStrengthProps } from "./PasswordStrength.types";

import {
  createPasswordStrengthStyles,
  getPasswordStrengthColors,
} from "./PasswordStrength.styles";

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
