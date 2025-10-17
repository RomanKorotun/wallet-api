import { FromSchema } from "json-schema-to-ts";

export const depositSchema = {
  tags: ["balance"],
  summary: "Balance top-up",
  description: "Schema for validating deposit (balance top-up) requests",
  body: {
    type: "object",
    required: ["userId", "amount", "transactionId"],
    additionalProperties: false,
    properties: {
      userId: { type: "integer", minimum: 1, example: 1 },
      amount: {
        type: "number",
        minimum: 0.01,
        multipleOf: 0.01,
        example: 75.25,
      },
      transactionId: { type: "string", example: "TXN1234567890" },
    },
  },
  response: {
    201: {
      description: "Successful deposit response",
      type: "object",
      required: ["status", "operation", "amount"],
      properties: {
        status: {
          type: "string",
          example: "success",
        },
        operation: {
          type: "string",
          example: "deposit",
        },
        amount: {
          type: "number",
          example: 100.5,
        },
      },
    },
    500: {
      description: "Internal server error response",
      type: "object",
      required: ["status", "operation", "message"],
      properties: {
        status: {
          type: "string",
          example: "failed",
        },
        operation: {
          type: "string",
          example: "deposit",
        },
        message: {
          type: "string",
          example:
            "Під час поповнення балансу сталася помилка. Спробуйте ще раз.",
        },
      },
    },
  },
} as const;

export type DepositRequest = FromSchema<typeof depositSchema.body>;
