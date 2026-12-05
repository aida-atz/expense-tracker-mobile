import { Stack } from "expo-router";

import { useTheme } from "@/shared/theme";

export default function AuthLayout() {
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
      <Stack.Screen name="login" />

      <Stack.Screen name="register" />
    </Stack>
  );
}
