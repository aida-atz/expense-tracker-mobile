import type { RegisterCredentials } from "../../types/auth.types";

export type RegisterFormProps = {
  onSubmit: (credentials: RegisterCredentials) => void | Promise<void>;

  loading?: boolean;
  error?: string;
};
