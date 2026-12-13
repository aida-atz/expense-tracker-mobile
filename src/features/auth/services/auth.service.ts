import { ApiError, clearAccessToken, setAccessToken } from "@/shared/api";

import { authApi } from "../api";

import type { AuthUser, LoginRequest, RegisterRequest } from "../api";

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

  logout(): void {
    clearAccessToken();
  },
};
