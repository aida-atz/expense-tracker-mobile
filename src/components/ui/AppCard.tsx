import { View } from "react-native";
import { useTheme , createShadowStyle } from "@/shared/theme";
import { styles, getCardPadding, getCardVariants } from "./AppCard.styles";

import type { ShadowVariant, Theme } from "@/shared/theme";

import type { ViewProps } from "react-native";

export type CardVariant = "default" | "elevated" | "outlined" | "inverse";

export type CardPadding = "none" | "sm" | "md" | "lg" | "xl";

export type CardRadius = keyof Theme["radius"];

export type SpacingKey = keyof Theme["spacing"];

export type AppCardProps = ViewProps & {
  variant?: CardVariant;
  padding?: CardPadding;
  radius?: CardRadius;
  shadow?: ShadowVariant;
  gap?: SpacingKey;
};

export function AppCard({
  children,
  variant = "default",
  padding = "md",
  radius = "xl",
  shadow,
  gap = 3,
  style,
  ...rest
}: AppCardProps) {
  const { theme } = useTheme();

  const variantConfig = getCardVariants(theme)[variant];

  const paddingValue = getCardPadding(theme)[padding];

  const resolvedShadow = shadow ?? variantConfig.shadow;

  const shadowStyle = createShadowStyle(theme, resolvedShadow);

  return (
    <View
      {...rest}
      style={[
        styles.container,

        {
          backgroundColor: variantConfig.backgroundColor,

          borderColor: variantConfig.borderColor,

          borderWidth: variantConfig.borderWidth,

          borderRadius: theme.radius[radius],

          padding: paddingValue,

          gap: theme.spacing[gap],
        },

        shadowStyle,

        style,
      ]}
    >
      {children}
    </View>
  );
}
