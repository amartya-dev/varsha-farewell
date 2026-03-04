import { createClient } from "@libsql/client";

// Get the DB URL and Token. In local dev, TURSO_DATABASE_URL might be "file:./local.db"
const url = process.env.TURSO_DATABASE_URL || "file:./local.db";
const authToken = process.env.TURSO_AUTH_TOKEN;

export const db = createClient({
  url,
  authToken,
});
