import { Knex } from "../../types/knex.type";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("transaction", (table: any) => {
    table.increments("id").primary();
    table.integer("user_id").notNullable().references("id").inTable("user");
    table.decimal("amount", 14, 2).notNullable();
    table.enu("type", ["deposit", "payment"]).notNullable();
    table.string("transaction_id").unique();
    table.string("payment_id").unique();
    table.timestamp("created_at").defaultTo(knex.fn.now()).notNullable();
    table.timestamp("updated_at").defaultTo(knex.fn.now()).notNullable();
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable("transaction");
}
