import { AppQueryProvider } from "@/shared/query";
import { useTheme } from "@/shared/theme";
import { Stack } from "expo-router";
export const unstable_settings = {
  anchor: "(tabs)",
};
export default function MainLayout() {
  const { theme } = useTheme();
  return (
    <AppQueryProvider>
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
        <Stack.Screen
          name="transactions/[id]"
          options={{
            presentation: "modal",
            animation: "slide_from_bottom",
          }}
        />
        <Stack.Screen
          name="transactions/[id]/edit"
          options={{
            presentation: "modal",
            animation: "slide_from_bottom",
          }}
        />
      </Stack>
    </AppQueryProvider>
  );
}
