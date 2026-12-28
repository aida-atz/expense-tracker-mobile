import { useState } from "react";
import { View } from "react-native";
import { useRouter } from "expo-router";

import { AppScreen, AppText } from "@/components/ui";
import { useTheme } from "@/shared/theme";

import {
  AuthFooter,
  AuthHeader,
  RegisterForm,
} from "../components";

import { useAuth } from "../context/AuthContext";

import type { RegisterCredentials } from "../types/auth.types";

import { getAuthErrorMessage } from "../utils/getAuthErrorMessage";

export function RegisterScreen() {
  const router = useRouter();
  const { theme } = useTheme();

  const { register, isInitializing, isAuthBusy } = useAuth();

  const [error, setError] = useState<string>();
  const [message, setMessage] = useState<string>();

  const loading = isInitializing || isAuthBusy;

  async function handleRegister(
    credentials: RegisterCredentials,
  ) {
    if (loading) return;

    setError(undefined);
    setMessage(undefined);

    try {
      await register(credentials);

      setMessage("Account created successfully!");
    } catch (error) {
      setError(getAuthErrorMessage(error, "register"));
    }
  }

  return (
    <AppScreen
      scrollable
      keyboardAvoiding
      padding="lg"
      gap={8}
      maxContentWidth={480}
      contentStyle={{ justifyContent: "center" }}
    >
      <AuthHeader
        title="Create your account."
        description="Build better financial habits, starting today."
      />

      <View style={{ gap: theme.spacing[6] }}>
        <RegisterForm
          onSubmit={handleRegister}
          loading={loading}
          error={error}
        />

        {message && (
          <AppText
            variant="bodySmall"
            color="success"
            align="center"
            accessibilityLiveRegion="polite"
          >
            {message}
          </AppText>
        )}

        <AuthFooter
          text="Already have an account?"
          actionLabel="Sign in"
          disabled={loading}
          onAction={() => router.replace("/login")}
        />
      </View>
    </AppScreen>
  );
}