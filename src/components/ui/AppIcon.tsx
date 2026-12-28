import { Platform } from "react-native";
import type { LucideIcon } from "lucide-react-native";
import {
  useTheme,
  type Theme,
  type IconSize,
  type IconStrokeWidth,
  type SemanticColors,
} from "@/shared/theme";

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

function resolveIconColor(theme: Theme, color: IconColor): string {
  switch (color) {
    case "income":
    case "expense":
      return theme.colors.financial[color];

    case "success":
    case "error":
    case "warning":
    case "info":
      return theme.colors.feedback[color].foreground;

    case "brand":
      return theme.colors.brand.primary;

    default:
      return theme.colors.text[color];
  }
}

export function AppIcon({
  icon: Icon,
  size = "lg",
  color = "primary",
  strokeWidth = "regular",
  colorOverride,
}: AppIconProps) {
  const { theme } = useTheme();

  const resolvedSize = typeof size === "number" ? size : theme.icons.size[size];

  const resolvedColor = colorOverride ?? resolveIconColor(theme, color);

  return (
    <Icon
      size={resolvedSize}
      color={resolvedColor}
      strokeWidth={theme.icons.strokeWidth[strokeWidth]}
      accessible={Platform.OS === "web" ? undefined : false}
      aria-hidden={Platform.OS === "web" ? true : undefined}
    />
  );
}
