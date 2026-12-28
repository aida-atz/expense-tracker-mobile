import { createContext, useContext } from "react";

import type { AuthUser } from "../api";

import type {
  LoginCredentials,
  RegisterCredentials,
} from "../types/auth.types";

export type AuthStatus = "initializing" | "authenticated" | "unauthenticated";

export type AuthContextValue = {
  user: AuthUser | null;

  status: AuthStatus;

  isAuthenticated: boolean;
  isInitializing: boolean;
  isAuthBusy: boolean;

  initializationError: string | null;

  login: (credentials: LoginCredentials) => Promise<void>;

  register: (credentials: RegisterCredentials) => Promise<void>;

  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
);

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
