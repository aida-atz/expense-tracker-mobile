import type {
  RegisterCredentials,
  RegisterFormValues,
} from "../../types/auth.types";

export type RegisterFormErrors = Partial<
  Record<keyof RegisterFormValues, string>
>;

export type RegisterFormProps = {
  onSubmit: (credentials: RegisterCredentials) => void | Promise<void>;

  loading?: boolean;
  error?: string;
};
