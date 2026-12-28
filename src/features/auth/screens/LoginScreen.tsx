import { useState } from "react";
import { View } from "react-native";
import { useRouter } from "expo-router";

import { AppScreen } from "@/components/ui";
import { useTheme } from "@/shared/theme";

import {
  AuthFooter,
  AuthHeader,
  LoginForm,
} from "../components";

import { useAuth } from "../context/AuthContext";

import type { LoginCredentials } from "../types/auth.types";

import { getAuthErrorMessage } from "../utils/getAuthErrorMessage";

export function LoginScreen() {
  const router = useRouter();
  const { theme } = useTheme();

  const { login, isInitializing, isAuthBusy } = useAuth();

  const [error, setError] = useState<string>();

  const loading = isInitializing || isAuthBusy;

  async function handleLogin(credentials: LoginCredentials) {
    if (loading) return;

    setError(undefined);

    try {
      await login(credentials);
    } catch (error) {
      setError(getAuthErrorMessage(error, "login"));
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
        title="Welcome back."
        description="Sign in to take control of your finances."
      />

      <View style={{ gap: theme.spacing[6] }}>
        <LoginForm
          onSubmit={handleLogin}
          loading={loading}
          error={error}
        />

        <AuthFooter
          text="Don't have an account?"
          actionLabel="Sign up"
          disabled={loading}
          onAction={() => router.push("/register")}
        />
      </View>
    </AppScreen>
  );
}