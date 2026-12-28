import { StyleSheet } from "react-native";

import { TabList, Tabs, TabSlot, TabTrigger } from "expo-router/ui";

import { BottomTabBar, tabs } from "@/components/navigation";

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
        {tabs.map(({ name, href }) => (
          <TabTrigger key={name} name={name} href={href} />
        ))}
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
