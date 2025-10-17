import Fastify, { FastifyServerOptions } from "fastify";
import configPlugin from "./config";
import knexPlugin from "./plugins/knex.plugin";
import sensiblePlugin from "./plugins/sensible.plugin";
import corsPlugin from "./plugins/cors.plugin";
import swaggerPlugin from "./plugins/swagger.plugin";
import depositRoute from "./balance/routes/deposit.route";
import paymentRoute from "./balance/routes/payment.route";

export type AppOptions = Partial<FastifyServerOptions>;

const buildApp = async (options: AppOptions = {}) => {
  const fastify = Fastify(options);
  await fastify.register(configPlugin);
  await fastify.register(corsPlugin);
  await fastify.register(knexPlugin);
  await fastify.register(sensiblePlugin);
  await fastify.register(swaggerPlugin);
  await fastify.register(depositRoute);
  await fastify.register(paymentRoute);

  return fastify;
};

export default buildApp;
