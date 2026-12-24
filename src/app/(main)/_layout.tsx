import { Stack } from "expo-router";

import { useTheme } from "@/shared/theme";

export default function MainLayout() {
  const { theme } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: theme.colors.surface.background,
        },
      }}
    >
      <Stack.Screen name="(tabs)" />

      <Stack.Screen
        name="transactions/create"
        options={{
          presentation: "modal",
          animation: "slide_from_bottom",
        }}
      />
    </Stack>
  );
}
