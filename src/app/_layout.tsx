import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useMemo } from "react";

import { AuthProvider } from "@/features/auth";
import { ThemeProvider, useTheme } from "@/shared/theme";
import { ThemeProvider as NavigationThemeProvider } from "expo-router/react-navigation";

import { useAppFonts } from "@/shared/theme/useAppFonts";

import { createNavigationTheme } from "@/shared/theme/navigationTheme";

void SplashScreen.preventAutoHideAsync().catch((error) => {
  console.error("Failed to retain splash screen:", error);
});

function AppContent() {
  const { theme, mode, isHydrated } = useTheme();

  const { fontsLoaded, fontError } = useAppFonts();

  const navigationTheme = useMemo(() => createNavigationTheme(theme), [theme]);

  const isAppReady = isHydrated && (fontsLoaded || !!fontError);

  useEffect(() => {
    if (fontError) {
      console.error("Failed to load fonts:", fontError);
    }
  }, [fontError]);

  useEffect(() => {
    if (isAppReady) {
      void SplashScreen.hideAsync().catch((error) => {
        console.error("Failed to hide splash screen:", error);
      });
    }
  }, [isAppReady]);

  if (!isAppReady) {
    return null;
  }

  return (
    <ThemeProvider>
      <AuthProvider>
        <NavigationThemeProvider value={navigationTheme}>
          <StatusBar style={mode === "dark" ? "light" : "dark"} />

          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: {
                backgroundColor: theme.colors.surface.background,
              },
            }}
          >
            <Stack.Screen name="index" />
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(main)" />
          </Stack>
        </NavigationThemeProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}
