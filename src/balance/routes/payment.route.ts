import { FastifyPluginAsync } from "fastify";
import { JsonSchemaToTsProvider } from "@fastify/type-provider-json-schema-to-ts";
import { paymentSchema } from "../schemas/payment.schema";
import { paymentService } from "../services/payment.service";
import { TransactionEnum } from "../types";
import { handleHttpError } from "../utils/error-handler";

const paymentRoute: FastifyPluginAsync = async (fastify) => {
  const route = fastify.withTypeProvider<JsonSchemaToTsProvider>();

  route.post("/payments", { schema: paymentSchema }, async (request, reply) => {
    try {
      const result = await paymentService(fastify, request.body);
      return reply.status(201).send(result);
    } catch (error) {
      const { statusCode, payload } = handleHttpError(
        fastify,
        error,
        TransactionEnum.PAYMENT
      );
      return reply.status(statusCode).send(payload);
    }
  });
};

export default paymentRoute;
