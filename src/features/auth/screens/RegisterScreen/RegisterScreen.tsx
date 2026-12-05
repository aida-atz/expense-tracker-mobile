import { useMemo, useState } from "react";
import { View } from "react-native";

import { useRouter } from "expo-router";

import { AppScreen, AppText } from "@/shared/components";

import { useTheme } from "@/shared/theme";

import { AuthFooter, AuthHeader, RegisterForm } from "../../components";

import type { RegisterCredentials } from "../../types/auth.types";

import { createRegisterScreenStyles } from "./RegisterScreen.styles";

export function RegisterScreen() {
  const router = useRouter();

  const { theme } = useTheme();

  const styles = useMemo(() => createRegisterScreenStyles(theme), [theme]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState<string>();

  const [message, setMessage] = useState<string>();

  async function handleRegister(credentials: RegisterCredentials) {
    if (loading) {
      return;
    }

    setLoading(true);
    setError(undefined);
    setMessage(undefined);

    try {
      // Simulated API request
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 1500);
      });

      // Simulate duplicate email error
      if (credentials.email.toLowerCase() === "existing@example.com") {
        setError("An account with this email already exists.");

        return;
      }

      setMessage(
        "Registration form submitted successfully. API integration is pending.",
      );
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppScreen
      scrollable
      keyboardAvoiding
      padding="lg"
      gap={8}
      maxContentWidth={480}
      contentStyle={styles.content}
    >
      <AuthHeader
        title="Create your account."
        description="Build better financial habits, starting today."
      />

      <View style={styles.formSection}>
        <RegisterForm
          onSubmit={handleRegister}
          loading={loading}
          error={error}
        />

        {message ? (
          <AppText
            variant="bodySmall"
            color="success"
            align="center"
            accessibilityLiveRegion="polite"
          >
            {message}
          </AppText>
        ) : null}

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
