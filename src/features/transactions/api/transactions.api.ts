import { apiClient } from "@/shared/api";

import type {
  CreateTransactionRequest,
  CreateTransactionResponse,
  DeleteTransactionResponse,
  GetTransactionsParams,
  MonthlyReportData,
  MonthlyReportResponse,
  TransactionDTO,
  TransactionListData,
  TransactionResponse,
  TransactionsResponse,
  UpdateTransactionRequest,
  UpdateTransactionResponse,
} from "./transactions.api.types";

export const transactionsApi = {
  async getTransactions(
    params: GetTransactionsParams = {},
    signal?: AbortSignal,
  ): Promise<TransactionListData> {
    const { data } = await apiClient.get<TransactionsResponse>(
      "/transactions",
      {
        params,
        signal,
      },
    );

    return data.data;
  },

  async getTransaction(
    id: string,
    signal?: AbortSignal,
  ): Promise<TransactionDTO> {
    const { data } = await apiClient.get<TransactionResponse>(
      `/transactions/${encodeURIComponent(id)}`,
      { signal },
    );

    return data.data.transaction;
  },

  async getMonthlyReport(
    year: number,
    signal?: AbortSignal,
  ): Promise<MonthlyReportData> {
    const { data } = await apiClient.get<MonthlyReportResponse>(
      "/transactions/reports/monthly",
      {
        params: { year },
        signal,
      },
    );

    return data.data;
  },

  async createTransaction(
    body: CreateTransactionRequest,
  ): Promise<TransactionDTO> {
    const { data } = await apiClient.post<CreateTransactionResponse>(
      "/transactions",
      body,
    );

    return data.data.transaction;
  },

  async updateTransaction(
    id: string,
    body: UpdateTransactionRequest,
  ): Promise<TransactionDTO> {
    const { data } = await apiClient.patch<UpdateTransactionResponse>(
      `/transactions/${encodeURIComponent(id)}`,
      body,
    );

    return data.data.transaction;
  },

  async deleteTransaction(id: string): Promise<string> {
    const { data } = await apiClient.delete<DeleteTransactionResponse>(
      `/transactions/${encodeURIComponent(id)}`,
    );

    return data.data.transaction.id;
  },
};
