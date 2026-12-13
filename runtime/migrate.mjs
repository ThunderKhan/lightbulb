import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { fileURLToPath } from "node:url";

async function main() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error("[migration] DATABASE_URL is required");
    process.exitCode = 1;
    return;
  }
  const pool = new Pool({
    connectionString,
    max: 1,
    connectionTimeoutMillis: 5000,
    statement_timeout: 30000,
  });
  try {
    await migrate(drizzle(pool), {
      migrationsFolder: fileURLToPath(new URL("./migrations/", import.meta.url)),
      migrationsSchema: "lightbulb_migrations",
    });
    console.log("[migration] runtime schema applied");
  } catch {
    console.error("[migration] failed; verify isolated database configuration");
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

await main();
