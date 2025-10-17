import { FastifyInstance } from "fastify";
import { TransactionEnum } from "../types";

export const handleHttpError = (
  fastify: FastifyInstance,
  error: unknown,
  operation: TransactionEnum
) => {
  if (error instanceof fastify.httpErrors.HttpError) {
    return {
      statusCode: error.statusCode,
      payload: {
        status: "failed",
        operation,
        message: error.message,
      },
    };
  }

  return {
    statusCode: 500,
    payload: {
      status: "failed",
      operation,
      message: "Сталася непередбачена помилка",
    },
  };
};
