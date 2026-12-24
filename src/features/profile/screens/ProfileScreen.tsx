import { useState } from "react";

import { AppButton, AppScreen, AppText } from "@/shared/components";

import { useAuth } from "@/features/auth/hooks/useAuth";

export function ProfileScreen() {
  const { logout, isAuthBusy } = useAuth();

  const [error, setError] = useState<string | null>(null);

  async function handleLogout() {
    try {
      setError(null);

      await logout();
    } catch {
      setError("Unable to clear the saved session.");
    }
  }

  return (
    <AppScreen padding="lg">
      <AppText variant="h1">Profile</AppText>

      <AppText color="secondary">Manage your account and preferences.</AppText>

      {error && <AppText>{error}</AppText>}

      <AppButton variant="outline" disabled={isAuthBusy} onPress={handleLogout}>
        Sign Out
      </AppButton>
    </AppScreen>
  );
}
