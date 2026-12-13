import { databaseReady } from "@/db/ready";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const ready = await databaseReady();
  return Response.json({ status: ready ? "ready" : "not_ready" }, {
    status: ready ? 200 : 503,
    headers: { "Cache-Control": "no-store" },
  });
}
