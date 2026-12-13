const apiUrl = process.env.EXPO_PUBLIC_API_URL;

if (!apiUrl?.trim()) {
  throw new Error("EXPO_PUBLIC_API_URL is not defined");
}

export const API_CONFIG = {
  baseURL: apiUrl.trim().replace(/\/+$/, ""),
  timeout: 10000,
} as const;
