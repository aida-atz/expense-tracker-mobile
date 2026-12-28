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
import { AddTransactionButton } from "./AddTransactionButton";
import { TabItem } from "./TabItem";
import { createBottomTabBarStyles } from "./BottomTabBar.styles";

export const tabs = [
  {
    name: "dashboard",
    href: "/dashboard",
    icon: House,
    label: "Home",
    testID: "tab-home",
  },
  {
    name: "transactions",
    href: "/transactions",
    icon: ArrowLeftRight,
    label: "Transactions",
    testID: "tab-transactions",
  },
  {
    name: "reports",
    href: "/reports",
    icon: ChartNoAxesCombined,
    label: "Reports",
    testID: "tab-reports",
  },
  {
    name: "profile",
    href: "/profile",
    icon: UserRound,
    label: "Profile",
    testID: "tab-profile",
  },
] as const;

function renderTab({ name, icon, label, testID }: (typeof tabs)[number]) {
  return (
    <TabTrigger key={name} name={name} asChild>
      <TabItem icon={icon} label={label} testID={testID} />
    </TabTrigger>
  );
}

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
        {tabs.slice(0, 2).map(renderTab)}

        <View style={styles.addButtonContainer}>
          <View style={styles.addButtonBorder}>
            <AddTransactionButton
              onPress={handleAddTransaction}
              testID="add-transaction-button"
            />
          </View>
        </View>

        {tabs.slice(2).map(renderTab)}
      </View>
    </View>
  );
}
