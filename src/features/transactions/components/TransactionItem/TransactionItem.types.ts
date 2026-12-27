import type { TransactionDTO } from "../../api";

export type TransactionItemProps = {
  transaction: TransactionDTO;
  showDate?: boolean;
  onPress?: (transactionId: string) => void;
};
