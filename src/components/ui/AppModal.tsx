import { useMemo } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import X from "lucide-react-native/icons/x";
import { useTheme , createShadowStyle } from "@/shared/theme";
import { useReducedMotion } from "@/shared/hooks";
import { AppIconButton } from "./AppIconButton";
import { AppText } from "./AppText";
import { createModalStyles, getModalSizes } from "./AppModal.styles";
import type { ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";

export type ModalSize = "sm" | "md" | "lg" | "xl";
export type ModalAnimation = "none" | "fade" | "slide";
export type AppModalProps = {
  visible: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  size?: ModalSize;
  animation?: ModalAnimation;
  closeOnBackdropPress?: boolean;
  closeOnBackPress?: boolean;
  showCloseButton?: boolean;
  dismissible?: boolean;
  scrollable?: boolean;
  keyboardAvoiding?: boolean;
  keyboardVerticalOffset?: number;
  header?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
  accessibilityLabel?: string;
  onShow?: () => void;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
};

export function AppModal({
  visible,
  onClose,

  title,
  description,

  size = "md",
  animation = "fade",

  closeOnBackdropPress = true,
  closeOnBackPress = true,
  showCloseButton = true,
  dismissible = true,

  scrollable = true,
  keyboardAvoiding = true,
  keyboardVerticalOffset = 0,

  header,
  footer,
  children,

  accessibilityLabel,
  onShow,

  style,
  contentStyle,
}: AppModalProps) {
  const { theme } = useTheme();

  const reduceMotion = useReducedMotion();

  const styles = useMemo(() => createModalStyles(theme), [theme]);

  const sizeConfig = getModalSizes(theme)[size];

  const shadowStyle = createShadowStyle(theme, "xl");

  const resolvedAnimation = reduceMotion ? "none" : animation;

  const canCloseFromBackdrop = dismissible && closeOnBackdropPress;

  const canCloseFromBack = dismissible && closeOnBackPress;

  const canShowCloseButton = dismissible && showCloseButton;

  function handleBackdropPress() {
    if (canCloseFromBackdrop) {
      onClose();
    }
  }

  function handleRequestClose() {
    if (canCloseFromBack) {
      onClose();
    }
  }

  const hasHeader =
    header != null ||
    Boolean(title) ||
    Boolean(description) ||
    canShowCloseButton;

  return (
    <Modal
      visible={visible}
      transparent
      animationType={resolvedAnimation}
      presentationStyle="overFullScreen"
      onRequestClose={handleRequestClose}
      onShow={onShow}
      statusBarTranslucent
      navigationBarTranslucent
    >
      <View style={styles.overlay}>
        <Pressable
          style={styles.backdrop}
          onPress={handleBackdropPress}
          disabled={!canCloseFromBackdrop}
          accessible={false}
          importantForAccessibility="no"
          focusable={false}
        />

        <SafeAreaView style={styles.safeArea} pointerEvents="box-none">
          <KeyboardAvoidingView
            style={styles.keyboardContainer}
            pointerEvents="box-none"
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
            <View style={styles.centerContainer} pointerEvents="box-none">
              <View
                accessibilityViewIsModal
                accessibilityLabel={accessibilityLabel ?? title}
                style={[
                  styles.panel,
                  {
                    maxWidth: sizeConfig.maxWidth,
                    padding: sizeConfig.padding,
                    borderRadius: sizeConfig.borderRadius,
                    gap: sizeConfig.gap,
                  },
                  shadowStyle,
                  style,
                ]}
              >
                {hasHeader && (
                  <View style={styles.header}>
                    <View style={styles.headerContent}>
                      {header ?? (
                        <>
                          {title && (
                            <AppText variant="h2" accessibilityRole="header">
                              {title}
                            </AppText>
                          )}

                          {description && (
                            <AppText variant="bodySmall" color="secondary">
                              {description}
                            </AppText>
                          )}
                        </>
                      )}
                    </View>

                    {canShowCloseButton && (
                      <AppIconButton
                        icon={X}
                        variant="ghost"
                        size="sm"
                        accessibilityLabel="Close dialog"
                        onPress={onClose}
                      />
                    )}
                  </View>
                )}

                {children != null &&
                  (scrollable ? (
                    <ScrollView
                      style={styles.body}
                      contentContainerStyle={[styles.bodyContent, contentStyle]}
                      keyboardShouldPersistTaps="handled"
                      showsVerticalScrollIndicator={false}
                    >
                      {children}
                    </ScrollView>
                  ) : (
                    <View
                      style={[styles.body, styles.bodyContent, contentStyle]}
                    >
                      {children}
                    </View>
                  ))}

                {footer != null && <View style={styles.footer}>{footer}</View>}
              </View>
            </View>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </View>
    </Modal>
  );
}
