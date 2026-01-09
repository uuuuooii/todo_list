import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const todosTable = pgTable("todos", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  todo: varchar({ length: 255 }).notNull(),
  category: varchar({ length: 255 }),
});
