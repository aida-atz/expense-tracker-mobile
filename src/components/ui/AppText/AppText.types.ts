import type { TextProps, TextStyle } from "react-native";

import type { SemanticColors, TypographyVariant } from "@/shared/theme";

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
