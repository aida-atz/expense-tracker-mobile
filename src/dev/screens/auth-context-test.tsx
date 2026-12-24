import { useAuth } from "@/features/auth/hooks/useAuth";

import { AppButton, AppCard, AppScreen, AppText } from "@/shared/components";

export default function AuthContextTestScreen() {
  const { user, isAuthenticated, isInitializing, logout } = useAuth();

  return (
    <AppScreen padding="lg" gap={4}>
      <AppText variant="h1">Auth Context Test</AppText>

      <AppCard>
        <AppText variant="h3">Authentication State</AppText>

        <AppText>isAuthenticated: {String(isAuthenticated)}</AppText>

        <AppText>isInitializing: {String(isInitializing)}</AppText>

        <AppText>User: {user?.email ?? "No user"}</AppText>
      </AppCard>

      <AppButton
        variant="destructive"
        disabled={!isAuthenticated}
        onPress={async () => {
          try {
            await logout();
          } catch {
            console.error("Logout failed");
          }
        }}
      >
        Logout
      </AppButton>
    </AppScreen>
  );
}
