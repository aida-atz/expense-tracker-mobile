import { useMemo } from "react";
import { View } from "react-native";
import Wallet from "lucide-react-native/icons/wallet";
import { useTheme } from "@/shared/theme";
import { AppIcon, AppText } from "@/components/ui";
import type { ReactNode } from "react";
import type { ViewProps } from "react-native";
import { StyleSheet } from "react-native";
import type { Theme } from "@/shared/theme";

export type AuthHeaderAlignment =
  | "left"
  | "center";
export type AuthHeaderProps = Omit<
  ViewProps,
  "children"
> & {
  title: string;
  description?: string;
  align?: AuthHeaderAlignment;
  showLogo?: boolean;
  showBrandName?: boolean;
  logo?: ReactNode;
};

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

function createAuthHeaderStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      gap: theme.spacing[4],
    },

    centered: {
      alignItems: "center",
    },

    brand: {
      gap: theme.spacing[2],
    },

    logo: {
      width: 56,
      height: 56,

      borderRadius: theme.radius.xl,

      backgroundColor: theme.colors.action.primary,

      alignItems: "center",
      justifyContent: "center",
    },

    brandName: {
      letterSpacing: 1.5,
      fontFamily: theme.typography.label.fontFamily,
    },

    content: {
      gap: theme.spacing[2],
      width: "100%",
    },
  });
}
