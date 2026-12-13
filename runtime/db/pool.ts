import { Pool } from "pg";
let pool: Pool | undefined;
export function database() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL missing");
  if (!pool) {
    pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 4, connectionTimeoutMillis: 1500, statement_timeout: 3000, query_timeout: 4000, idleTimeoutMillis: 10000 });
    pool.on("error", () => console.error("[database] idle connection failed"));
  }
  return pool;
}
