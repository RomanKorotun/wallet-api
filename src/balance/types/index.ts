import { Knex } from "../../types/knex.type";

export enum TransactionEnum {
  DEPOSIT = "deposit",
  PAYMENT = "payment",
}

export interface SaveTransactionParams {
  db: Knex;
  userId: number;
  amount: number;
  type: TransactionEnum;
  transactionId?: string;
  paymentId?: string;
}
