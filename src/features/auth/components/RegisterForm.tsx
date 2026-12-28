import { AppButton, AppIcon, AppInput, AppText } from "@/components/ui";
import { useTheme } from "@/shared/theme";
import { zodResolver } from "@hookform/resolvers/zod";
import AlertCircle from "lucide-react-native/icons/circle-alert";
import ArrowRight from "lucide-react-native/icons/arrow-right";
import Mail from "lucide-react-native/icons/mail";
import User from "lucide-react-native/icons/user";
import { useMemo } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { Keyboard, View } from "react-native";
import {
  registerSchema,
  type RegisterFormValues,
} from "../schemas/register.schema";
import type { RegisterCredentials } from "../types/auth.types";
import { PasswordInput } from "./PasswordInput";
import { PasswordStrength } from "./PasswordStrength";
import { createRegisterFormStyles } from "./RegisterForm.styles";

export type RegisterFormProps = {
  onSubmit: (credentials: RegisterCredentials) => void | Promise<void>;

  loading?: boolean;
  error?: string;
};

export function RegisterForm({
  onSubmit,
  loading = false,
  error,
}: RegisterFormProps) {
  const { theme } = useTheme();

  const styles = useMemo(() => createRegisterFormStyles(theme), [theme]);

  const {
    control,
    handleSubmit,
    trigger,

    formState: { isSubmitting, isSubmitted },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),

    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },

    mode: "onSubmit",
    reValidateMode: "onChange",

    shouldFocusError: false,
  });

  const password = useWatch({
    control,
    name: "password",
  });

  const isBusy = loading || isSubmitting;

  async function submit(values: RegisterFormValues) {
    Keyboard.dismiss();

    const credentials: RegisterCredentials = {
      name: values.name,
      email: values.email,
      password: values.password,
    };

    await onSubmit(credentials);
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
          name="name"
          render={({ field, fieldState }) => (
            <AppInput
              label="Full name"
              placeholder="Enter your full name"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
              disabled={isBusy}
              autoComplete="name"
              autoCapitalize="words"
              required
              size="lg"
              leftIcon={({ color, size }) => (
                <AppIcon icon={User} size={size} colorOverride={color} />
              )}
            />
          )}
        />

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
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect={false}
              required
              size="lg"
              leftIcon={({ color, size }) => (
                <AppIcon icon={Mail} size={size} colorOverride={color} />
              )}
            />
          )}
        />

        <View style={styles.passwordGroup}>
          <Controller
            control={control}
            name="password"
            render={({ field, fieldState }) => (
              <PasswordInput
                label="Password"
                placeholder="Create a password"
                value={field.value}
                onChangeText={(value) => {
                  field.onChange(value);

                  if (isSubmitted) {
                    void trigger("confirmPassword");
                  }
                }}
                onBlur={field.onBlur}
                error={fieldState.error?.message}
                disabled={isBusy}
                autoComplete="new-password"
                required
                size="lg"
              />
            )}
          />

          <PasswordStrength password={password} />
        </View>

        <Controller
          control={control}
          name="confirmPassword"
          render={({ field, fieldState }) => (
            <PasswordInput
              label="Confirm password"
              placeholder="Repeat your password"
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
              disabled={isBusy}
              autoComplete="new-password"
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

      <AppButton
        fullWidth
        size="lg"
        loading={isBusy}
        loadingText="Creating account..."
        onPress={() => {
          if (!isBusy) {
            void handleSubmit(submit)();
          }
        }}
        rightIcon={({ color, size }) => (
          <AppIcon icon={ArrowRight} size={size} colorOverride={color} />
        )}
      >
        Create Account
      </AppButton>
    </View>
  );
}
