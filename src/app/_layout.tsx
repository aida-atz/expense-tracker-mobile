import { AuthProvider } from "@/features/auth";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { ThemeProvider, useTheme } from "@/shared/theme";
import { createNavigationTheme } from "@/shared/theme/navigationTheme";
import { useAppFonts } from "@/shared/theme/useAppFonts";
import { ToastProvider } from "@/shared/toast";
import { Stack } from "expo-router";
import { ThemeProvider as NavigationThemeProvider } from "expo-router/react-navigation";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useMemo } from "react";

void SplashScreen.preventAutoHideAsync().catch((error) => {
  console.error("Failed to retain splash screen:", error);
});

function AppContent() {
  const { theme, mode, isHydrated } = useTheme();

  const { isAuthenticated, isInitializing } = useAuth();

  const { fontsLoaded, fontError } = useAppFonts();

  const navigationTheme = useMemo(() => createNavigationTheme(theme), [theme]);

  const isAppReady =
    isHydrated && (fontsLoaded || !!fontError) && !isInitializing;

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
        <Stack.Protected guard={!isAuthenticated}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
        </Stack.Protected>

        <Stack.Protected guard={isAuthenticated}>
          <Stack.Screen name="(main)" />
        </Stack.Protected>
      </Stack>
    </NavigationThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <AppContent />
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
