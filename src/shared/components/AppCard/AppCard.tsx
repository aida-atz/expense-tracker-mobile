import { View } from "react-native";

import { useTheme } from "@/shared/theme";

import {
  createShadowStyle,
} from "@/shared/theme/utils/createShadowStyle";

import type { AppCardProps } from "./AppCard.types";

import {
  styles,
  getCardPadding,
  getCardVariants,
} from "./AppCard.styles";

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

  const variantConfig =
    getCardVariants(theme)[variant];

  const paddingValue =
    getCardPadding(theme)[padding];

  const resolvedShadow =
    shadow ?? variantConfig.shadow;

  const shadowStyle =
    createShadowStyle(theme, resolvedShadow);

  return (
    <View
      {...rest}
      style={[
        styles.container,

        {
          backgroundColor:
            variantConfig.backgroundColor,

          borderColor:
            variantConfig.borderColor,

          borderWidth:
            variantConfig.borderWidth,

          borderRadius:
            theme.radius[radius],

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