import { createClient } from "@libsql/client";

// Initialize the database client
const db = createClient({
  url: process.env.TURSO_DATABASE_URL || "file:./local.db",
  authToken: process.env.TURSO_AUTH_TOKEN,
});

async function run() {
  console.log("Setting up database schema...");

  await db.execute(`
    CREATE TABLE IF NOT EXISTS wishes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      authorName TEXT NOT NULL,
      message TEXT NOT NULL,
      likes INTEGER DEFAULT 0,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS wish_likes (
      wish_id INTEGER,
      ip_address TEXT,
      PRIMARY KEY (wish_id, ip_address)
    );
  `);

  console.log("Database schema ready.");
}

run().catch((err) => {
  console.error("Error setting up database:", err);
  process.exit(1);
});
