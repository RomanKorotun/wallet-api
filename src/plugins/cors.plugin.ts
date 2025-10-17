import fp from "fastify-plugin";
import fastifyCors from "@fastify/cors";

const pluginName = "cors-plugin";

export default fp(
  async (fastify) => {
    await fastify.register(fastifyCors, {
      origin: true,
      credentials: true,
    });
    fastify.log.info("CORS configured");
  },
  {
    name: pluginName,
  }
);
