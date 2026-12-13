import { database } from "./pool";
export async function databaseReady() {
  try {
    const result = await database().query<{ version: number }>("SELECT version FROM lightbulb_runtime WHERE id = 1");
    return result.rows[0]?.version === 2;
  } catch { return false; }
}
