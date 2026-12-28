import { QueryClient } from "@tanstack/react-query";

import { ApiError } from "@/shared/api";

const SECOND = 1000;
const MINUTE = 60 * SECOND;

const MAX_RETRIES = 2;

function shouldRetry(failureCount: number, error: unknown): boolean {
  if (failureCount >= MAX_RETRIES) {
    return false;
  }

  if (!(error instanceof ApiError)) {
    return false;
  }

  switch (error.code) {
    case "NETWORK_ERROR":
    case "TIMEOUT":
      return true;

    case "SERVER_ERROR":
      return (
        error.status === 500 ||
        error.status === 502 ||
        error.status === 503 ||
        error.status === 504
      );

    default:
      return false;
  }
}

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30 * SECOND,

        gcTime: 5 * MINUTE,

        retry: shouldRetry,

        refetchOnWindowFocus: true,

        refetchOnReconnect: true,
      },

      mutations: {
        retry: false,
      },
    },
  });
}
