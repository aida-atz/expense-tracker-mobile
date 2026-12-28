import { AppIcon, AppText } from "@/components/ui";
import { useTheme } from "@/shared/theme";
import Bell from "lucide-react-native/icons/bell";
import { useMemo } from "react";
import { Pressable, View } from "react-native";
import { createDashboardHeaderStyles } from "./DashboardHeader.styles";

export type DashboardHeaderProps = {
  onNotificationPress?: () => void;

  unreadCount?: number;

  testID?: string;
};

export function DashboardHeader({
  onNotificationPress,
  unreadCount = 0,
  testID,
}: DashboardHeaderProps) {
  const { theme } = useTheme();
  const styles = useMemo(() => createDashboardHeaderStyles(theme), [theme]);
  const hasUnreadNotifications = unreadCount > 0;
  const notificationLabel = hasUnreadNotifications
    ? `Notifications, ${unreadCount} unread`
    : "Notifications";
  return (
    <View style={styles.container} testID={testID}>
      <View style={styles.heading}>
        <AppText variant="h1" style={styles.title} accessibilityRole="header">
          Your money,
        </AppText>
        <AppText style={styles.subtitle}>beautifully in control.</AppText>
      </View>
      <Pressable
        onPress={onNotificationPress}
        disabled={!onNotificationPress}
        accessibilityRole="button"
        accessibilityLabel={notificationLabel}
        accessibilityState={{
          disabled: !onNotificationPress,
        }}
        style={({ pressed }) => [
          styles.notificationButton,
          pressed && styles.pressed,
        ]}
      >
        <AppIcon icon={Bell} size={22} color="primary" />
        {hasUnreadNotifications && (
          <View style={styles.badge} pointerEvents="none" />
        )}
      </Pressable>
    </View>
  );
}
