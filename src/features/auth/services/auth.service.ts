import { ApiError, clearAccessToken, setAccessToken } from "@/shared/api";
import type { AuthUser, LoginRequest, RegisterRequest } from "../api";
import { authApi } from "../api";
import { authStorage } from "../storage";

import type { AuthSession } from "../types/auth.types";

export const authService = {
  async login(credentials: LoginRequest): Promise<AuthSession> {
    const response = await authApi.login(credentials);

    const { user, accessToken } = response.data ?? {};

    if (
      typeof accessToken !== "string" ||
      !accessToken.trim() ||
      !user ||
      typeof user.id !== "string" ||
      typeof user.email !== "string"
    ) {
      throw new ApiError({
        code: "UNKNOWN_ERROR",
        message: "Invalid authentication response.",
      });
    }

    await authStorage.saveToken(accessToken);

    setAccessToken(accessToken);

    return {
      user,
      accessToken,
    };
  },

  async register(credentials: RegisterRequest): Promise<AuthUser> {
    const response = await authApi.register(credentials);

    return response.data.user;
  },

  async logout(): Promise<void> {
    clearAccessToken();
    await authStorage.removeToken();
  },
  async restoreToken(): Promise<string | null> {
    const token = await authStorage.getToken();

    if (!token) {
      clearAccessToken();
      return null;
    }

    setAccessToken(token);

    return token;
  },
  async getCurrentUser(): Promise<AuthUser> {
    const response = await authApi.getCurrentUser();

    const user = response?.data?.user;

    if (
      !user ||
      typeof user.id !== "string" ||
      typeof user.email !== "string" ||
      typeof user.createdAt !== "string"
    ) {
      throw new ApiError({
        code: "UNKNOWN_ERROR",
        message: "Invalid user response.",
      });
    }

    return user;
  },
};
