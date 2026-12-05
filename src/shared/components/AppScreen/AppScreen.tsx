import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/shared/theme";
import type { AppScreenProps } from "./AppScreen.types";
import { getScreenPadding, styles } from "./AppScreen.styles";

export function AppScreen({
  children,
  scrollable = false,
  keyboardAvoiding = false,
  keyboardVerticalOffset = 0,
  background = "background",
  padding = "md",
  gap = 4,
  edges = ["top", "bottom", "left", "right"],
  header,
  footer,
  maxContentWidth = 640,
  style,
  contentStyle,
  scrollViewProps,
  ...rest
}: AppScreenProps) {
  const { theme } = useTheme();
  const paddingValue = getScreenPadding(theme)[padding];
  const backgroundColor = theme.colors.surface[background];
  const sharedContentStyle = {
    padding: paddingValue,
    gap: theme.spacing[gap],
  };
  return (
    <SafeAreaView
      {...rest}
      edges={edges}
      style={[styles.screen, { backgroundColor }, style]}
    >
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        enabled={keyboardAvoiding && Platform.OS !== "web"}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : Platform.OS === "android"
              ? "height"
              : undefined
        }
        keyboardVerticalOffset={keyboardVerticalOffset}
      >
        <View style={[styles.layout, { maxWidth: maxContentWidth }]}>
          {header != null && (
            <View
              style={[
                styles.header,
                {
                  paddingHorizontal: paddingValue,
                  paddingTop: paddingValue,
                },
              ]}
            >
              {header}
            </View>
          )}

          <View style={styles.body}>
            {scrollable ? (
              <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                {...scrollViewProps}
                style={styles.scrollView}
                contentContainerStyle={[
                  styles.scrollContent,
                  sharedContentStyle,
                  contentStyle,
                ]}
              >
                {children}
              </ScrollView>
            ) : (
              <View
                style={[styles.fixedContent, sharedContentStyle, contentStyle]}
              >
                {children}
              </View>
            )}
          </View>

          {footer != null && (
            <View
              style={[
                styles.footer,
                {
                  paddingHorizontal: paddingValue,
                  paddingBottom: paddingValue,
                  paddingTop: theme.spacing[3],
                },
              ]}
            >
              {footer}
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
