import { useTheme } from "@/shared/theme";
import { useRouter } from "expo-router";
import { TabTrigger } from "expo-router/ui";
import ArrowLeftRight from "lucide-react-native/icons/arrow-left-right";
import ChartNoAxesCombined from "lucide-react-native/icons/chart-no-axes-combined";
import House from "lucide-react-native/icons/house";
import UserRound from "lucide-react-native/icons/user-round";
import { useMemo } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AddTransactionButton } from "../AddTransactionButton";
import { TabItem } from "../TabItem";
import { createBottomTabBarStyles } from "./BottomTabBar.styles";

export function BottomTabBar() {
  const router = useRouter();

  const { theme } = useTheme();

  const insets = useSafeAreaInsets();

  const styles = useMemo(() => createBottomTabBarStyles(theme), [theme]);

  function handleAddTransaction() {
    router.push("/transactions/create");
  }

  return (
    <View
      style={[
        styles.container,
        {
          paddingBottom: Math.max(insets.bottom, 8),

          paddingLeft: insets.left,

          paddingRight: insets.right,
        },
      ]}
    >
      <View style={styles.content}>
        <TabTrigger name="dashboard" asChild>
          <TabItem
            icon={House}
            label="Home"
            accessibilityLabel="Home"
            testID="tab-home"
          />
        </TabTrigger>

        <TabTrigger name="transactions" asChild>
          <TabItem
            icon={ArrowLeftRight}
            label="Transactions"
            accessibilityLabel="Transactions"
            testID="tab-transactions"
          />
        </TabTrigger>

        <View style={styles.addButtonContainer}>
          <View style={styles.addButtonBorder}>
            <AddTransactionButton
              onPress={handleAddTransaction}
              testID="add-transaction-button"
            />
          </View>
        </View>

        <TabTrigger name="reports" asChild>
          <TabItem
            icon={ChartNoAxesCombined}
            label="Reports"
            accessibilityLabel="Reports"
            testID="tab-reports"
          />
        </TabTrigger>

        <TabTrigger name="profile" asChild>
          <TabItem
            icon={UserRound}
            label="Profile"
            accessibilityLabel="Profile"
            testID="tab-profile"
          />
        </TabTrigger>
      </View>
    </View>
  );
}
