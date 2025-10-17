import { Knex } from "../../types/knex.type";
import { SaveTransactionParams } from "../types";

export const checkDepositTransaction = async (
  db: Knex,
  transactionId: string
) => {
  return await db("transaction")
    .where({ transaction_id: transactionId })
    .first();
};

export const checkPaymentTransaction = async (db: Knex, paymentId: string) => {
  return await db("transaction").where({ payment_id: paymentId }).first();
};

export const saveTransaction = async ({
  db,
  userId,
  amount,
  type,
  transactionId,
  paymentId,
}: SaveTransactionParams) => {
  const [transaction] = await db("transaction")
    .insert({
      user_id: userId,
      amount,
      type,
      transaction_id: transactionId || null,
      payment_id: paymentId || null,
    })
    .returning("*");

  return transaction;
};
