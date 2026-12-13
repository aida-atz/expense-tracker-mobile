import { AppScreen, AppText } from "@/shared/components";
import { useTheme } from "@/shared/theme";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { View } from "react-native";
import { AuthFooter, AuthHeader, LoginForm } from "../../components";
import { useAuth } from "../../hooks";
import type { LoginCredentials } from "../../types/auth.types";
import { getAuthErrorMessage } from "../../utils/getAuthErrorMessage";
import { createLoginScreenStyles } from "./LoginScreen.styles";
export function LoginScreen() {
  const router = useRouter();
  const { login, isInitializing, isAuthBusy } = useAuth();
  const { theme } = useTheme();

  const styles = useMemo(() => createLoginScreenStyles(theme), [theme]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState<string>();

  const [message, setMessage] = useState<string>();

  async function handleLogin(credentials: LoginCredentials) {
    if (isInitializing || isAuthBusy) {
      return;
    }

    setError("");
    setMessage("");

    try {
      await login(credentials);

      router.push("/auth-context-test");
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
