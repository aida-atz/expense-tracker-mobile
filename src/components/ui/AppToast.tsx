import { useMemo } from "react";
import { View } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import CircleCheck from "lucide-react-native/icons/circle-check";
import CircleAlert from "lucide-react-native/icons/circle-alert";
import TriangleAlert from "lucide-react-native/icons/triangle-alert";
import Info from "lucide-react-native/icons/info";
import X from "lucide-react-native/icons/x";
import { useTheme } from "@/shared/theme";
import { AppIcon } from "./AppIcon";
import { AppIconButton } from "./AppIconButton";
import { AppText } from "./AppText";
import { createAppToastStyles } from "./AppToast.styles";

export type ToastVariant = "success" | "error" | "warning" | "info";

export type AppToastProps = {
  variant: ToastVariant;
  title: string;
  message?: string;
  onClose: () => void;
  reduceMotion?: boolean;
};

const TOAST_ICONS = {
  success: CircleCheck,
  error: CircleAlert,
  warning: TriangleAlert,
  info: Info,
} as const;

const enteringAnimation = FadeInUp.duration(220);

export function AppToast({
  variant,
  title,
  message,
  onClose,
  reduceMotion = false,
}: AppToastProps) {
  const { theme } = useTheme();

  const styles = useMemo(
    () => createAppToastStyles(theme, variant),
    [theme, variant],
  );

  const Icon = TOAST_ICONS[variant];

  const feedback = theme.colors.feedback[variant];

  return (
    <Animated.View
      entering={reduceMotion ? undefined : enteringAnimation}
      style={styles.container}
    >
      <View style={styles.iconContainer}>
        <AppIcon icon={Icon} size={22} colorOverride={feedback.foreground} />
      </View>

      <View style={styles.content} accessibilityLiveRegion="polite">
        <AppText style={styles.title}>{title}</AppText>

        {message ? <AppText style={styles.message}>{message}</AppText> : null}
      </View>

      <AppIconButton
        icon={X}
        variant="ghost"
        size="md"
        shape="circle"
        accessibilityLabel="Dismiss notification"
        onPress={onClose}
      />
    </Animated.View>
  );
}
