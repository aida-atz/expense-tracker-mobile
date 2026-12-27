import type { TransactionType } from "../../api";

export type MonthlySummaryCardProps = {
  year: number;

  month: number;

  type: TransactionType;

  amount: string;

  previousAmount?: string;
};
