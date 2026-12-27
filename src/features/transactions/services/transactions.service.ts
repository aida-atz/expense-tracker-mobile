import { transactionsApi } from "../api";

import type {
  GetTransactionsParams,
  MonthlyReportData,
  TransactionDTO,
  TransactionListData,
  UpdateTransactionRequest,
} from "../api";
import {
  toCreateTransactionRequest,
  type ValidatedTransaction,
} from "../schemas/transaction.schema";
export const transactionsService = {
  async getTransactions(
    params: GetTransactionsParams = {},
    signal?: AbortSignal,
  ): Promise<TransactionListData> {
    const response = await transactionsApi.getTransactions(params, signal);

    return response.data;
  },
  async getTransaction(
    id: string,
    signal?: AbortSignal,
  ): Promise<TransactionDTO> {
    const response = await transactionsApi.getTransaction(id, signal);

    return response.data.transaction;
  },
  async getMonthlyReport(
    year: number,
    signal?: AbortSignal,
  ): Promise<MonthlyReportData> {
    const response = await transactionsApi.getMonthlyReport(year, signal);

    return response.data;
  },
  async createTransaction(values: ValidatedTransaction) {
    const body = toCreateTransactionRequest(values);

    const response = await transactionsApi.createTransaction(body);

    return response.data.transaction;
  },
  async updateTransaction(
    id: string,
    changes: UpdateTransactionRequest,
  ): Promise<TransactionDTO> {
    const response = await transactionsApi.updateTransaction(id, changes);

    return response.data.transaction;
  },
  async deleteTransaction(id: string): Promise<string> {
    const response = await transactionsApi.deleteTransaction(id);

    return response.data.transaction.id;
  },
};
