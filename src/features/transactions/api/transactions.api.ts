import { apiClient } from "@/shared/api";

import type {
  GetTransactionsParams,
  TransactionsResponse,
} from "./transactions.api.types";

export const transactionsApi = {
  async getTransactions(
    params: GetTransactionsParams = {},
    signal?: AbortSignal,
  ): Promise<TransactionsResponse> {
    const response = await apiClient.get<TransactionsResponse>(
      "/transactions",
      {
        params,
        signal,
      },
    );

    return response.data;
  },
};
