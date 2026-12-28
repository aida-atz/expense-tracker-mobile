import { useMemo } from "react";
import { Keyboard, View } from "react-native";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import AlertCircle from "lucide-react-native/icons/circle-alert";
import ArrowRight from "lucide-react-native/icons/arrow-right";
import { AppButton, AppIcon, AppInput, AppText } from "@/components/ui";
import Mail from "lucide-react-native/icons/mail";
import { useTheme } from "@/shared/theme";
import { PasswordInput } from "./PasswordInput";
import { loginSchema, type LoginFormValues } from "../schemas/login.schema";
import { createLoginFormStyles } from "./LoginForm.styles";
import type { LoginCredentials } from "../types/auth.types";

export type LoginFormProps = {
  onSubmit: (credentials: LoginCredentials) => void | Promise<void>;

  loading?: boolean;
  error?: string;
};

export function LoginForm({
  onSubmit,
  loading = false,
  error,
}: LoginFormProps) {
  const { theme } = useTheme();

  const styles = useMemo(() => createLoginFormStyles(theme), [theme]);

  const {
    control,
    handleSubmit,

    formState: { isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),

    defaultValues: {
      email: "",
      password: "",
    },

    mode: "onSubmit",
    reValidateMode: "onChange",

    shouldFocusError: false,
  });

  const isBusy = loading || isSubmitting;

  async function submit(values: LoginFormValues) {
    Keyboard.dismiss();

    await onSubmit(values);
  }

  return (
    <View style={styles.container}>
      {error ? (
        <View style={styles.errorContainer} accessibilityLiveRegion="polite">
          <AppIcon icon={AlertCircle} color="error" size="md" />

          <AppText variant="bodySmall" color="error" style={styles.errorText}>
            {error}
          </AppText>
        </View>
      ) : null}

      <View style={styles.fields}>
        <Controller
          control={control}
          name="email"
          render={({ field, fieldState }) => (
            <AppInput
              label="Email address"
              placeholder="you@example.com"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
              disabled={isBusy}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              required
              size="lg"
              leftIcon={({ color, size }) => (
                <AppIcon icon={Mail} colorOverride={color} size={size} />
              )}
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field, fieldState }) => (
            <PasswordInput
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
              disabled={isBusy}
              autoComplete="current-password"
              returnKeyType="go"
              onSubmitEditing={() => {
                if (!isBusy) {
                  void handleSubmit(submit)();
                }
              }}
              required
              size="lg"
            />
          )}
        />
      </View>

      <View style={styles.actions}>
        <AppButton
          fullWidth
          size="lg"
          loading={isBusy}
          loadingText="Signing in..."
          onPress={() => {
            if (!isBusy) {
              void handleSubmit(submit)();
            }
          }}
          rightIcon={({ color, size }) => (
            <AppIcon icon={ArrowRight} colorOverride={color} size={size} />
          )}
        >
          Sign In
        </AppButton>
      </View>
    </View>
  );
}
