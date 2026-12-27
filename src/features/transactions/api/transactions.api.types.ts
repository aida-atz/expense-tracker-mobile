export type TransactionType = "INCOME" | "EXPENSE";

export type TransactionCategoryDTO = {
  id: string;
  name: string;
  type: TransactionType;
};

export type TransactionDTO = {
  id: string;
  amount: string;
  description: string | null;
  categoryId: string;
  userId: string;
  createdAt: string;
  category: TransactionCategoryDTO;
};

export type TransactionPagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

export type TransactionListData = {
  transactions: TransactionDTO[];
  pagination: TransactionPagination;
};

export type TransactionsResponse = {
  status: "success";
  data: TransactionListData;
};

export type GetTransactionsParams = {
  page?: number;
  limit?: number;
  type?: TransactionType;
  categoryId?: string;
  startDate?: string;
  endDate?: string;
  search?: string;
  sortBy?: "createdAt" | "amount";
  sortOrder?: "asc" | "desc";
};
export type MonthlyReportItem = {
  month: number;
  income: string;
  expense: string;
  balance: string;
};

export type MonthlyReportData = {
  year: number;
  months: MonthlyReportItem[];
};

export type MonthlyReportResponse = {
  status: "success";
  data: MonthlyReportData;
};
export type CreateTransactionRequest = {
  amount: number;
  categoryId: string;
  description?: string;
};
export type TransactionResponse = {
  status: "success";

  data: {
    transaction: TransactionDTO;
  };
};
export type CreateTransactionResponse = TransactionResponse;
export type UpdateTransactionRequest = {
  amount?: number;
  categoryId?: string;
  description?: string;
};

export type UpdateTransactionResponse = TransactionResponse;
export type DeleteTransactionResponse = {
  status: "success";

  data: {
    transaction: Pick<TransactionDTO, "id">;
  };
};
