import { Text } from "react-native";

import type { Theme } from "@/shared/theme";
import { useTheme } from "@/shared/theme";

import type { AppTextProps, TextColor } from "./AppText.types";

function resolveTextColor(theme: Theme, color: TextColor): string {
  switch (color) {
    case "income":
      return theme.colors.financial.income;

    case "expense":
      return theme.colors.financial.expense;

    case "success":
    case "error":
    case "warning":
    case "info":
      return theme.colors.feedback[color].foreground;

    default:
      return theme.colors.text[color];
  }
}

export function AppText({
  variant = "body",
  color = "primary",
  align,
  style,
  children,
  ...rest
}: AppTextProps) {
  const { theme } = useTheme();

  const textColor = resolveTextColor(theme, color);

  return (
    <Text
      {...rest}
      style={[
        theme.typography[variant],
        {
          color: textColor,
          textAlign: align,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
