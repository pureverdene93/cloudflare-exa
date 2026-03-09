import { int, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const employeeTable = sqliteTable("employee_table", {
  id: int().primaryKey({ autoIncrement: true }),
  name: text().notNull(),
  age: int().notNull(),
  email: text().notNull().unique(),
});
