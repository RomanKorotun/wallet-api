import { FastifyInstance } from "fastify";
import { PaymentRequest } from "../schemas/payment.schema";
import {
  checkPaymentTransaction,
  saveTransaction,
} from "../repositories/transaction.repository";
import {
  findUserById,
  paymentUserBalance,
} from "../repositories/user.repository";
import { Knex } from "../../types/knex.type";
import { TransactionEnum } from "../types";

export const paymentService = async (
  fastify: FastifyInstance,
  body: PaymentRequest
) => {
  try {
    const { userId, amount, paymentId } = body;

    const existingTransaction = await checkPaymentTransaction(
      fastify.db,
      paymentId
    );
    if (existingTransaction) {
      return {
        status: "success",
        operation: TransactionEnum.PAYMENT,
        amount: existingTransaction.amount,
      };
    }

    return await fastify.db.transaction(async (trx: Knex) => {
      const user = await findUserById(trx, userId);

      if (!user) {
        throw fastify.httpErrors.notFound("Користувача не знайдено");
      }

      if (user.balance < amount) {
        throw fastify.httpErrors.badRequest("Недостатньо коштів на балансі");
      }

      const newTransaction = await saveTransaction({
        db: trx,
        userId,
        amount,
        type: TransactionEnum.PAYMENT,
        paymentId,
      });

      await paymentUserBalance(trx, userId, amount);

      return {
        status: "success",
        operation: TransactionEnum.PAYMENT,
        amount: newTransaction.amount,
      };
    });
  } catch (error) {
    if (error instanceof fastify.httpErrors.HttpError) {
      throw error;
    }
    throw fastify.httpErrors.internalServerError(
      "Під час зняття коштів сталася помилка. Спробуйте ще раз"
    );
  }
};
