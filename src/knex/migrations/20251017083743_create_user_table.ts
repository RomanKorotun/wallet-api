import { Knex } from "../../types/knex.type";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("user", (table: any) => {
    table.increments("id").primary();
    table.decimal("balance", 14, 2).notNullable().defaultTo(0);
    table.timestamp("created_at").defaultTo(knex.fn.now()).notNullable();
    table.timestamp("updated_at").defaultTo(knex.fn.now()).notNullable();
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable("user");
}
