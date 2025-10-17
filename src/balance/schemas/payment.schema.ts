import { FromSchema } from "json-schema-to-ts";

export const paymentSchema = {
  tags: ["balance"],
  summary: "Balance payment",
  description: "Schema for validating payment (debit from balance) requests",
  body: {
    type: "object",
    required: ["userId", "amount", "paymentId"],
    additionalProperties: false,
    properties: {
      userId: { type: "integer", minimum: 1, example: 1 },
      amount: {
        type: "number",
        minimum: 0.01,
        multipleOf: 0.01,
        example: 75.25,
      },
      paymentId: { type: "string", example: "PAY1234567890" },
    },
  },
  response: {
    201: {
      description: "Successful payment response",
      type: "object",
      required: ["status", "operation", "amount"],
      properties: {
        status: { type: "string", example: "success" },
        operation: { type: "string", example: "payment" },
        amount: { type: "number", example: 75.25 },
      },
    },
    400: {
      description: "Bad request response",
      type: "object",
      required: ["status", "operation", "message"],
      properties: {
        status: { type: "string", example: "failed" },
        operation: { type: "string", example: "payment" },
        message: { type: "string", example: "Недостатньо коштів на балансі" },
      },
    },
    404: {
      description: "User not found response",
      type: "object",
      required: ["status", "operation", "message"],
      properties: {
        status: { type: "string", example: "failed" },
        operation: { type: "string", example: "payment" },
        message: { type: "string", example: "Користувача не знайдено" },
      },
    },
    500: {
      description: "Internal server error response",
      type: "object",
      required: ["status", "operation", "message"],
      properties: {
        status: { type: "string", example: "failed" },
        operation: { type: "string", example: "payment" },
        message: {
          type: "string",
          example: "Під час зняття коштів сталася помилка. Спробуйте ще раз",
        },
      },
    },
  },
} as const;

export type PaymentRequest = FromSchema<typeof paymentSchema.body>;
