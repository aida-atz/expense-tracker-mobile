import type { AuthUser } from "../api";
export type LoginCredentials = {
  email: string;
  password: string;
};

export type RegisterCredentials = {
  name: string;
  email: string;
  password: string;
};

export type AuthSession = {
  user: AuthUser;
  accessToken: string;
};
