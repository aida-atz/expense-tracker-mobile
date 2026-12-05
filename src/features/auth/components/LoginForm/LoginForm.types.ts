import type { LoginCredentials } from "../../types/auth.types";

export type LoginFormProps = {
  onSubmit: (credentials: LoginCredentials) => void | Promise<void>;

  loading?: boolean;
  error?: string;
};
