import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const benefits = sqliteTable("benefits", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name"),
  eligibility_level: integer("eligibility_level"),
});
