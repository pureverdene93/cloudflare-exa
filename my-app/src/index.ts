import { Hono } from "hono";
import { setupDb } from "./db/db";

const app = new Hono();

app.get("/employees", async (c: any) => {
  const d1 = c.env.embc_backend;
  const { db, employees } = setupDb(d1);

  const allEmployees = await db.select().from(employees);
  return c.json(allEmployees);
});

export default app;
