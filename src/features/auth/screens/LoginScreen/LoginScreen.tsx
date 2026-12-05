import { useMemo, useState } from "react";

import { useRouter } from "expo-router";
import { View } from "react-native";

import { AppScreen, AppText } from "@/shared/components";

import { useTheme } from "@/shared/theme";

import { AuthFooter, AuthHeader, LoginForm } from "../../components";

import type { LoginCredentials } from "../../types/auth.types";

import { createLoginScreenStyles } from "./LoginScreen.styles";

export function LoginScreen() {
  const router = useRouter();

  const { theme } = useTheme();

  const styles = useMemo(() => createLoginScreenStyles(theme), [theme]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState<string>();

  const [message, setMessage] = useState<string>();

  async function handleLogin(credentials: LoginCredentials) {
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

      // Test error handling with fictional data.
      if (credentials.email.toLowerCase() === "error@example.com") {
        setError("Invalid email or password.");
        return;
      }

      setMessage("Form submitted successfully. API integration is pending.");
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
        title="Welcome back."
        description="Sign in to take control of your finances."
      />

      <View style={styles.formSection}>
        <LoginForm onSubmit={handleLogin} loading={loading} error={error} />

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
          text="Don't have an account?"
          actionLabel="Sign up"
          disabled={loading}
          onAction={() => router.push("/register")}
        />
      </View>
    </AppScreen>
  );
}
