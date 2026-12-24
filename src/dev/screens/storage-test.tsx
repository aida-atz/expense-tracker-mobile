import { useState } from "react";
import { Platform } from "react-native";

import {
  AppScreen,
  AppText,
  AppButton,
  AppCard,
} from "@/shared/components";

import {
  getAccessToken,
  clearAccessToken,
} from "@/shared/api";

import { authStorage } from "@/features/auth/storage";
import { authService } from "@/features/auth/services";

export default function StorageTestScreen() {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function runTest(
    action: () => Promise<void>
  ) {
    setLoading(true);

    try {
      await action();
    } catch {
      setResult("Storage operation failed");
    } finally {
      setLoading(false);
    }
  }

  async function inspectStorage() {
    const storedToken = await authStorage.getToken();

    setResult(
      JSON.stringify(
        {
          platform: Platform.OS,
          hasMemoryToken: Boolean(
            getAccessToken()
          ),
          hasStoredToken: Boolean(storedToken),
        },
        null,
        2
      )
    );
  }

  async function clearMemory() {
    clearAccessToken();

    await inspectStorage();
  }

  async function restoreToken() {
    await authService.restoreToken();

    await inspectStorage();
  }

  async function logout() {
    await authService.logout();

    await inspectStorage();
  }

  return (
    <AppScreen
      scrollable
      padding="lg"
      gap={4}
    >
      <AppText variant="h1">
        Secure Storage Test
      </AppText>

      <AppText color="secondary">
        Platform: {Platform.OS}
      </AppText>

      <AppButton
        disabled={loading}
        onPress={() => runTest(inspectStorage)}
      >
        Inspect Storage
      </AppButton>

      <AppButton
        variant="outline"
        disabled={loading}
        onPress={() => runTest(clearMemory)}
      >
        Clear Memory
      </AppButton>

      <AppButton
        variant="outline"
        disabled={loading}
        onPress={() => runTest(restoreToken)}
      >
        Restore Token
      </AppButton>

      <AppButton
        variant="destructive"
        disabled={loading}
        onPress={() => runTest(logout)}
      >
        Logout
      </AppButton>

      <AppCard>
        <AppText variant="h3">
          Result
        </AppText>

        <AppText selectable color="secondary">
          {result || "No operation executed"}
        </AppText>
      </AppCard>
    </AppScreen>
  );
}