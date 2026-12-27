import { useMemo } from "react";
import { View } from "react-native";

import Wallet from "lucide-react-native/icons/wallet";

import { useTheme } from "@/shared/theme";

import { AppIcon, AppText } from "@/components/ui";

import type { AuthHeaderProps } from "./AuthHeader.types";

import { createAuthHeaderStyles } from "./AuthHeader.styles";

export function AuthHeader({
  title,
  description,

  align = "left",

  showLogo = true,
  showBrandName = true,

  logo,

  style,
  ...rest
}: AuthHeaderProps) {
  const { theme } = useTheme();

  const styles = useMemo(() => createAuthHeaderStyles(theme), [theme]);

  const isCentered = align === "center";

  return (
    <View
      {...rest}
      style={[styles.container, isCentered && styles.centered, style]}
    >
      {(showLogo || showBrandName) && (
        <View style={[styles.brand, isCentered && styles.centered]}>
          {showLogo &&
            (logo ?? (
              <View style={styles.logo}>
                <AppIcon
                  icon={Wallet}
                  size="xl"
                  colorOverride={theme.colors.action.onPrimary}
                />
              </View>
            ))}

          {showBrandName && (
            <AppText
              variant="caption"
              color="secondary"
              align={align}
              style={styles.brandName}
            >
              EXPENSE TRACKER
            </AppText>
          )}
        </View>
      )}

      <View style={styles.content}>
        <AppText variant="display" align={align} accessibilityRole="header">
          {title}
        </AppText>

        {description ? (
          <AppText variant="body" color="secondary" align={align}>
            {description}
          </AppText>
        ) : null}
      </View>
    </View>
  );
}
