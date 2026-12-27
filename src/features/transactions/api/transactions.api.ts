import { apiClient } from "@/shared/api";

import type {
  GetTransactionsParams,
  MonthlyReportResponse,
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

  async getMonthlyReport(
    year: number,
    signal?: AbortSignal,
  ): Promise<MonthlyReportResponse> {
    const response = await apiClient.get<MonthlyReportResponse>(
      "/transactions/reports/monthly",
      {
        params: { year },
        signal,
      },
    );

    return response.data;
  },
};
