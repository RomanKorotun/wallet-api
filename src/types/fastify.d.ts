import "fastify";
import knex from "knex";
import { Config } from "../config/schema";

declare module "fastify" {
  interface FastifyInstance {
    config: Config;
    db: ReturnType<typeof knex>;
  }
}
