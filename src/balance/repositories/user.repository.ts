import { Knex } from "../../types/knex.type";

export const findUserById = async (db: Knex, userId: number) => {
  return await db("user").where({ id: userId }).forUpdate().first();
};

export const createUser = async (db: Knex, userId: number, balance: number) => {
  const [user] = await db("user")
    .insert({ id: userId, balance })
    .returning("*");
  return user;
};

export const depositUserBalance = async (
  db: Knex,
  userId: number,
  amount: number
) => {
  const [user] = await db("user")
    .where({ id: userId })
    .update({
      balance: db.raw("balance + ?", [amount]),
      updated_at: db.fn.now(),
    })
    .returning("*");
  return user;
};

export const paymentUserBalance = async (
  db: Knex,
  userId: number,
  amount: number
) => {
  const [user] = await db("user")
    .where({ id: userId })
    .update({
      balance: db.raw("balance - ?", [amount]),
      updated_at: db.fn.now(),
    })
    .returning("*");
  return user;
};
