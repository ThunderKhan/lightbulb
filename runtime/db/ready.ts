import { Pool } from "pg";

let pool: Pool | undefined;

function getPool(): Pool | undefined {
  if (!process.env.DATABASE_URL) return undefined;
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 2,
      connectionTimeoutMillis: 1500,
      statement_timeout: 1500,
      query_timeout: 2500,
      idleTimeoutMillis: 10000,
    });
    pool.on("error", () => {
      console.error("[readiness] idle database connection failed");
    });
  }
  return pool;
}

export async function databaseReady(): Promise<boolean> {
  try {
    const db = getPool();
    if (!db) return false;
    const result = await db.query<{ version: number }>(
      "SELECT version FROM lightbulb_runtime WHERE id = 1",
    );
    return result.rows.length === 1 && result.rows[0].version === 1;
  } catch {
    // Never reveal connection strings, raw SQL errors or infrastructure details.
    return false;
  }
}
