import { transactionsApi } from "../api";

import type { GetTransactionsParams, TransactionListData } from "../api";

export const transactionsService = {
  async getTransactions(
    params: GetTransactionsParams = {},
    signal?: AbortSignal,
  ): Promise<TransactionListData> {
    const response = await transactionsApi.getTransactions(params, signal);

    return response.data;
  },
};
