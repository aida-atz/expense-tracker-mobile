import { create, isAxiosError } from "axios";
import { normalizeApiError } from "./normalizeApiError";

import {
  getAccessToken,
  getSessionVersion,
  notifySessionExpired,
} from "./tokenManager";

const apiUrl = process.env.EXPO_PUBLIC_API_URL;

if (!apiUrl?.trim()) {
  throw new Error("EXPO_PUBLIC_API_URL is not defined");
}

const API_CONFIG = {
  baseURL: apiUrl.trim().replace(/\/+$/, ""),
  timeout: 10_000,
} as const;

const publicEndpoints = new Set(["/auth/login", "/auth/register"]);

const requestSessions = new WeakMap<object, number>();
export const apiClient = create({
  baseURL: API_CONFIG.baseURL,

  timeout: API_CONFIG.timeout,

  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const url = config.url;

    if (
      typeof url !== "string" ||
      !url.startsWith("/") ||
      url.startsWith("//") ||
      url.includes("\\") ||
      config.baseURL !== API_CONFIG.baseURL
    ) {
      throw new Error("Only internal API endpoints are allowed");
    }

    const pathname = url.split(/[?#]/)[0];

    const token = getAccessToken();

    if (token && !publicEndpoints.has(pathname)) {
      config.headers.set("Authorization", `Bearer ${token}`);

      requestSessions.set(config, getSessionVersion());
    }

    return config;
  },

  (error: unknown) => {
    throw error;
  },

  {
    synchronous: true,
  },
);

apiClient.interceptors.response.use(
  (response) => response,

  (error: unknown) => {
    if (isAxiosError(error) && error.response?.status === 401 && error.config) {
      const version = requestSessions.get(error.config);

      if (version !== undefined) {
        notifySessionExpired(version);
      }
    }

    return Promise.reject(normalizeApiError(error));
  },
);
