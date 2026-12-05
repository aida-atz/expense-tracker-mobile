import type { LoginCredentials } from "../../types/auth.types";

export type LoginFormErrors = Partial<Record<keyof LoginCredentials, string>>;

export type LoginFormProps = {
  onSubmit: (credentials: LoginCredentials) => void;

  loading?: boolean;
  error?: string;
};
