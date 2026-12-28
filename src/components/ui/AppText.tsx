import { Text, type TextProps, type TextStyle } from "react-native";
import {
  useTheme,
  type Theme,
  type SemanticColors,
  type TypographyVariant,
} from "@/shared/theme";

export type TextColor =
  | keyof SemanticColors["text"]
  | "income"
  | "expense"
  | "success"
  | "error"
  | "warning"
  | "info";

export type AppTextProps = TextProps & {
  variant?: TypographyVariant;
  color?: TextColor;
  align?: TextStyle["textAlign"];
};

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
