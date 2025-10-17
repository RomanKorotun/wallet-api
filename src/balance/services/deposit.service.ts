import { FastifyInstance } from "fastify";
import { DepositRequest } from "../schemas/deposit.schema";
import {
  checkDepositTransaction,
  saveTransaction,
} from "../repositories/transaction.repository";
import {
  findUserById,
  createUser,
  depositUserBalance,
} from "../repositories/user.repository";
import { Knex } from "../../types/knex.type";
import { TransactionEnum } from "../types";

export const depositService = async (
  fastify: FastifyInstance,
  body: DepositRequest
) => {
  try {
    const { userId, amount, transactionId } = body;

    const existingTransaction = await checkDepositTransaction(
      fastify.db,
      transactionId
    );
    if (existingTransaction) {
      return {
        status: "success",
        operation: TransactionEnum.DEPOSIT,
        amount: existingTransaction.amount,
      };
    }

    return await fastify.db.transaction(async (trx: Knex) => {
      let user = await findUserById(trx, userId);

      if (!user) {
        user = await createUser(trx, userId, amount);
      } else {
        user = await depositUserBalance(trx, userId, amount);
      }

      const newTransaction = await saveTransaction({
        db: trx,
        userId,
        amount,
        type: TransactionEnum.DEPOSIT,
        transactionId,
      });

      return {
        status: "success",
        operation: TransactionEnum.DEPOSIT,
        amount: newTransaction.amount,
      };
    });
  } catch (error) {
    throw fastify.httpErrors.internalServerError(
      "Під час поповнення балансу сталася помилка. Спробуйте ще раз"
    );
  }
};
