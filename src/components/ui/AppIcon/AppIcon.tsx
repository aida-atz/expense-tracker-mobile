import type { Theme } from "@/shared/theme";
import { useTheme } from "@/shared/theme";
import { Platform } from "react-native";
import type { AppIconProps, IconColor } from "./AppIcon.types";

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
