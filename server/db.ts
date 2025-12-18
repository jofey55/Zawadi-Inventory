import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

export let pool: pg.Pool | null = null;
export let db: ReturnType<typeof drizzle> | null = null;

/**
 * Initialize database connection.
 * This MUST NOT throw at import time.
 */
export async function initDb() {
  if (!process.env.DATABASE_URL) {
    console.warn(
      "DATABASE_URL not set - database disabled, server will continue running",
    );
    return;
  }

  try {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });

    db = drizzle(pool, { schema });

    // Test connection
    await pool.query("select 1");

    console.log("Database connected successfully");
  } catch (err) {
    console.error(
      "Database failed to initialize - server still running",
    );
    console.error(err);
  }
}

