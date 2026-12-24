import type { LucideIcon } from "lucide-react-native";

import type { IconSize, IconStrokeWidth, SemanticColors } from "@/shared/theme";

export type IconColor =
  | keyof SemanticColors["text"]
  | "income"
  | "expense"
  | "success"
  | "error"
  | "warning"
  | "info"
  | "brand";

export type AppIconProps = {
  icon: LucideIcon;
  size?: IconSize | number;
  color?: IconColor;
  strokeWidth?: IconStrokeWidth;
  colorOverride?: string;
};
