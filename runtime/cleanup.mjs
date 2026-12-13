// Explicit local retention maintenance; no external scheduler required.
import { Pool } from "pg";
if(!process.env.DATABASE_URL)throw new Error("DATABASE_URL required");
const db=new Pool({connectionString:process.env.DATABASE_URL,max:1,connectionTimeoutMillis:3000});
try{const r=await db.query("DELETE FROM lightbulb_lessons WHERE expires_at<=now()");console.log("Expired lessons removed:",r.rowCount);}
finally{await db.end();}
