import { FastifyPluginAsync } from "fastify";
import { JsonSchemaToTsProvider } from "@fastify/type-provider-json-schema-to-ts";
import { depositSchema } from "../schemas/deposit.schema";
import { depositService } from "../services/deposit.service";
import { handleHttpError } from "../utils/error-handler";
import { TransactionEnum } from "../types";

const depositRoute: FastifyPluginAsync = async (fastify) => {
  const route = fastify.withTypeProvider<JsonSchemaToTsProvider>();

  route.post("/deposits", { schema: depositSchema }, async (request, reply) => {
    try {
      const result = await depositService(fastify, request.body);
      return reply.status(201).send(result);
    } catch (error) {
      const { statusCode, payload } = handleHttpError(
        fastify,
        error,
        TransactionEnum.DEPOSIT
      );
      return reply.status(statusCode).send(payload);
    }
  });
};

export default depositRoute;
