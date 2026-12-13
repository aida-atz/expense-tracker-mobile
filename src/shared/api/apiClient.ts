import axios from "axios";
import { API_CONFIG } from "./api.config";
import { normalizeApiError } from "./normalizeApiError";
import { getAccessToken } from "./tokenManager";

export const apiClient = axios.create({
  baseURL: API_CONFIG.baseURL,

  timeout: API_CONFIG.timeout,

  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    const isRelativeEndpoint =
      typeof config.url === "string" &&
      config.url.startsWith("/") &&
      !config.url.startsWith("//") &&
      !config.url.includes("\\") &&
      config.baseURL === API_CONFIG.baseURL;

    if (!isRelativeEndpoint) {
      throw new Error("Only internal API endpoints are allowed");
    }

    if (token) {
      config.headers.set("Authorization", `Bearer ${token}`);
    }

    return config;
  },

  (error) => {
    return Promise.reject(error);
  },
);

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },

  (error: unknown) => {
    return Promise.reject(normalizeApiError(error));
  },
);
