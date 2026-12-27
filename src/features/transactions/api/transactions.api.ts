import { apiClient } from "@/shared/api";

import type {
  CreateTransactionRequest,
  CreateTransactionResponse,
  DeleteTransactionResponse,
  GetTransactionsParams,
  MonthlyReportResponse,
  TransactionResponse,
  TransactionsResponse,
  UpdateTransactionRequest,
  UpdateTransactionResponse,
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
  async getTransaction(
    id: string,
    signal?: AbortSignal,
  ): Promise<TransactionResponse> {
    const response = await apiClient.get<TransactionResponse>(
      `/transactions/${encodeURIComponent(id)}`,
      {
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
  async createTransaction(
    body: CreateTransactionRequest,
  ): Promise<CreateTransactionResponse> {
    const response = await apiClient.post<CreateTransactionResponse>(
      "/transactions",
      body,
    );

    return response.data;
  },
  async updateTransaction(
    id: string,
    body: UpdateTransactionRequest,
  ): Promise<UpdateTransactionResponse> {
    const response = await apiClient.patch<UpdateTransactionResponse>(
      `/transactions/${encodeURIComponent(id)}`,
      body,
    );

    return response.data;
  },
  async deleteTransaction(id: string): Promise<DeleteTransactionResponse> {
    const response = await apiClient.delete<DeleteTransactionResponse>(
      `/transactions/${encodeURIComponent(id)}`,
    );

    return response.data;
  },
};
