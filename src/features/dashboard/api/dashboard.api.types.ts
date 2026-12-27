export type FinancialSummaryDTO = {
  totalIncome: string;

  totalExpense: string;

  balance: string;
};

export type FinancialSummaryResponse = {
  status: "success";

  data: FinancialSummaryDTO;
};
