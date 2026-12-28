import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "@/shared/theme";
import { getScreenPadding, styles } from "./AppScreen.styles";

import type { ReactNode } from "react";

import type {
  ViewProps,
  ViewStyle,
  StyleProp,
  ScrollViewProps,
} from "react-native";

import type { Edge } from "react-native-safe-area-context";

import type { Theme, SemanticColors } from "@/shared/theme";

export type ScreenPadding = "none" | "sm" | "md" | "lg" | "xl";

export type ScreenBackground = keyof SemanticColors["surface"];

export type ScreenSpacing = keyof Theme["spacing"];

export type AppScreenProps = Omit<ViewProps, "children"> & {
  children: ReactNode;

  scrollable?: boolean;

  keyboardAvoiding?: boolean;
  keyboardVerticalOffset?: number;

  background?: ScreenBackground;

  padding?: ScreenPadding;
  gap?: ScreenSpacing;

  edges?: Edge[];

  header?: ReactNode;
  footer?: ReactNode;

  maxContentWidth?: number;

  contentStyle?: StyleProp<ViewStyle>;

  scrollViewProps?: Omit<
    ScrollViewProps,
    "children" | "style" | "contentContainerStyle"
  >;
};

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
