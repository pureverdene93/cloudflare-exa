import { drizzle } from "drizzle-orm/d1";
import { employeeTable } from "./schema/employee-schema";

export function setupDb(d1: any) {
  const db = drizzle(d1);

  return { db, employeeTable };
}
