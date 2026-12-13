import { AppScreen, AppText } from "@/shared/components";
import { useTheme } from "@/shared/theme";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { View } from "react-native";
import { AuthFooter, AuthHeader, RegisterForm } from "../../components";
import { authService } from "../../services";
import type { RegisterCredentials } from "../../types/auth.types";
import { getAuthErrorMessage } from "../../utils/getAuthErrorMessage";
import { createRegisterScreenStyles } from "./RegisterScreen.styles";
export function RegisterScreen() {
  const router = useRouter();

  const { theme } = useTheme();

  const styles = useMemo(() => createRegisterScreenStyles(theme), [theme]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState<string>();

  const [message, setMessage] = useState<string>();

  async function handleRegister(credentials: RegisterCredentials) {
    if (loading) return;

    setLoading(true);
    setError("");
    setMessage("");

    try {
      await authService.register({
        email: credentials.email,
        password: credentials.password,
      });

      setMessage("Account created successfully!");
    } catch (error) {
      setError(getAuthErrorMessage(error, "register"));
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
