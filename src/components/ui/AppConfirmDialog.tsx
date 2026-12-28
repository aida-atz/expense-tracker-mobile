import { useTheme } from "@/shared/theme";
import CircleAlert from "lucide-react-native/icons/circle-alert";
import CircleHelp from "lucide-react-native/icons/circle-question-mark";
import { useMemo } from "react";
import { View } from "react-native";
import { AppButton } from "./AppButton";
import { AppIcon } from "./AppIcon";
import { AppModal } from "./AppModal";
import { AppText } from "./AppText";
import { createConfirmDialogStyles } from "./AppConfirmDialog.styles";

import type { ReactNode } from "react";

import type { LucideIcon } from "lucide-react-native";

export type ConfirmDialogVariant = "default" | "destructive";

export type AppConfirmDialogProps = {
  visible: boolean;

  title: string;

  description?: string;

  variant?: ConfirmDialogVariant;

  icon?: LucideIcon;

  confirmLabel?: string;

  cancelLabel?: string;

  loading?: boolean;

  loadingText?: string;

  error?: string;

  onConfirm: () => void;

  onCancel: () => void;

  children?: ReactNode;
};

export function AppConfirmDialog({
  visible,
  title,
  description,
  variant = "default",
  icon,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  loading = false,
  loadingText = "Processing...",
  error,
  onConfirm,
  onCancel,
  children,
}: AppConfirmDialogProps) {
  const { theme } = useTheme();

  const styles = useMemo(() => createConfirmDialogStyles(theme), [theme]);

  const isDestructive = variant === "destructive";

  const feedback = isDestructive
    ? theme.colors.feedback.error
    : theme.colors.feedback.info;

  const Icon = icon ?? (isDestructive ? CircleAlert : CircleHelp);

  return (
    <AppModal
      visible={visible}
      onClose={onCancel}
      accessibilityLabel={title}
      size="sm"
      animation="fade"
      showCloseButton={false}
      dismissible={!loading}
      closeOnBackdropPress={!loading}
      closeOnBackPress={!loading}
      keyboardAvoiding={false}
      scrollable
      header={
        <View style={styles.header}>
          <View
            style={[
              styles.iconContainer,
              {
                backgroundColor: feedback.background,
              },
            ]}
          >
            <AppIcon
              icon={Icon}
              size={30}
              colorOverride={feedback.foreground}
            />
          </View>

          <AppText accessibilityRole="header" style={styles.title}>
            {title}
          </AppText>

          {description ? (
            <AppText style={styles.description}>{description}</AppText>
          ) : null}
        </View>
      }
      footer={
        <View style={styles.actions}>
          <AppButton
            variant="outline"
            disabled={loading}
            onPress={onCancel}
            style={styles.button}
          >
            {cancelLabel}
          </AppButton>

          <AppButton
            variant={isDestructive ? "destructive" : "primary"}
            loading={loading}
            loadingText={loadingText}
            disabled={loading}
            onPress={onConfirm}
            style={styles.button}
          >
            {confirmLabel}
          </AppButton>
        </View>
      }
    >
      {children || error ? (
        <View style={styles.content}>
          {children}

          {error ? (
            <AppText style={styles.error} accessibilityLiveRegion="polite">
              {error}
            </AppText>
          ) : null}
        </View>
      ) : null}
    </AppModal>
  );
}
