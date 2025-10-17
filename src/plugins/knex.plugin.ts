import fp from "fastify-plugin";
import knex from "knex";

export default fp(async (fastify) => {
  const db = knex({
    client: "pg",
    connection: {
      host: fastify.config.POSTGRES_HOST,
      user: fastify.config.POSTGRES_USER,
      password: fastify.config.POSTGRES_PASSWORD,
      database: fastify.config.POSTGRES_DB,
    },
  });

  fastify.decorate("db", db);

  fastify.addHook("onClose", async (fastify) => {
    await fastify.db.destroy();
  });
});
