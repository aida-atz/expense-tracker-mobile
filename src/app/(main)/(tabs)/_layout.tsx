import { StyleSheet } from "react-native";

import { TabList, Tabs, TabSlot, TabTrigger } from "expo-router/ui";

import { BottomTabBar } from "@/components/navigation";

import { useTheme } from "@/shared/theme";
export const unstable_settings = {
  anchor: "dashboard",
};
export default function TabsLayout() {
  const { theme } = useTheme();

  return (
    <Tabs
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface.background,
        },
      ]}
    >
      <TabSlot style={styles.content} />

      <BottomTabBar />

      <TabList style={styles.hiddenTabList}>
        <TabTrigger name="dashboard" href="/dashboard" />

        <TabTrigger name="transactions" href="/transactions" />

        <TabTrigger name="reports" href="/reports" />

        <TabTrigger name="profile" href="/profile" />
      </TabList>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    flex: 1,
  },

  hiddenTabList: {
    display: "none",
  },
});
