import { drizzle } from "drizzle-orm/d1";
import { employees } from "../models/employees";
import { benefits } from "../models/benefits";

export function setupDb(d1: any) {
  const db = drizzle(d1);

  return { db, employees, benefits };
}
