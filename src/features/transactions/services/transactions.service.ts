import { transactionsApi } from "../api";

import type {
  GetTransactionsParams,
  MonthlyReportData,
  TransactionListData,
} from "../api";

export const transactionsService = {
  async getTransactions(
    params: GetTransactionsParams = {},
    signal?: AbortSignal,
  ): Promise<TransactionListData> {
    const response = await transactionsApi.getTransactions(params, signal);

    return response.data;
  },

  async getMonthlyReport(
    year: number,
    signal?: AbortSignal,
  ): Promise<MonthlyReportData> {
    const response = await transactionsApi.getMonthlyReport(year, signal);

    return response.data;
  },
};
