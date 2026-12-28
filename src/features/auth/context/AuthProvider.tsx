import {
  ApiError,
  clearAccessToken,
  subscribeToSessionExpired,
} from "@/shared/api";
import { useToast } from "@/shared/toast";
import type { PropsWithChildren } from "react";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import type { AuthUser } from "../api";
import { authService } from "../auth.service";

import type {
  LoginCredentials,
  RegisterCredentials,
} from "../types/auth.types";

import {
  AuthContext,
  type AuthContextValue,
  type AuthStatus,
} from "./AuthContext";
export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const { showToast } = useToast();
  const [status, setStatus] = useState<AuthStatus>("initializing");

  const [isAuthBusy, setIsAuthBusy] = useState(false);

  const [initializationError, setInitializationError] = useState<string | null>(
    null,
  );

  const operationRef = useRef(false);
  useEffect(() => {
    let active = true;

    async function initializeAuth() {
      try {
        const token = await authService.restoreToken();

        if (!active) return;

        if (!token) {
          setUser(null);
          setStatus("unauthenticated");
          return;
        }

        const currentUser = await authService.getCurrentUser();

        if (!active) return;

        setUser(currentUser);
        setStatus("authenticated");
      } catch (error) {
        if (!active) return;

        clearAccessToken();

        if (error instanceof ApiError && error.status === 401) {
          try {
            await authService.logout();
          } catch {
            if (active) {
              setInitializationError("Unable to clear the saved session.");
            }
          }
        } else {
          setInitializationError("Unable to restore your session.");
        }

        if (!active) return;

        setUser(null);
        setStatus("unauthenticated");
      }
    }

    void initializeAuth();

    return () => {
      active = false;
    };
  }, []);
  const runAuthOperation = useCallback(
    async (operation: () => Promise<void>) => {
      if (operationRef.current || status === "initializing") {
        throw new Error("Authentication is busy.");
      }

      operationRef.current = true;
      setIsAuthBusy(true);

      try {
        await operation();
      } finally {
        operationRef.current = false;
        setIsAuthBusy(false);
      }
    },
    [status],
  );

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      await runAuthOperation(async () => {
        if (status === "authenticated") {
          throw new Error("Already authenticated.");
        }

        const session = await authService.login(credentials);

        setUser(session.user);
        setInitializationError(null);
        setStatus("authenticated");
      });
    },
    [runAuthOperation, status],
  );

  const register = useCallback(
    async (credentials: RegisterCredentials) => {
      await runAuthOperation(async () => {
        await authService.register({
          email: credentials.email,
          password: credentials.password,
        });
      });
    },
    [runAuthOperation],
  );
  const logout = useCallback(async () => {
    await runAuthOperation(async () => {
      try {
        await authService.logout();

        setInitializationError(null);
      } catch (error) {
        setInitializationError("Unable to clear the saved session.");

        throw error;
      } finally {
        setUser(null);
        setStatus("unauthenticated");
      }
    });
  }, [runAuthOperation]);
  useLayoutEffect(() => {
    if (status !== "authenticated") {
      return;
    }

    const unsubscribe = subscribeToSessionExpired(() => {
      if (operationRef.current) {
        return;
      }

      async function handleSessionExpired() {
        try {
          await logout();

          showToast({
            variant: "warning",
            title: "Session expired",
            message: "Please sign in again to continue.",
            duration: 5000,
          });
        } catch {
          showToast({
            variant: "error",
            title: "Session expired",
            message: "Unable to clear the saved session.",
            duration: 5000,
          });
        }
      }

      void handleSessionExpired();
    });

    return unsubscribe;
  }, [status, logout, showToast]);
  const isAuthenticated = status === "authenticated";

  const isInitializing = status === "initializing";

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      status,
      isAuthenticated,
      isInitializing,
      isAuthBusy,
      initializationError,
      login,
      register,
      logout,
    }),
    [
      user,
      status,
      isAuthenticated,
      isInitializing,
      isAuthBusy,
      initializationError,
      login,
      register,
      logout,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
