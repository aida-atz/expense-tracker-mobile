import { QueryClient } from "@tanstack/react-query";

import { ApiError } from "@/shared/api";

const SECOND = 1000;

const MINUTE = 60 * SECOND;

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30 * SECOND,

        gcTime: 5 * MINUTE,

        retry: (failureCount, error) => {
          if (
            error instanceof ApiError &&
            typeof error.status === "number" &&
            error.status >= 400 &&
            error.status < 500
          ) {
            return false;
          }

          return failureCount < 2;
        },

        refetchOnWindowFocus: true,

        refetchOnReconnect: true,
      },

      mutations: {
        retry: false,
      },
    },
  });
}
